import {Router} from "express";
import passport  from "passport";
import { register , login , logout , authStatus ,setup2FA , reset2FA } from "../controllers/authController.js";

const router = Router();
// Registration  Router 
router.post("/register" , register);
// Login route
router.post("/login" , passport.authenticate("local"), login);

// auth status route
router.get("/status" , authStatus);

// logout route
router.post("/logout" , logout);

// 2FA setup
router.post("/2fa/setup" , (req, res , next) =>{
  if(req.isAuthenticated()) return next();
  res.status(401).json({message:"Unauthorized"});
} , setup2FA);

// VERIFY TOKEN
router.post("/2fa/verify" , verify2FA);

// reset token
router.post("/2fa/rest" , reset2FA);
export default router;