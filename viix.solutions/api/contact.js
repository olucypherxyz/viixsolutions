/**
 * Vercel serverless enquiry endpoint.
 * Sends validated form submissions through Resend.
 *
 * Required production env (set in Vercel; do not commit secrets):
 *   RESEND_API_KEY
 *   CONTACT_FROM_EMAIL   e.g. enquiries@viix.solutions (verified domain)
 * Optional:
 *   CONTACT_TO_EMAIL     defaults to mail@viix.solutions
 *   CONTACT_RATE_LIMIT   submissions per IP per window (default 5)
 *   CONTACT_RATE_WINDOW_MS  window length (default 15 minutes)
 */

const {
  validateEnquiry,
  buildEmailContent,
} = require("../lib/server/contact-validation");
const { spamCheck } = require("../lib/server/spam-check");

const rateBuckets = new Map();
const recentSubmissions = new Map();

const {BlockList,isIP}=require("node:net");
const edgeAddresses=new BlockList();
for(const range of [
  '173.245.48.0/20', '103.21.244.0/22', '103.22.200.0/22', '103.31.4.0/22',
  '141.101.64.0/18', '108.162.192.0/18', '190.93.240.0/20', '188.114.96.0/20',
  '197.234.240.0/22', '198.41.128.0/17', '162.158.0.0/15', '104.16.0.0/13',
  '104.24.0.0/14', '172.64.0.0/13', '131.0.72.0/22',
  '2400:cb00::/32', '2606:4700::/32', '2803:f800::/32', '2405:b500::/32',
  '2405:8100::/32', '2a06:98c0::/29', '2c0f:f248::/32',
]) {
  const [ip,prefix]=range.split('/');
  edgeAddresses.addSubnet(ip,Number(prefix),isIP(ip)===6?'ipv6':'ipv4');
}
function clientIp(req) {
  const peer=String(req.headers["x-vercel-forwarded-for"] || req.headers["x-real-ip"] || req.socket?.remoteAddress || "").split(",")[0].trim();
  const client=String(req.headers["cf-connecting-ip"] || "").trim();
  if(isIP(client)&&isIP(peer)&&edgeAddresses.check(peer,isIP(peer)===6?'ipv6':'ipv4'))return client;
  return peer;
}

function pruneMap(map, maxAgeMs) {
  const cutoff = Date.now() - maxAgeMs;
  for (const [key, value] of map.entries()) {
    const ts = typeof value === "number" ? value : value?.ts;
    if (!ts || ts < cutoff) map.delete(key);
  }
}

function checkRateLimit(ip) {
  const limit = Number(process.env.CONTACT_RATE_LIMIT || 5);
  const windowMs = Number(process.env.CONTACT_RATE_WINDOW_MS || 15 * 60 * 1000);
  if(rateBuckets.size>=4096){pruneMap(rateBuckets, windowMs);if(rateBuckets.size>=4096&&!rateBuckets.has(ip))return false;}
  const entry = rateBuckets.get(ip) || { count: 0, ts: Date.now() };
  if (Date.now() - entry.ts > windowMs) {
    entry.count = 0;
    entry.ts = Date.now();
  }
  entry.count += 1;
  rateBuckets.set(ip, entry);
  return entry.count <= limit;
}

function isDuplicate(data) {
  const key =
    data.submissionId ||
    `${data.email}|${data.message.slice(0, 80)}|${data.region}`;
  pruneMap(recentSubmissions, 10 * 60 * 1000);
  if (recentSubmissions.has(key)) return true;
  recentSubmissions.set(key, Date.now());
  return false;
}

function json(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
}

async function sendViaResend({ to, from, replyTo, subject, text, html }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    const err = new Error("RESEND_API_KEY is not configured.");
    err.code = "CONFIG";
    throw err;
  }
  if (!from) {
    const err = new Error("CONTACT_FROM_EMAIL is not configured.");
    err.code = "CONFIG";
    throw err;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: replyTo,
      subject,
      text,
      html,
    }),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(
      payload?.message || `Resend request failed (${response.status}).`,
    );
    err.code = "RESEND";
    err.status = response.status;
    throw err;
  }
  return payload;
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    return res.end();
  }

  if (req.method !== "POST") {
    return json(res, 405, { ok: false, error: "Method not allowed." });
  }

  if (!checkRateLimit(clientIp(req))) {
    return json(res, 429, {
      ok: false,
      error: "Too many enquiries from this connection. Please try again later.",
    });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return json(res, 400, { ok: false, error: "Invalid JSON body." });
    }
  }

  const demo = body?.service === "A demonstration of VIIX Schools" ? "Schools" :
    body?.service === "A demonstration of VIIX Manufacturing" ? "Manufacturing" : null;
  if (demo && !body.message) body.message = body.service;
  const validated = validateEnquiry(body || {});
  if (!validated.ok) {
    return json(res, validated.status, {
      ok: false,
      error: validated.error,
      fields: validated.fields,
    });
  }

  const elapsed = body.elapsedMs == null ? NaN : Number(body.elapsedMs);
  const spam = spamCheck(validated.data, elapsed);
  if (spam.blocked) {
    // Reasons only. Never log what the visitor wrote.
    console.log("[contact] blocked as advertising:", spam.score, spam.reasons.join(","));
    return json(res, 422, {
      ok: false,
      error:
        "This looks like advertising, so it was not sent. If that is wrong, take out any links and try again, or email mail@viix.solutions.",
      fields: ["message"],
    });
  }

  if (isDuplicate(validated.data)) {
    return json(res, 409, {
      ok: false,
      error: "This enquiry was already submitted. Please wait before sending again.",
    });
  }

  const submittedAt = new Date().toISOString();
  const content = buildEmailContent(validated.data, submittedAt);
  const to = process.env.CONTACT_TO_EMAIL || "mail@viix.solutions";
  const from = process.env.CONTACT_FROM_EMAIL;

  try {
    {
      const host = demo === 'Manufacturing' ? 'demo-manufacture' : 'demo-schools';
      const {email,name,company,region}=validated.data;
      let device=(req.headers.cookie||'').match(/(?:^|; *)__Secure-viix_device=([a-f0-9]{64})(?:;|$)/)?.[1];
      if(!device){ device=require('node:crypto').randomBytes(32).toString('hex');res.setHeader('Set-Cookie','__Secure-viix_device='+device+'; Domain=viix.solutions; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=2592000'); }
      const invite=await fetch('https://'+host+'.viix.solutions/issue',{
        method:'POST',redirect:'error',headers:{'Content-Type':'application/json',Authorization:'Bearer '+process.env.VIIX_VERIFY_RELAY},
        body:JSON.stringify({email,name,company,region,product:demo||'Contact',contact:!demo,ip:clientIp(req),device})
      });
      if(invite.status!==204)return json(res,invite.status===429?429:503,{ok:false,error:'We could not accept this request. Please try again later.'});
    }
    const result = await sendViaResend({
      to,
      from,
      replyTo: validated.data.email,
      subject: content.subject,
      text: content.text + (demo ? "\n\nVIIX account: registered or already present. Access link submitted for delivery to " + validated.data.email + ". Check VIIX Control for activation." : ""),
      html: content.html + (demo ? "<p><strong>VIIX account registered or already present.</strong> Access link submitted for delivery. Check VIIX Control for activation.</p>" : ""),
    }).catch(error=>{if(!demo)throw error;console.error("[contact] demo notification failed");return {};});

    return json(res, 200, {
      ok: true,
      message: demo ? "Your VIIX account is ready. We sent sign-in instructions to "+validated.data.email+". Look for “Explore VIIX "+demo+"” from enquiries@viix.solutions. Check Promotions and Spam. Open the demo, verify this email address and accept the terms to choose any role." : "Thank you. Your enquiry has been sent.",
      id: result.id || null,
    });
  } catch (error) {
    if (error.code === "CONFIG") {
      console.error("[contact]", error.message);
      return json(res, 503, {
        ok: false,
        error:
          "Enquiry delivery is temporarily unavailable. Please email mail@viix.solutions directly.",
      });
    }
    console.error("[contact] Resend failure:", error.message);
    return json(res, 502, {
      ok: false,
      error:
        "We could not send your enquiry just now. Please try again or email mail@viix.solutions.",
    });
  }
};
