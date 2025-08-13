// with email
import React from "react";
import { Button } from "@/components/ui/button";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { emailSchema } from "@/lib/validation";
import { useForm } from "react-hook-form";
import useAuth from "@/hooks/use-auth";


export function InputWithLabel() {
  const {setStep,setEmail}= useAuth()

  const form = useForm<z.infer<typeof emailSchema>>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      email: "",
    },
  });
  function onSubmit(values: z.infer<typeof emailSchema>) {
    // sent code to email
    console.log(values);
    setStep("verify")
    setEmail(values.email)
  }
  return (
    <div className="w-full">
      <p className="text-center text-muted-foreground text-sm ">
        Telegram is a messaging app with a focus on speed and security, it’s
        super-fast, simple and free.
      </p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <Label>Email</Label>
                <FormControl>
                  <Input placeholder="example@gmail.com" className="h-10" {...field} />
                </FormControl>
                <FormMessage className="text-xs text-red-500" />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full size-lg">Submit</Button>
        </form>
      </Form>
    </div>
  );
}
