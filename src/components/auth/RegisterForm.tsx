"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { registerSchemaType, registerSchema } from "@/lib/schemas";
import { register } from "@/app/authActions";
import { useState } from "react";
import ConfirmEmail from "@/components/auth/ConfirmEmail";
import { SetIsLoadingProps } from "@/util/types";
import { Loader2 } from "lucide-react";


export default function RegisterForm({ setIsLoading }: SetIsLoadingProps) {
  const [formSent, setFormSent] = useState(false);
  const form = useForm<registerSchemaType>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: registerSchemaType) => {
    setIsLoading(true);
    try {
      const ret = await register(data);
      if (ret) {
        setFormSent(true);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {formSent ? (
        <ConfirmEmail email={form.getValues("email")} />
      ): (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="w-full h-full space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input className="border-black" placeholder="Enter Email" {...field} />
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
                    <Input className="border-black" type="password" placeholder="Enter Password" {...field} />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl>
                    <Input className="border-black" type="password" placeholder="Re-enter Password" {...field} />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Submit
            </Button>
          </form>
        </Form>
      )}
    </>
  );


}
