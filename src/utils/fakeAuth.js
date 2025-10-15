// src/utils/fakeAuth.js
// Tiny fake auth: store role in localStorage and broadcast a roleChanged event.

const ROLE_KEY = "FAKE_AUTH_ROLE";

export const setRole = (role) => {
  if (role) {
    localStorage.setItem(ROLE_KEY, role);
  } else {
    localStorage.removeItem(ROLE_KEY);
  }
  // notify listeners
  window.dispatchEvent(new Event("roleChanged"));
};

export const getRole = () => {
  return localStorage.getItem(ROLE_KEY);
};

export const clearRole = () => {
  localStorage.removeItem(ROLE_KEY);
  window.dispatchEvent(new Event("roleChanged"));
};

export const isLoggedIn = () => !!getRole();
