"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import SocialSignUp from "../SocialSignUp";
import Logo from "@/components/Layout/Header/BrandLogo/Logo";
import { useContext, useState } from "react";
import AuthDialogContext from "@/app/context/AuthDialogContext";
import { Icon } from "@iconify/react";

const SignUp = ({ signUpOpen }: { signUpOpen?: any }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const authDialog = useContext(AuthDialogContext);

  const handleSubmit = (e: any) => {
    e.preventDefault();

    setLoading(true);
    const data = new FormData(e.currentTarget);
    const value = Object.fromEntries(data.entries());
    const finalData = { ...value };

    fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(finalData),
    })
      .then((res) => res.json())
      .then((data) => {
        toast.success("Successfully registered! 🐾");
        setLoading(false);
        router.push("/");
      })
      .catch((err) => {
        toast.error(err.message || "Something went wrong!");
        setLoading(false);
      });

    setTimeout(() => {
      signUpOpen(false);
    }, 1200);

    authDialog?.setIsUserRegistered(true);
    setTimeout(() => {
      authDialog?.setIsUserRegistered(false);
    }, 1100);
  };

  return (
    <>

      {/* Friendly Heading */}
      <div className="flex justify-center items-center gap-2 mb-6">
        <Icon icon="ph:paw-print-fill" className="text-2xl text-blue-500" />
        <p className="text-xl font-semibold text-dark dark:text-white">
          Create Your Pet Health Account
        </p>
      </div>

      {/* Social SignUp */}
      <SocialSignUp />

      {/* OR Divider */}
      <span className="relative my-8 block text-center">
        <span className="absolute left-0 top-1/2 h-px w-full bg-black/10 dark:bg-white/20"></span>
        <span className="relative z-10 inline-block bg-white px-3 text-sm text-gray-500 dark:bg-black dark:text-white/60">
          OR
        </span>
      </span>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div className="mb-5">
          <input
            type="text"
            placeholder="Full name"
            name="name"
            required
            className="w-full rounded-xl border placeholder:text-gray-400 border-black/10 dark:border-white/20 bg-transparent px-5 py-3 text-base text-dark outline-none transition focus:border-blue-500 dark:text-white dark:focus:border-blue-500"
          />
        </div>
        <div className="mb-5">
          <input
            type="email"
            placeholder="Email address"
            name="email"
            required
            className="w-full rounded-xl border placeholder:text-gray-400 border-black/10 dark:border-white/20 bg-transparent px-5 py-3 text-base text-dark outline-none transition focus:border-blue-500 dark:text-white dark:focus:border-blue-500"
          />
        </div>
        <div className="mb-6">
          <input
            type="password"
            placeholder="Create a password"
            name="password"
            required
            className="w-full rounded-xl border placeholder:text-gray-400 border-black/10 dark:border-white/20 bg-transparent px-5 py-3 text-base text-dark outline-none transition focus:border-blue-500 dark:text-white dark:focus:border-blue-500"
          />
        </div>

        <div className="mb-8">
          <button
            type="submit"
            disabled={loading}
            className="flex w-full justify-center rounded-xl bg-blue-500 px-5 py-3 text-base font-medium text-white transition hover:bg-dark hover:text-white"
          >
            {loading ? "Registering..." : "Sign Up"}
          </button>
        </div>
      </form>

      {/* Terms */}
      <p className="text-center mb-4 text-sm text-gray-500 dark:text-white/60">
        By creating an account, you agree to our{" "}
        <Link href="/" className="text-blue-500 hover:underline">
          Privacy
        </Link>{" "}
        and{" "}
        <Link href="/" className="text-blue-500 hover:underline">
          Policy
        </Link>
      </p>

      {/* Already have an account */}
      <p className="text-center text-sm text-gray-600 dark:text-white/70">
        Already have an account?{" "}
        <Link href="/" className="text-blue-500 hover:underline">
          Sign In
        </Link>
      </p>
    </>
  );
};

export default SignUp;
