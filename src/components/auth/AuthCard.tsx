import {Button, Card, Inset, Flex, Box } from "@radix-ui/themes";
// import { Button } from "../ui/button";
import { useState } from "react";
import LoginForm from "@/components/auth/LoginForm";
import RegisterForm from "@/components/auth/RegisterForm";
import { AnimatePresence, motion } from "framer-motion";

export default function AuthCard() {
  const [currTab, setCurrTab] = useState<"login" | "register">("login");

  const variants = {
    enter: { opacity: 0, x: 10 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -10 },
  };

  return (
    <Card
      variant="classic"
      className="w-2/5 !pb-4 relative overflow-hidden"
    >
      <Inset>
        {/* Tab Buttons */}
        <Flex className="w-full justify-center mb-4">
          <Button
            onClick={() => setCurrTab("login")}
            className={currTab === "login" ? "form-tab-btn-toggled" : "form-tab-btn"}
          >
            Login
          </Button>
          <Button
            className={currTab === "register" ? "form-tab-btn-toggled" : "form-tab-btn"}
            onClick={() => setCurrTab("register")}
          >
            Register
          </Button>
        </Flex>

        {/* Animated Form Container */}
        <Box className="relative w-full min-h-[350px]">
          <AnimatePresence mode="wait">
            {currTab === "login" && (
              <motion.div
                key="login"
                initial="enter"
                animate="center"
                exit="exit"
                variants={variants}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 p-4"
              >
                <LoginForm />
              </motion.div>
            )}
            {currTab === "register" && (
              <motion.div
                key="register"
                initial="enter"
                animate="center"
                exit="exit"
                variants={variants}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 p-4"
              >
                <RegisterForm />
              </motion.div>
            )}
          </AnimatePresence>
        </Box>
      </Inset>
    </Card>
  );
}
