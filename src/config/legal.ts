// Public website identification. VITE_* values are visible to website visitors.
export const LEGAL = {
  name: 'Jaime Bernáldez Reina',
  nif: import.meta.env.VITE_LEGAL_NIF?.trim() || '',
  address: import.meta.env.VITE_LEGAL_ADDRESS?.trim() || '',
};
export const legalIdentityComplete = Boolean(LEGAL.nif && LEGAL.address);
