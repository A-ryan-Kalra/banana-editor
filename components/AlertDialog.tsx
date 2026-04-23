"use client";

import { useEffect, useState } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function AlertDialogDemo() {
  const [key, setKey] = useState("");
  const [open, setOpen] = useState(() => {
    const storedKey =
      typeof window !== "undefined" ? sessionStorage.getItem("api_key") : null;
    return !storedKey;
  });
  // useEffect(() => {
  //   const storedKey = sessionStorage.getItem("api_key");
  //   if (!storedKey) {
  //     const timer = setTimeout(() => setOpen(true), 0);
  //     return () => clearTimeout(timer);
  //   }
  // }, []);

  const handleSubmit = () => {
    if (key.trim()) {
      sessionStorage.setItem("api_key", key.trim());
      setOpen(false);
    }
  };

  return (
    <AlertDialog open={open}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Enter your Gemini API Key</AlertDialogTitle>
          <AlertDialogDescription>
            Please provide your Gemini API key to use the playground.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="py-4">
          <Input
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="******"
            type="password"
            onKeyDown={(e) => {
              if (e.key === "Enter" && key.trim()) {
                handleSubmit();
              }
            }}
          />
        </div>
        <AlertDialogFooter>
          <Button onClick={handleSubmit} disabled={!key.trim()}>
            Save Key
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
export default AlertDialogDemo;
