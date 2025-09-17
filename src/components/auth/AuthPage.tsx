import { Flex, Grid, Heading, Inset } from "@radix-ui/themes";
import AuthCard from "@/components/auth/AuthCard";
import Image from "next/image";
import { useState } from "react";

export default function AuthPage() {
  const [registerationSent, setRegisterationSent] = useState(false);

  return (
    <Grid
      columns="2"
      rows="1"
      className="min-h-screen w-full place-items-center"
    >
      <Grid
        columns="1"
        rows="1fr 7fr"
        className="w-full h-full place-items-center pt-8 pb-32"
      >
        <Heading
          size="8"
          className="text-center md:text-left place-self-center"
        >
          Title
        </Heading>
        <AuthCard />
      </Grid>

      <Inset className="h-3/4 w-full flex justify-center align-center place-self-center">
        <Image
          src="/draw.jpg" alt="" fill style={{ objectFit: "contain" }}
          className="mix-blend-multiply"
        />
      </Inset>
    </Grid>
  );
}
