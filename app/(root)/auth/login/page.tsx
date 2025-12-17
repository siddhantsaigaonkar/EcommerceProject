"use client";

import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Logo from "@/public/assets/images/logo-black.png";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Eye } from "lucide-react";
import { EyeOff } from "lucide-react";


import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import ButtonLoading from "@/components/Apllication/ButtonLoading";
import { useState } from "react";
import Link from "next/dist/client/link";
import { WEBSITE_REGISTER } from "@/routes/WebsiteRoute";

const loginSchema = z.object({
  email: z
    .string()
    .nonempty("Email is required")
    .email("Invalid email address"),
  password: z
    .string()
    .nonempty("Password is required")
    .min(6, "Password must be at least 6 characters"),
});


type FormSchema = z.infer<typeof loginSchema>;

export default function LoginPage() {

  const [isTypePassword, setIsTypePassword] = useState(true)
  
  const form = useForm<FormSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  const onSubmit = async (data: FormSchema) => {
    console.log("Login Data:", data);
  };

  return (
    <div className="w-100 max-w-112.5 min-h-screen flex items-center justify-center px-4">
      <Card className=" shadow-lg">
        <CardContent className="space-y-6 ">
          {/* Logo */}
          <div className="flex justify-center">
            <Image src={Logo} alt="logo" className="max-w-30 sm:max-w-37.5" />
          </div>

          {/* Heading */}
          <div className="text-center space-y-1">
            <h1 className="text-2xl sm:text-3xl font-bold">
              Login Into Account
            </h1>
            <p className="text-sm text-muted-foreground">
              Login into account by filling out the form below
            </p>
          </div>

          {/* Form */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="@gmail.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>

                    <FormControl>
                      {/* ✅ SINGLE CHILD */}
                      <div className="relative">
                        <Input
                          type={isTypePassword ? "password" : "text"}
                          placeholder="••••••••"
                          {...field}
                        />

                        <button
                          type="button"
                          onClick={() => setIsTypePassword(!isTypePassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {isTypePassword ? (
                            <EyeOff size={18} />
                          ) : (
                            <Eye size={18} />
                          )}
                        </button>
                      </div>
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <ButtonLoading
                type="submit"
                label="Login"
                loadingLabel="Logging in..."
                className="w-full"
                disabled={isSubmitting} // optional, form handles isSubmitting
                // onClick={form.handleSubmit(onSubmit)}
              />

              <div className="text-center">
                <div className="flex justify-center items-center gap-1">
                  <p>Dont have account?</p>
                  <Link className="text-primary underline" href={WEBSITE_REGISTER}>
                    Create account!
                  </Link>
                </div>

                <div>
                  <Link className="text-primary underline" href={""}>
                    Forgot password
                  </Link>
                </div>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
