"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import {
  loginSchemaType,
  loginSchema,
  registerSchemaType,
  registerSchema,
} from "@/lib/schemas";
import { createClient } from "@/util/supabase/supabaseServer";

export async function login(formData: loginSchemaType) {
  const supabase = await createClient();

  const result = await loginSchema.parseAsync(formData);

  const { error } = await supabase.auth.signInWithPassword(result);
  if (error) {
    redirect("/error");
  }

  revalidatePath("/", "layout");
  redirect("/");
}

export async function register(formData: registerSchemaType) {
  const supabase = await createClient();

  const result = await registerSchema.parseAsync(formData);

  const { error } = await supabase.auth.signUp({
    email: result.email,
    password: result.password,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_BASE_URL}/confirm`,
    },
  });
  if (error) {
    redirect("/error");
  }
  return true;
  // revalidatePath("/", "layout");
  // redirect("/");
}

export async function resendConfirmation(email?: string) {
  const supabase = await createClient();
  if (!email) {
    return;
  }
  const { error } = await supabase.auth.resend({
    type: "signup",
    email,
  });

  // if (error) {
  //   redirect("/error");
  // }
  //
  // revalidatePath("/", "layout");
  // redirect("/");
}
