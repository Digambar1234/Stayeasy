export const getRole = () => localStorage.getItem('role');

export const setRole = (role) => localStorage.setItem('role', role);

export const removeRole = () => localStorage.removeItem('role');

export const setUserInfo = ({ fullName, email, role }) => {
  localStorage.setItem('fullName', fullName || '');
  localStorage.setItem('email', email || '');
  localStorage.setItem('role', role || '');
};
