"use client";

import { signIn, useSession } from "next-auth/react";
import Link from "next/link";
import { useContext, useState } from "react";
import SocialSignIn from "../SocialSignIn";
import toast, { Toaster } from 'react-hot-toast';
import AuthDialogContext from "@/app/context/AuthDialogContext";
import Logo from "@/components/Layout/Header/BrandLogo/Logo";
import { Icon } from "@iconify/react";

const Signin = ({ signInOpen }: { signInOpen?: any }) => {
  const { data: session } = useSession();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");
  const authDialog = useContext(AuthDialogContext);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const result = await signIn("credentials", {
      redirect: false,
      username,
      password,
    });

    if (result?.error) {
      setError(result.error);
      authDialog?.setIsFailedDialogOpen(true);
      setTimeout(() => {
        authDialog?.setIsFailedDialogOpen(false);
      }, 1100);
    }

    if (result?.status === 200) {
      setTimeout(() => {
        signInOpen(false);
      }, 1200);
      authDialog?.setIsSuccessDialogOpen(true);
      setTimeout(() => {
        authDialog?.setIsSuccessDialogOpen(false);
      }, 1100);
    }
  };

  return (
    <>

      <div className="flex justify-center items-center gap-2 mb-4">
        <Icon icon="ph:paw-print-fill" className="text-2xl text-blue-500" />
        <p className="text-xl font-semibold text-dark dark:text-white">
          Welcome back to Animal Center
        </p>
      </div>

      <SocialSignIn />

      {/* OR Divider */}
      <span className="relative my-8 block text-center">
        <span className="absolute left-0 top-1/2 h-px w-full bg-black/10 dark:bg-white/20"></span>
        <span className="relative z-10 inline-block bg-white px-3 text-sm text-gray-500 dark:bg-black dark:text-white/60">
          OR
        </span>
        <Toaster />
      </span>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div className="mb-5">
          <input
            type="text"
            placeholder="Your username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-xl border placeholder:text-gray-400 border-black/10 dark:border-white/20 bg-transparent px-5 py-3 text-base text-dark outline-none transition focus:border-blue-500 dark:text-white dark:focus:border-blue-500"
          />
        </div>
        <div className="mb-6">
          <input
            type="password"
            required
            value={password}
            placeholder="Your password"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border placeholder:text-gray-400 border-black/10 dark:border-white/20 bg-transparent px-5 py-3 text-base text-dark outline-none transition focus:border-blue-500 dark:text-white dark:focus:border-blue-500"
          />
        </div>
        <div className="mb-8">
          <button
            type="submit"
            className="flex w-full justify-center rounded-xl bg-blue-500 px-5 py-3 text-base font-medium text-white transition hover:bg-dark hover:text-white"
          >
            Sign In
          </button>
        </div>
      </form>

      {/* Error message */}
      {error && (
        <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
      )}

      {/* Links */}
      <div className="text-center space-y-2">
        <Link
          href="/"
          className="text-base text-dark hover:text-blue-500 dark:text-white dark:hover:text-blue-500"
        >
          Forgot your password?
        </Link>
        <p className="text-sm text-dark dark:text-white">
          Not a member yet?{" "}
          <Link href="/" className="text-blue-500 hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </>
  );
};

export default Signin;
