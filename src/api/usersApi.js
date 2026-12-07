const BASE_URL = 'https://jsonplaceholder.typicode.com/users';

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error('HTTP error: ' + response.status);
  }
  return response.json();
}

export function getUsers(signal) {
  return fetchJson(BASE_URL, signal);
}

export function getUser(id, signal) {
  return fetchJson(BASE_URL + '/' + encodeURIComponent(id), signal);
}