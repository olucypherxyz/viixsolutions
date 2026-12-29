// Real junk received in December 2026 (senders removed) must stop. Real kinds of enquiry must pass.
const { spamCheck } = require("../lib/server/spam-check");
const junk = {
  "income link": { company: "google", message: "Read the news and earn $50,000,000 per month minimally https://telegra.ph/Read-the-latest-news" },
  "income link, other company": { company: "Acme", message: "READ THE NEWS AND TURBOCHARGE INCOME TO $50,000,000 PER MONTH https://shorturls.zip/CmpnJ" },
  "income link, third shortener": { company: "", message: "Read the news and innovate constantly for $50,000,000 per month https://gokub.link/ynUZE" },
  "price bot": { company: "google", message: "Hallo, ek wou jou prys ken." },
  "lead calling 1": { company: "NA", message: "You're reading this because I just filled in your contact form. We call them in about 30 seconds. Our Basic plan needs no credit card. You get 14 days free. Visit https://example.com. Opt out here: https://example.com/unsubscribe.aspx" },
  "lead calling 2": { company: "VIC", message: "I sent this through the contact form on your site. Picture I'm a customer: how long before you call me? Not a fit? Unsubscribe here: https://example.com/unsubscribe.aspx" },
  "data buyer": { company: "Data Partners", message: "AI research teams are licensing de-identified business data from companies like VIIX Solutions. Worth a quick conversation?" },
  "lender": { company: "Lending", message: "I put together a page for VIIX Solutions showing how much you could get, up to a $750K line of credit." },
};
const real = {
  "school": { company: "Greenfield College", message: "We have 420 learners and keep fees in Excel. Can we see a demonstration in January?" },
  "school with website": { company: "Hope Academy", message: "Please look at our website https://hopeacademy.example and tell us what VIIX Schools would cost for 300 students." },
  "two links": { company: "St Mary's", message: "Our site is https://stmarys.example and our portal is https://portal.stmarys.example. Can you connect them?" },
  "budget": { company: "Kano Foods Ltd", message: "Our budget is about $5,000 and we lose 3 hours a day on stock counts. Can you help?" },
  "yoruba": { company: "Ilé-Ẹ̀kọ́ Àṣẹ", message: "Ẹ káàárọ̀. A fẹ́ mọ̀ sí i nípa VIIX Schools." },
  "afrikaans": { company: "Hoërskool Voorbeeld", message: "Hallo, ons wil graag weet wat julle stelsel kos." },
  "short": { company: "", message: "Please call me about pricing." },
  "loan school": { company: "Unity Cooperative", message: "We manage member loans and monthly savings. Could you build software for that?" },
};
let failed = 0;
const run = (set, want, elapsed) => {
  for (const [name, d] of Object.entries(set)) {
    const r = spamCheck({ name: "Test Person", ...d }, elapsed);
    if (r.blocked !== want) { failed++; console.error(`FAIL  ${name}: score ${r.score} (${r.reasons})`); }
  }
};
run(junk, true, 60000); // even when the sender behaves like a person
run(real, false, 60000);
run({ ...real, "two links": real.school }, false, NaN); // an older page without the timer
if (failed) process.exit(1);
console.log(`PASS: ${Object.keys(junk).length} junk messages stopped, ${Object.keys(real).length} real enquiries allowed.`);
