"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/context/AuthContext";
import { dashboardFor, isValidEmail, safeRedirect } from "@/lib/redirects";

interface FieldErrors {
  email?: string;
  password?: string;
}

export function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = safeRedirect(searchParams.get("redirect"));
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next: FieldErrors = {};
    if (!email.trim()) next.email = "Enter your email address.";
    else if (!isValidEmail(email)) next.email = "Enter an email like name@example.com.";
    if (!password) next.password = "Enter your password.";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      document.getElementById(next.email ? "sign-in-email" : "sign-in-password")?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const user = await login({ email: email.trim(), password });
      toast.success(`Signed in as ${user.name.split(" ")[0]}.`);
      router.push(redirectTo ?? dashboardFor(user.role));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not sign you in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      {redirectTo && (
        <Alert tone="info" title="Sign in to continue">
          You will go straight back to where you were.
        </Alert>
      )}
      <Input
        id="sign-in-email"
        label="Email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={errors.email}
      />
      <Input
        id="sign-in-password"
        label="Password"
        type={showPassword ? "text" : "password"}
        autoComplete="current-password"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        error={errors.password}
        trailingIcon={
          <button
            type="button"
            onClick={() => setShowPassword((shown) => !shown)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="grid size-8 place-items-center rounded-full text-muted hover:text-ink"
          >
            {showPassword ? <EyeOff aria-hidden /> : <Eye aria-hidden />}
          </button>
        }
      />
      <Button type="submit" size="lg" fullWidth isLoading={isSubmitting} className="mt-1">
        {isSubmitting ? "Signing in" : "Sign in"}
      </Button>
      <p className="text-center text-small text-muted">
        New to FixMate?{" "}
        <Link href="/sign-up" className="font-semibold text-brand hover:text-brand-hover">
          Create an account
        </Link>
      </p>
    </form>
  );
}
