export const cn = (...classes) =>
  classes
    .flatMap((value) => {
      if (!value) return [];
      if (typeof value === 'string') return value.trim();
      if (Array.isArray(value)) return value;
      if (typeof value === 'object') {
        return Object.entries(value)
          .filter(([, enabled]) => Boolean(enabled))
          .map(([name]) => name);
      }
      return String(value).trim();
    })
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();

export default cn;
