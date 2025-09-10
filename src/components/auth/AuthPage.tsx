import { Flex, Grid, Heading, Inset } from "@radix-ui/themes";
import AuthCard from "@/components/auth/AuthCard";
import Image from "next/image";
import { useState } from "react";

export default function AuthPage() {
  const [registerationSent, setRegisterationSent] = useState(false);

  return (
    // <Flex className="h-screen p-6 flex-col md:flex-row align-center justify-center">
    //   <Flex className="w-full md:w-1/2 h-auto md:h-full items-center justify-center flex-col">
    //     <Heading className="pb-4 md:pb-8 text-center md:text-left">
    //       Title
    //     </Heading>
    //     <AuthCard />
    //   </Flex>
    //
    //   <Flex justify="center" align="center" className="w-full md:w-1/2 flex mt-8 md:mt-0">
    //     <Image
    //       src="/draw.jpg"
    //       alt=""
    //       width={1200}
    //       height={800}
    //       className="mix-blend-multiply scale-75 max-w-full max-h-auto"
    //     />
    //   </Flex>
    // </Flex>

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
          src="/draw.jpg"
          alt=""
          width={0}
          height={0}
          sizes="100vw"
          style={{ width: "100%", height: "auto" }}
          className="mix-blend-multiply"
        />
      </Inset>
    </Grid>
  );
}
