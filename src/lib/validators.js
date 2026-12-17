const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STRONG_PASSWORD_PATTERN =
  /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;
const INDIAN_MOBILE_PATTERN = /^\d{10}$/;

export function isValidEmail(email) {
  return typeof email === "string" && EMAIL_PATTERN.test(email.trim());
}

export function isStrongPassword(password) {
  return (
    typeof password === "string" && STRONG_PASSWORD_PATTERN.test(password)
  );
}

export function isValidIndianMobile(mobile) {
  return (
    typeof mobile === "string" && INDIAN_MOBILE_PATTERN.test(mobile)
  );
}

export function formatMobile(digits) {
  const normalizedDigits = String(digits).replace(/\D/g, "").slice(0, 10);
  return normalizedDigits.length > 5
    ? `${normalizedDigits.slice(0, 5)} ${normalizedDigits.slice(5)}`
    : normalizedDigits;
}

export function usernameSuggestions(first, last) {
  const normalizedFirst = String(first).trim().toLowerCase();
  const normalizedLast = String(last).trim().toLowerCase();

  return [
    `${normalizedFirst}.${normalizedLast}`,
    `${normalizedFirst}_${normalizedLast.slice(0, 1)}`,
    `its${normalizedFirst}`,
  ];
}
