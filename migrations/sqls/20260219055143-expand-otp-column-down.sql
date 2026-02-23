/* Replace with your SQL commands */
ALTER TABLE users
ALTER COLUMN otp_code TYPE VARCHAR(6);

ALTER TABLE users
ALTER COLUMN reset_otp TYPE VARCHAR(6);
