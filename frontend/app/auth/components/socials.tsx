// with github, google
import React from "react";
import { Button } from "@/components/ui/button";
import { FaGithub, FaGoogle } from "react-icons/fa";
const Socials = () => {
  return (
    <div className="w-full max-w-md mx-auto grid grid-cols-2  gap-1">
      <Button variant="outline">
        <span>Sign up with Google</span>
        <FaGoogle />
      </Button>
      <Button variant="secondary">
        <span>Sign up with GitHub</span>
        <FaGithub />
      </Button>
    </div>
  );
};

export default Socials;
