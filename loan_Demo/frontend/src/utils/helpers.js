export const emiCalculator = (p, annualRate, months) => {
  if (!p || !annualRate || !months) return 0;
  const r = annualRate / 12 / 100;
  const emi = (p * r * (1 + r) ** months) / ((1 + r) ** months - 1);
  return Number.isFinite(emi) ? emi.toFixed(2) : 0;
};

export const passwordStrength = (value = '') => {
  let score = 0;
  if (value.length >= 8) score++;
  if (/[A-Z]/.test(value)) score++;
  if (/[0-9]/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;
  return ['Weak', 'Fair', 'Good', 'Strong'][Math.max(0, score - 1)] || 'Weak';
};

export const downloadBlob = (blob, filename) => {
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  window.URL.revokeObjectURL(url);
};
