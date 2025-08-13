// otp

import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormDescription,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { zodResolver } from "@hookform/resolvers/zod";
import { otpSchema } from "@/lib/validation";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useAuth from "@/hooks/use-auth";

const VerifyOTP = () => {
  const { email } = useAuth();

  const form = useForm<z.infer<typeof otpSchema>>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      email,
      otp: "",
    },
  });
  function onSubmit(values: z.infer<typeof otpSchema>) {
    console.log(values);
    window.open("/",'_self')
  }
  return (
    <div className="w-full">
      <p className="text-center text-muted-foreground text-sm ">
        We have sent you an email with a verification code to your email
        address. Enter the verification code
      </p>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-2"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <Label>Email</Label>
                <FormControl>
                  <Input
                    placeholder="example@gmail.com"
                    disabled
                    className=" bg-secondary"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs text-red-500" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="otp"
            render={({ field }) => (
              <FormItem>
                <Label>One-Time Password</Label>
                <FormControl>
                  <InputOTP
                    maxLength={4}
                    pattern={REGEXP_ONLY_DIGITS}
                    {...field}
                  >
                    <InputOTPGroup className="w-full">
                      <InputOTPSlot
                        index={0}
                        className=" w-full  dark:bg-primary-foreground  bg-secondary"
                      />
                      <InputOTPSlot
                        index={1}
                        className=" w-full  dark:bg-primary-foreground bg-secondary"
                      />
                      <InputOTPSeparator />
                      <InputOTPSlot
                        index={2}
                        className=" w-full  dark:bg-primary-foreground bg-secondary"
                      />
                      <InputOTPSlot
                        index={3}
                        className=" w-full  dark:bg-primary-foreground bg-secondary"
                      />
                    </InputOTPGroup>
                  </InputOTP>
                </FormControl>
                <FormDescription>
                  Please enter the one-time password sent to your email.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full size-lg">
            Submit
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default VerifyOTP;
