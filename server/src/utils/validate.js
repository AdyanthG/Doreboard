export const requireString = (v, label, { max = 500 } = {}) => {
  if (typeof v !== 'string') throw new Error(`${label} must be a string`);
  const t = v.trim();
  if (!t) throw new Error(`${label} cannot be empty`);
  if (t.length > max) throw new Error(`${label} too long (> ${max})`);
  return t;
};
