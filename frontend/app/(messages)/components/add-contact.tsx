import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import { IoMdContact } from "react-icons/io";
import z from "zod";

const AddContact = () => {
   
const openModal=()=>{
  <div>

  </div>
}
  return (
    <div className="h-screen w-full flex items-center justify-center bg-black bg-opacity-30 backdrop-blur-sm z-40 relative">
      <div className="flex flex-col items-center gap-3 px-6 py-4 rounded-2xl bg-white dark:bg-gray-800 shadow-md" onClick={openModal}>
        <IoMdContact size={50} className="text-gray-500 dark:text-gray-400" />
        <h1 className="text-xl text-gray-600 dark:text-gray-300 font-semibold">
          Add contact to start
        </h1>
      </div>
    </div>
  );
};

export default AddContact;
