import { Button, Flex, Heading } from "@radix-ui/themes";
import { useEffect, useRef, useState } from "react";
import { resendConfirmation } from "@/app/authActions";

interface ConfirmEmailProps {
  email?: string;
}

export default function ConfirmEmail({ email }: ConfirmEmailProps) {
  const [timeLeft, setTimeLeft] = useState(30);
  const [isActive, setIsActive] = useState(true);
  const [emailSent, setEmailSent] = useState(false);
  const startTimeRef = useRef<number>(null);
  const totalDurationRef = useRef(30);

  useEffect(() => {
    setEmailSent(true);
  }, []);

  useEffect(() => {
    let interval = null;

    if (isActive && timeLeft > 0) {
      if (startTimeRef.current === null) {
        startTimeRef.current = Date.now();
        totalDurationRef.current = timeLeft;
      }

      interval = setInterval(() => {
        if (startTimeRef.current !== null) {
          const elapsed = (Date.now() - startTimeRef.current) / 1000;
          const remaining = Math.max(0, totalDurationRef.current - elapsed);
          setTimeLeft(Math.ceil(remaining));

          if (remaining <= 0) {
            setIsActive(false);
            startTimeRef.current = null;
          }
        }
      }, 100);
    }
    return () => clearInterval(interval!);
  }, [isActive, timeLeft]);

  const sendEmail = async () => {
    try {
      setEmailSent(false);

      await new Promise(resolve => setTimeout(resolve, 1000));

      setTimeLeft(30);
      setIsActive(true);
      setEmailSent(true);

      // In real implementation, you'd call your API here:
      await resendConfirmation(email)

    } catch (error) {
      console.error('Failed to send email:', error);
      // Handle error state here
    }
  };

  return (
    <Flex gap="3" className="h-full w-full" justify="center" align="center" direction="column">
      <Heading size="4">A confirmation Email was sent to {email}</Heading>
      <Heading size="3">
        If you haven&apos;t received the confirmation email in {timeLeft} seconds you can resend it by clicking the button below.
      </Heading>
      <Button
        onClick={sendEmail}
        disabled={isActive}
        className=""
      >
        Resend Email
      </Button>
    </Flex>
  );
}
