/** Upper-cases the first letter of `text`. */
export const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

/** Joins the lowercase words in `text` with single dashes. */
export const slugify = (text) =>
  (text.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? []).join("-");
