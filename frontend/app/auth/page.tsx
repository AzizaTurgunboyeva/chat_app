import React from "react";
import { FaTelegram } from "react-icons/fa";
import { Socials, StateAuth } from "./components";
import { ModeToggle } from "@/components/shared/mode";

const AuthPage = () => {
  return (
    <>
      <div className="w-full max-w-md mx-auto flex flex-col justify-center items-center  space-y-2 h-screen ">
        <FaTelegram size={120} className="text-blue-500" />
        <div className="flex items-center space-y-2">
          <h1 className="text-4xl font-bold">Telegram</h1>
          <ModeToggle/>
        </div>

        <StateAuth />
        <Socials />
      </div>
    </>
  );
};

export default AuthPage;
