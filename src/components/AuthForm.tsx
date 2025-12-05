"use client";
import { SignIn, SignUp } from "@clerk/nextjs";

interface AuthFormProps {
  type: "login" | "register";
}

export default function AuthForm({ type }: AuthFormProps) {
  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-gray-100">
      <div className="p-6 rounded-xl shadow-lg bg-white w-[400px]">
        {type === "login" ? <SignIn /> : <SignUp />}
      </div>
    </div>
  );
}
