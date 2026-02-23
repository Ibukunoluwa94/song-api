import * as authService from "./service.js"; //importing all service.js as authService

//Register
export const register = async (req, res) => {
    try{
        const user = await authService.registerUser(req.body);

        res.status(201).json({
            message: "User registered",
            user
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

//Verify OTP
export const verifyOTPcontroller = async (req, res) => {
    try{
        const { email, otp } = req.body;
        await authService.verifyOTP(email, otp);

        res.json({
            message: "Account verified sucesfully"
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

//Login
export const login = async (req, res) => {
    try{
      const { email, password } = req.body;
        const token = await authService.loginUser(email, password);

        res.json({ 
            message: "Login Successful",
            token
         });
    } catch (err) {
      console.error(err)
        res.status(401).json({ message: err.message });
    }
};

//Forgot Password
export const forgotPasswordController = async (req, res) => {
  try {
    const { email } = req.body;

    await authService.forgotPassword(email);

    res.json({
      message: "If the email exists, an OTP has been sent."
      
    });
  } catch (err) {
    console.error(err); // this prints full stack trace
    res.status(500).json({ message: err.message });
  }
};

//Reset Password
export const resetPasswordController = async (req, res) => {
    
  try {
    console.log("AuthService Keys:", Object.keys(authService));
    const { email, otp, newPassword } = req.body;

    await authService.resetPassword(email, otp, newPassword);

    res.json({
      message: "Password reset successfully"
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
