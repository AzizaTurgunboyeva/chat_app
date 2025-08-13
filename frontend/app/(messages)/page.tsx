"use client";
import { useEffect } from "react";
import ChatList from "./components/chat-list";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { emailSchema } from "@/lib/validation";
import AddContact from "./components/add-contact";
import { useForm } from "react-hook-form";
import z, { email } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCurrentContact } from "@/hooks/use-current";

const Home = () => {
  const { currentContact } = useCurrentContact();
  const router = useRouter();

  const contacts = [
    {
      email: "example@gmail.com",
      _id: "1",
      avatar: "https://github.com/shadcn.png",
    },
    {
      email: "azi@gmai.com",
      _id: "2",
      avatar: "https://github.com/shadcn.png",
    },
    {
      email: "fizzy@gmai.com",
      _id: "3",
      avatar: "https://github.com/shadcn.png",
    },
    {
      email: "john@gmai.com",
      _id: "4",
      avatar: "https://github.com/shadcn.png",
    },
    {
      email: "doe@gmai.com",
      _id: "5",
      avatar: "https://github.com/shadcn.png",
    },
  ];
  const contactForm = useForm<z.infer<typeof emailSchema>>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      email: "",
    },
  });
  useEffect(() => {
    router.replace("/");
  }, []);
  return (
    <>
      {/* Sidebar */}
      <div className="w-80 h-screen border-r fixed inset-0 z-50 ">
        {/* Loading */}
        {/* <div className="w-full h-[95vh] flex justify-center items-center">
          <Loader2 size={45}  className="animate-spin" />
        </div> */}
        {/* Chat */}
        <ChatList contacts={contacts} />{" "}
      </div>
      {/* Chatfield */}
      <div className="pl-80 w-full">
        {/* add contact  */}
        {!currentContact?._id && <AddContact />}
        {/* chat */}
        {currentContact?._id && <div>Chat</div>}
      </div>
    </>
  );
};

export default Home;
