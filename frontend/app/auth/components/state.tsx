"use client";
// email and verification with otp
import React from "react";
import { InputWithLabel } from "./signIn";
import VerifyOTP from "./verify";
import useAuth from "@/hooks/use-auth";


const StateAuth = () => {
  const {step}=useAuth()
  
  return (
    <div>
      { step=== "login" && <InputWithLabel />}
      {step === "verify" && <VerifyOTP/>}
    </div>
  );
};

export default StateAuth;
