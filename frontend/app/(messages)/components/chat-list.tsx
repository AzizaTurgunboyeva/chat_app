"use client";

import React, { FC } from "react";
import { IUser } from "@/types";
import Settings from "./settings";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useCurrentContact } from "@/hooks/use-current";

interface Props {
  contacts: IUser[];
}
const ChatList: FC<Props> = ({ contacts }) => {
  const router = useRouter();
  const { setCurrentContact, currentContact } = useCurrentContact();

  const renderContact = (contact: IUser) => {
    const onChat = () => {
      if (currentContact?._id === contact._id) return;
      console.log(`chatting${contact.email}`);
      setCurrentContact(contact);
      router.push(`/?chat=${contact._id}`);
    };

    return (
      <div
        key={contact._id}
        className={cn(
          "flex justify-between items-center cursor-pointer hover:bg-secondary/50 p-2.5",
          currentContact?._id === contact._id && "bg-secondary/50"
        )}
        onClick={onChat}
      >
        <div className="flex items-center gap-2">
          <div className="relative">
            <Avatar className="">
              <AvatarImage
                src={contact.avatar}
                alt={contact.email}
                className="object-cover"
              />
              <AvatarFallback className="uppercase">
                {contact.email[0]}
              </AvatarFallback>
            </Avatar>
            {/* online */}
            <div className="size-3 absolute rounded-full bottom-0 right-0 !z=50 bg-green-500" />
          </div>
          {/* contents */}
          <div>
            <h2 className="capitalize  line-clamp-1 text-sm">
              {contact.email.split("@")[0]}
            </h2>
            <p className=" text-xs line-clamp-1 text-muted-foreground">
              No message yet
            </p>
          </div>
        </div>

        {/* time */}
        <div className="self-end">
          <p className="text-xs  text-muted-foreground">10.00 pm</p>
        </div>
      </div>
    );
  };
  return (
    <>
      <div className="flex items-center pl-2  sticky top-0 bg-background">
        {/* TopBar */}
        <Settings />
        <div className="m-2 w-full">
          <Input className="bg-secondary" type="text" placeholder="Search" />
        </div>
      </div>
      {/* Contacts */}
      {contacts.length === 0 && (
        <div className="w-full h-[95vh] flex justify-center items-center text-muted-foreground">
          <p>Contact list is empty</p>
        </div>
      )}
      {contacts.map((contact) => renderContact(contact))}
    </>
  );
};

export default ChatList;
