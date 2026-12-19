const PREFIX = "creators.";

export function loadStorage(key, fallback) {
  try {
    const value = localStorage.getItem(`${PREFIX}${key}`);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function saveStorage(key, value) {
  try {
    localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(value));
  } catch {
    return false;
  }
  return true;
}

export function removeStorage(key) {
  try {
    localStorage.removeItem(`${PREFIX}${key}`);
  } catch {
    return false;
  }
  return true;
}

export function clearCreatorsStorage() {
  try {
    Object.keys(localStorage)
      .filter((key) => key.startsWith(PREFIX))
      .forEach((key) => localStorage.removeItem(key));
  } catch {
    return false;
  }
  return true;
}
