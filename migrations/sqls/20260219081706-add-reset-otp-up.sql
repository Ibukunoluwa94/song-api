/* Replace with your SQL commands */
ALTER TABLE users 
ADD COLUMN reset_otp VARCHAR(10),
ADD COLUMN reset_otp_expires TIMESTAMP;
