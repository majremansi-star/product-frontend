import Cookies from 'js-cookie';

export const isAuthenticated = () => {
  return !!Cookies.get('token');
};

export const logout = () => {
  Cookies.remove('token');
};
