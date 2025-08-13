import { Menu } from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";

const Settings = () => {
  return (
    <Button size={"icon"} variant={"secondary"}>
      <Menu />
    </Button>
  );
};

export default Settings;
