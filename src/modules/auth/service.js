import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { db } from "../../config/db.js";
import { generateOtp } from "../../utils/otp.js";
import transporter from "../../config/mailer.js";


//Register
export const registerUser = async (data) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  const {otp, hashedOtp, expiresAt } = await generateOtp();
   
  
  const user = await db.one(
    `INSERT INTO users (full_name, username, email, password, otp_code, otp_expires)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, email`,
    [data.full_name, data.username, data.email, hashedPassword, hashedOtp, expiresAt]
  );
  await transporter.sendMail({
    to: user.email,
    subject: "Verify Your Account",
    html: `<h2>Your OTP Code</h2>
    <p>${otp}</p>
    <p>Expires in 10 minutes</p>`
  });

  return {
    message: "Registration successful. check email for OTP",
    otp //for postman testing
  }
};
//Verify OTP
export const verifyOTP = async (email, otp) => {
  //Fetch the user by email
  const user = await db.oneOrNone(
    `
    SELECT id, otp_code, otp_expires FROM users WHERE email = $1
    `,
    [email]
  );
  //validate
  if (!user) throw new Error("User not found"); //validate user

  if (new Date(user.otp_expires) < new Date()) {
    throw new Error("OTP has expired");} //validate if OTP is expired
  
    //Compare the plain-text otp with the stored hash
  const isMatch = await bcrypt.compare(otp, user.otp_code);
  if (!isMatch) {
    throw new Error("Invalid OTP");
  }

 //if all validation is successful, verify user
  await db.none(
    `
    UPDATE users 
    SET is_verified = TRUE,
    otp_code = NULL,
    otp_expires = NULL
    WHERE id = $1
    `,
    [user.id]
  );
};

//forgot password
export const forgotPassword = async (email) => {
  const user = await db.oneOrNone(
    "SELECT * FROM users WHERE email=$1",
    [email]
  );

  if (!user) {
    return; //if not user return, don't reveal it
  }

  const { otp, hashedOtp, expiresAt } = await generateOtp();
  

  await db.none(
    `
    UPDATE users
    SET reset_otp=$1,
        reset_otp_expires=$2
    WHERE id=$3
    `,
    [hashedOtp, expiresAt, user.id]
  );

  await transporter.sendMail({
    to: user.email,
    subject: "Password Reset OTP",
    html: `
      <h2>Password Reset</h2>
      <p>Your OTP is:</p>
      <h3>${otp}</h3>
      <p>Expires in 10 minutes</p>
    `
  });

  return {
    message: "OTP sent to Email",
    
  }
};

//Reset Password
export const resetPassword = async (email, otp, newPassword) => {
  const user = await db.oneOrNone(
    `
    SELECT * FROM users
    WHERE email=$1
    `,
    [email]
  );
//Validations
  if (!user) throw new Error("Invalid or expired OTP");
  
  if (!user.reset_otp || !user.reset_otp_expires){
    throw new Error("No reset request found")
  }
  if (new Date(user.reset_otp_expires) < new Date()) {
    throw new Error("OTP has expired");
  }

  //Compare plain otp to hashed otp
  const isMatch = await bcrypt.compare(otp, user.reset_otp);
  if (!isMatch) throw new Error("Invalid OTP");

  const hashed = await bcrypt.hash(newPassword, 10);

  await db.none(
    `
    UPDATE users
    SET password=$1,
        reset_otp=NULL,
        reset_otp_expires=NULL
    WHERE id=$2
    `,
    [hashed, user.id]
  );
};


//Login
export const loginUser = async (email, password) => {
  
  console.log("Login attempt:", email);

  const user = await db.oneOrNone(
    `SELECT * FROM users WHERE email = $1`,
    [email]
  );
//Validaion
console.log("User found:", user);
  if (!user) {throw new Error("Invalid credentials");}
  if (!user.is_verified) {
  throw new Error("Please verify your account first");
}

//Comparing password with user password
  const match = await bcrypt.compare(password, user.password);
console.log("Password match:", match);
  if (!match) throw new Error("Invalid credentials");
//Generating token
  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  return token;
};
