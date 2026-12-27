// Which ad a visitor came from. The link in an ad carries
// ?utm_source=facebook&utm_campaign=<name of the ad>. Kept only while the tab is
// open, and sent along with the quote form. The click ids that Facebook and
// others add to a link point to one person, so they are never read.

const KEY = "came-from-ad";

export function rememberAd() {
  const params = new URLSearchParams(window.location.search);
  const read = (name: string) => (params.get(name) ?? "").trim().slice(0, 100);
  const tag = { adSource: read("utm_source"), ad: read("utm_campaign") };
  if (!tag.ad && !tag.adSource) return;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(tag));
  } catch {
    // Storage can be turned off. Then the form just does not say which ad.
  }
}

export function rememberedAd(): { adSource?: string; ad?: string } {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
}
