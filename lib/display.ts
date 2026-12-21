// Small display helpers shared by the screening, batch and profile pages.

/** Capitalise the first letter of an office title ("president" -> "President"). */
export function officeTitle(title: string): string {
  return title ? title.charAt(0).toUpperCase() + title.slice(1) : title;
}

/**
 * The institution, or null when it only repeats the title. Wikidata often has
 * no separate institution, and "President at President" reads as an error.
 */
export function distinctInstitution(title: string, institution?: string | null): string | null {
  if (!institution) return null;
  const t = title.trim().toLowerCase();
  const i = institution.trim().toLowerCase();
  if (!i || i === t || t.includes(i)) return null;
  return institution;
}

/** A count rounded down to the thousand, as a public claim: 54,686 -> "54,000+". */
export function atLeast(n: number): string {
  return n >= 1000 ? `${(Math.floor(n / 1000) * 1000).toLocaleString("en-US")}+` : n.toLocaleString("en-US");
}

/**
 * Whether the person holds an office now. A listed current office counts even
 * when the stored flag says otherwise: the flag comes from a single scrape run.
 */
export function holdsOffice(flag: boolean | null | undefined, positions: { is_current?: boolean }[] = []): boolean {
  return Boolean(flag) || positions.some((p) => p.is_current !== false);
}

/** Wikidata link for an id such as "wd:Q50678", or null. */
export function wikidataUrl(id: string): string | null {
  const m = /^wd:(Q\d+)$/.exec(id);
  return m ? `https://www.wikidata.org/wiki/${m[1]}` : null;
}

/** Default screening threshold: the one the published evaluation measures. */
export const DEFAULT_THRESHOLD = 0.75;
