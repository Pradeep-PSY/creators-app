export function nowIST() {
  return Date.now();
}

export function formatIST(instant, options = {}) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    ...options,
  }).format(new Date(instant));
}

export function roundToHalfHour(instant) {
  const date = new Date(instant);
  const minutes = date.getMinutes();
  date.setSeconds(0, 0);
  if (minutes < 15) date.setMinutes(0);
  else if (minutes < 45) date.setMinutes(30);
  else {
    date.setMinutes(0);
    date.setHours(date.getHours() + 1);
  }
  return date.getTime();
}

export function addMinutes(instant, minutes) {
  return instant + minutes * 60 * 1000;
}

export function addHours(instant, hours) {
  return addMinutes(instant, hours * 60);
}

export function addDays(instant, days) {
  return instant + days * 24 * 60 * 60 * 1000;
}
