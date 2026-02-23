/* Replace with your SQL commands */
ALTER TABLE users
ADD COLUMN is_verified BOOLEAN DEFAULT FALSE,
ADD COLUMN otp_code VARCHAR(6),
ADD COLUMN otp_expires TIMESTAMPTZ;
