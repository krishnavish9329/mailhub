import CryptoJS from "crypto-js";
import api from "./axios";

export interface EncryptedLoginInput {
  username: string;
  password: string;
  ipAddress?: string;
  otp?: string;
}

const DEFAULT_PASSPHRASE =
  process.env.NEXT_PUBLIC_LOGIN_PASSPHRASE || "login_key_smpp_key";

/**
 * Fetches the client's public IP address from api.ipify.org with a safe fallback.
 */
export async function getPublicIp(): Promise<string> {
  try {
    const res = await fetch("https://api.ipify.org/?format=json");
    if (!res.ok) return "127.0.0.1";
    const data: { ip?: string } = await res.json();
    return data.ip?.trim() || "127.0.0.1";
  } catch {
    return "127.0.0.1";
  }
}

/**
 * Encrypts login credentials using AES-256-CBC + PBKDF2 (saltHex + ivHex + cipherBase64)
 * compatible with POST /auth/login/jwt.
 */
export function encryptLoginPayload(
  payload: { username: string; password: string; ipAddress: string },
  passphrase: string = DEFAULT_PASSPHRASE
): string {
  const salt = CryptoJS.lib.WordArray.random(16);
  const iv = CryptoJS.lib.WordArray.random(16);
  const key = CryptoJS.PBKDF2(passphrase, salt, {
    keySize: 256 / 32,
    iterations: 1000,
    hasher: CryptoJS.algo.SHA1,
  });

  const encrypted = CryptoJS.AES.encrypt(JSON.stringify(payload), key, {
    iv,
    padding: CryptoJS.pad.Pkcs7,
    mode: CryptoJS.mode.CBC,
  });

  return (
    salt.toString(CryptoJS.enc.Hex) +
    iv.toString(CryptoJS.enc.Hex) +
    encrypted.ciphertext.toString(CryptoJS.enc.Base64)
  );
}

/**
 * Encrypts credentials and calls POST /auth/login/jwt using the env-configured axios instance.
 */
export async function loginWithJwt({
  username,
  password,
  ipAddress,
  otp,
}: EncryptedLoginInput) {
  const resolvedIp = ipAddress?.trim() || (await getPublicIp());

  const loginRequest = encryptLoginPayload({
    username: username.trim(),
    password,
    ipAddress: resolvedIp,
  });

  const body = otp?.trim()
    ? { loginRequest, otp: otp.trim() }
    : { loginRequest };

  const { data } = await api.post("/auth/login/jwt", body);
  return data;
}

export interface RegisterStartInput {
  username: string;
  email: string;
  mobile: string;
}

/**
 * Starts user registration via POST /auth/register/start.
 */
export async function registerStart({
  username,
  email,
  mobile,
}: RegisterStartInput) {
  const { data } = await api.post("/auth/register/start", {
    username: username.trim(),
    email: email.trim(),
    mobile: mobile.trim(),
  });
  return data;
}

/**
 * Resends registration verification link/OTP to email via POST /auth/register/resend-link.
 */
export async function resendRegistrationLink(email: string) {
  const { data } = await api.post("/auth/register/resend-link", {
    email: email.trim(),
  });
  return data;
}

export interface CompleteProfileInput {
  token: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
}

export interface VerifyOtpInput {
  token: string;
  otp: string;
}

export interface SetPasswordInput {
  token: string;
  password: string;
  confirmPassword: string;
}

/**
 * Step 2: Verifies registration link token via POST /auth/register/verify-link.
 */
export async function verifyRegistrationLink(token: string) {
  const { data } = await api.post("/auth/register/verify-link", {
    token: token.trim(),
  });
  return data;
}

/**
 * Step 3: Saves user profile via POST /auth/register/profile (returns 6-digit OTP).
 */
export async function completeRegistrationProfile({
  token,
  firstName,
  middleName = "",
  lastName,
  email,
}: CompleteProfileInput) {
  const { data } = await api.post("/auth/register/profile", {
    token: token.trim(),
    firstName: firstName.trim(),
    middleName: middleName.trim(),
    lastName: lastName.trim(),
    email: email.trim(),
  });
  return data;
}

/**
 * Step 4: Verifies 6-digit OTP via POST /auth/register/verify-otp.
 */
export async function verifyRegistrationOtp({ token, otp }: VerifyOtpInput) {
  const { data } = await api.post("/auth/register/verify-otp", {
    token: token.trim(),
    otp: otp.trim(),
  });
  return data;
}

/**
 * Step 5: Sets user password and completes registration via POST /auth/register/set-password.
 */
export async function setRegistrationPassword({
  token,
  password,
  confirmPassword,
}: SetPasswordInput) {
  const { data } = await api.post("/auth/register/set-password", {
    token: token.trim(),
    password,
    confirmPassword,
  });
  return data;
}
