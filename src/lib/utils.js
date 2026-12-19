// Small shared helpers.

/** Join class names, skipping falsy values. */
export const cn = (...parts) => parts.filter(Boolean).join(" ");

/** Format a number with Indian digit grouping: 125000 -> "1,25,000". */
export const inr = (n) => Number(n).toLocaleString("en-IN");

/** CSS custom-property helper for reveal delays: style={delay(0.1)} */
export const delay = (seconds) => ({ "--d": `${seconds}s` });
