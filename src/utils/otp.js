import bcrypt from 'bcrypt'
import Crypto from 'crypto'

export const generateOtp = async() => {
    const otp = Crypto
  .randomInt(0, 1_000_000)
  .toString()
  .padStart(6, '0');

  const hashedOtp = await bcrypt.hash(otp, 10);
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

  return { otp, hashedOtp, expiresAt };
}