// Demo-login: alleen in de browser (sessionStorage), geen echte accounts.
const KEY = 'ateliers-login';

export type Login = { email: string };

export const getLogin = (): Login | null => {
  const raw = sessionStorage.getItem(KEY);
  return raw ? (JSON.parse(raw) as Login) : null;
};

export const setLogin = (login: Login) => {
  sessionStorage.setItem(KEY, JSON.stringify(login));
  window.dispatchEvent(new Event('login-change'));
};

export const clearLogin = () => {
  sessionStorage.removeItem(KEY);
  window.dispatchEvent(new Event('login-change'));
};
