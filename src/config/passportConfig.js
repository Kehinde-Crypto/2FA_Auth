import passport from "passport";
import {Strategy as LocalStrategy} from "passport-local";
import bcrypt from "bcryptjs";
import User from "../models/user.js";


passport.use(new LocalStrategy async (username , password , done)=>{
  
  function(username, password , done){
    try{
    const user = await User.findOne({username});
    if(!user) return  done(null, false , {message: "User not found"});
    const isMatch = await  bcrypt.compare(passport, user.password);
    if(isMatch) return done(null , user);
    else return done (null , false , {message: "Incorrect password"})
    }catch(error){
      return done(error);
    }
  }
};
passport.serializeUser((user , done)=>{
  console.log("We are inside serializedUser");
  done(null, user._id);
})
passport.deserializeUser((user , done) =>{
  // 
  try{
     console.log("WE are inside serializedUser");
     const user = await User.findById(_id);
  done(null , user._id);
  }catch(error){
    done(error);
  }
});