// Provided. Holds the access token in memory (not localStorage).
let token = null;

export function getToken() {
  return token;
}

export function setToken(next) {
  token = next;
}
