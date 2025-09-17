import {Button, Card, Inset, Flex, Box } from "@radix-ui/themes";
// import { Button } from "../ui/button";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import LoginForm from "@/components/auth/LoginForm";
import RegisterForm from "@/components/auth/RegisterForm";
import { AnimatePresence, motion } from "framer-motion";

export default function AuthCard() {
  const [currTab, setCurrTab] = useState<"login" | "register">("login");
  const [isLoading, setIsLoading] = useState(false);

  const variants = {
    enter: { opacity: 0, x: 0 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 0 },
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
            disabled={isLoading}
          >
            Login
          </Button>
          <Button
            className={currTab === "register" ? "form-tab-btn-toggled" : "form-tab-btn"}
            onClick={() => setCurrTab("register")}
            disabled={isLoading}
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
                <LoginForm setIsLoading={setIsLoading} />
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
                <RegisterForm setIsLoading={setIsLoading} />
              </motion.div>
            )}
          </AnimatePresence>
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75 z-10">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          )}
        </Box>
      </Inset>
    </Card>
  );
}
