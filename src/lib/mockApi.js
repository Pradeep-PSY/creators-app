import usersData from "../data/users.json" with { type: "json" };
import { DUMMY_OTP, FAIL_UPLOAD_KEYWORD } from "../data/constants.js";

const delay = () =>
  new Promise((resolve) => {
    setTimeout(resolve, 300 + Math.floor(Math.random() * 301));
  });

export async function checkEmail(email) {
  await delay();
  const normalizedEmail = email.toLowerCase();

  return {
    exists: usersData.users.some(
      (user) => user.email.toLowerCase() === normalizedEmail,
    ),
  };
}

export async function login(email, password) {
  await delay();
  const user = usersData.users.find(
    (candidate) =>
      candidate.email.toLowerCase() === email.toLowerCase() &&
      candidate.password === password,
  );

  return { ok: Boolean(user) };
}

export async function createAccount(email, password) {
  await delay();
  void email;
  void password;
  return { ok: true };
}

export async function sendReset(email) {
  await delay();
  void email;
  return { ok: true };
}

export async function sendOtp(mobile) {
  await delay();
  void mobile;
  return { ok: true };
}

export async function verifyOtp(code) {
  await delay();
  return { ok: code === DUMMY_OTP };
}

export async function isUsernameTaken(username) {
  await delay();
  const normalizedUsername = username.toLowerCase();

  return {
    taken:
      usersData.takenUsernames.some(
        (takenUsername) => takenUsername.toLowerCase() === normalizedUsername,
      ) ||
      usersData.users.some(
        (user) => user.username.toLowerCase() === normalizedUsername,
      ),
  };
}

export async function uploadPhoto(file) {
  await delay();
  if (
    typeof file?.name === "string" &&
    file.name.toLowerCase().includes(FAIL_UPLOAD_KEYWORD)
  ) {
    throw new Error("Upload failed");
  }

  return { ok: true };
}
