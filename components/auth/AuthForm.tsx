"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  loginSchema,
  registerSchema,
  type LoginFormData,
  type RegisterFormData,
} from "@/lib/validations/authSchema";

export function AuthForm() {
  const [tab, setTab] = useState<"signin" | "register">("signin");
  const [error, setError] = useState("");
  const router = useRouter();

  const signInForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const registerForm = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSignIn = async (data: LoginFormData) => {
    setError("");
    const result = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });
    if (result?.error) {
      setError("Invalid email or password");
    } else {
      router.push("/");
    }
  };

  const onRegister = async (data: RegisterFormData) => {
    setError("");
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!json.success) {
      setError(json.message || "Registration failed");
      return;
    }
    const result = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });
    if (result?.error) {
      setError("Account created. Please sign in.");
      setTab("signin");
    } else {
      router.push("/");
    }
  };

  return (
    <div className="w-full max-w-[460px] border border-border bg-dark2 p-8 md:p-10">
      <div className="mb-6 flex justify-center">
        <div className="flex h-12 w-12 items-center justify-center border border-gold font-display text-2xl font-semibold text-gold">
          S
        </div>
      </div>
      <h1 className="mb-1 text-center font-display text-3xl font-light text-text">
        Welcome Back
      </h1>
      <p className="mb-8 text-center font-body text-xs uppercase tracking-[2px] text-text-dim">
        Saksham Consultancy Services
      </p>

      <div className="mb-8 flex border border-border">
        <button
          type="button"
          onClick={() => { setTab("signin"); setError(""); }}
          className={`flex-1 py-3 font-body text-[11px] uppercase tracking-[3px] ${
            tab === "signin" ? "bg-gold text-black" : "text-text-dim"
          }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => { setTab("register"); setError(""); }}
          className={`flex-1 py-3 font-body text-[11px] uppercase tracking-[3px] ${
            tab === "register" ? "bg-gold text-black" : "text-text-dim"
          }`}
        >
          Register
        </button>
      </div>

      {error && (
        <p className="mb-4 text-center text-xs text-red-400">{error}</p>
      )}

      {tab === "signin" ? (
        <form onSubmit={signInForm.handleSubmit(onSignIn)} className="space-y-4">
          <input {...signInForm.register("email")} type="email" placeholder="Email" className="input-field" />
          {signInForm.formState.errors.email && (
            <p className="text-xs text-red-400">{signInForm.formState.errors.email.message}</p>
          )}
          <input {...signInForm.register("password")} type="password" placeholder="Password" className="input-field" />
          {signInForm.formState.errors.password && (
            <p className="text-xs text-red-400">{signInForm.formState.errors.password.message}</p>
          )}
          <div className="text-right">
            <span className="cursor-pointer font-body text-xs text-text-dim hover:text-gold">
              Forgot password?
            </span>
          </div>
          <button
            type="submit"
            disabled={signInForm.formState.isSubmitting}
            className="w-full border border-gold bg-gold py-3 font-body text-[11px] uppercase tracking-[3px] text-black"
          >
            Sign In
          </button>
        </form>
      ) : (
        <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-4">
          <input {...registerForm.register("name")} placeholder="Full Name" className="input-field" />
          <input {...registerForm.register("email")} type="email" placeholder="Email" className="input-field" />
          <input {...registerForm.register("phone")} placeholder="Phone" className="input-field" />
          <input {...registerForm.register("password")} type="password" placeholder="Password" className="input-field" />
          <p className="font-body text-xs text-text-dim">
            By registering, you agree to our Terms of Service.
          </p>
          <button
            type="submit"
            disabled={registerForm.formState.isSubmitting}
            className="w-full border border-gold bg-gold py-3 font-body text-[11px] uppercase tracking-[3px] text-black"
          >
            Create Account
          </button>
        </form>
      )}
    </div>
  );
}
