/**
 * Scores an enquiry for signs of bulk advertising. No dependencies, no outside service.
 * A score of BLOCK_AT or more is not sent. The visitor is told so and given the email
 * address, so a real person is never lost without knowing.
 */
const BLOCK_AT = 3;

const SIGNS = [
  [3, "unsubscribe", /\bunsubscribe\b|\bopt[- ]out here\b/i],
  [3, "income-claim", /\$\s?[\d,.]+\s*(?:k|m|million)?\s*(?:per|a|\/)\s*(?:day|week|month)/i],
  [3, "link-shortener", /\b(?:telegra\.ph|bit\.ly|tinyurl\.com|shorturls?\.\w+|gokub\.link|t\.me|cutt\.ly|is\.gd|rb\.gy)\b/i],
  [3, "data-buying", /licen[sc]ing\s+de-?identified|de-?identified\s+business\s+data/i],
  [3, "lending", /\$\s?\d+\s?k\s+(?:line of credit|loan|in funding)|business (?:loan|funding) offer/i],
  [2, "form-pitch", /(?:filled in|used|using|through|came in through)\s+(?:the|your)\s+contact\s+(?:form|page)/i],
  [2, "free-trial", /no (?:credit )?card is needed|needs no credit card|\b14 days free\b|free for 14 days/i],
  [2, "seo-pitch", /\b(?:guest post|backlinks?|domain authority|first page of google|rank(?:ing)? (?:your|on) (?:site|website|google))\b/i],
  [2, "gambling-crypto", /\b(?:casino|betting tips|crypto investment|forex signals|bitcoin profit)\b/i],
];

function spamCheck(data, elapsedMs) {
  const reasons = [];
  let score = 0;
  const add = (points, reason) => {
    score += points;
    reasons.push(reason);
  };
  const text = data.message;
  for (const [points, reason, pattern] of SIGNS) if (pattern.test(text)) add(points, reason);

  const links = (text.match(/https?:\/\/|\bwww\./gi) || []).length;
  if (links) add(Math.min(links, 2), "links");
  if (/^google$/i.test(data.company)) add(3, "company-google");
  if (/https?:\/\//i.test(data.name)) add(3, "link-in-name");
  // A person takes longer than this to write a message. A missing time counts a little.
  if (!Number.isFinite(elapsedMs)) add(1, "no-timing");
  else if (elapsedMs < 3000) add(2, "too-fast");

  return { blocked: score >= BLOCK_AT, score, reasons };
}

module.exports = { spamCheck, BLOCK_AT };
