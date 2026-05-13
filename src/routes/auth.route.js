const express = require("express");
const Auth = require("../middleware/requireAuth.js");
const authcontroller = require("../controllers/auth.controller.js");

const router = express.Router();

router.post("/register", authcontroller.registerHandler);
router.post("/login", authcontroller.loginHandler);
router.get("/verify-email", authcontroller.verifyRegisterHandler);
router.post("/refresh", authcontroller.refreshTokenHandler);
router.post("/logout", authcontroller.logoutHandler);
router.post("/forgot-password", authcontroller.forgetPasswordHandler);
router.post("/reset-password", authcontroller.resetPasswordHandler);
router.get("/google", authcontroller.googleAuthStartHandler);
router.get("/google/callback", authcontroller.googleAuthCallbackHandler);
router.post("/2fa/setup", Auth.requireAuth, authcontroller.twoFASetupHandler);
router.post("/2fa/verify", Auth.requireAuth, authcontroller.twoFAVerifyHandler);

module.exports = router;
