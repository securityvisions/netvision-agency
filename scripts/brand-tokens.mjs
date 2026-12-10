/**
 * The single definition of "a legacy brand token", shared by the source guard
 * (scripts/check-brand.mjs) and the rendered-page spec (tests/brand.spec.ts), so the
 * two seams cannot drift apart.
 *
 * This module is the one tracked file the guard skips: it has to contain the old names
 * in order to define them, and nothing here is ever rendered or shipped.
 */

/** Legacy Latin brand token: "NetVision" in any casing. */
export const LEGACY_LATIN = /netvision/i;

/**
 * Legacy Persian brand token: "نت‌ویژن" with a ZWNJ, a plain space, or nothing between
 * the two words. The ticket writes this as /نت[ ]?ویژن/, which misses the ZWNJ form
 * the codebase actually used, so this pattern is a superset of it on purpose.
 */
export const LEGACY_PERSIAN = /نت[\s\u200c]*ویژن/;

/** True when a string carries either legacy name. */
export function hasLegacyBrandToken(text) {
  return LEGACY_LATIN.test(text) || LEGACY_PERSIAN.test(text);
}
