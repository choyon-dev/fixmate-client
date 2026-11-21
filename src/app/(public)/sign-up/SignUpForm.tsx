"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, UserRound, Wrench } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ChoiceCardGroup } from "@/components/ui/ChoiceCard";
import { PasswordChecklist, isPasswordValid } from "@/components/ui/PasswordChecklist";
import { useAuth } from "@/context/AuthContext";
import { dashboardFor, isValidEmail } from "@/lib/redirects";

type Role = "customer" | "technician";

interface FieldErrors {
  name?: string;
  email?: string;
  password?: string;
}

const roleOptions = [
  { value: "customer", title: "I need a repair", description: "Book technicians and track your jobs.", icon: <UserRound /> },
  { value: "technician", title: "I fix things", description: "List services and take repair requests.", icon: <Wrench /> },
];

export function SignUpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { register } = useAuth();
  const [role, setRole] = useState<Role>(searchParams.get("role") === "technician" ? "technician" : "customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!name.trim()) next.name = "Enter your full name.";
    if (!email.trim()) next.email = "Enter your email address.";
    else if (!isValidEmail(email)) next.email = "Enter an email like name@example.com.";
    if (!isPasswordValid(password)) next.password = "Your password does not meet all the rules yet.";
    return next;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const firstField = (["name", "email", "password"] as const).find((key) => next[key]);
      if (firstField) document.getElementById(`sign-up-${firstField}`)?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const user = await register({ name: name.trim(), email: email.trim(), password, role });
      toast.success(`Welcome to FixMate, ${user.name.split(" ")[0]}.`);
      router.push(dashboardFor(user.role));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not create your account.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      <ChoiceCardGroup name="role" legend="How will you use FixMate?" options={roleOptions} value={role} onValueChange={(value) => setRole(value as Role)} />
      <Input
        id="sign-up-name"
        label="Full name"
        autoComplete="name"
        required
        value={name}
        onChange={(event) => setName(event.target.value)}
        error={errors.name}
      />
      <Input
        id="sign-up-email"
        label="Email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={errors.email}
      />
      <div className="flex flex-col gap-3">
        <Input
          id="sign-up-password"
          label="Password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
          aria-describedby="sign-up-password-rules"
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
        <PasswordChecklist id="sign-up-password-rules" value={password} />
      </div>
      <Button type="submit" size="lg" fullWidth isLoading={isSubmitting} className="mt-1">
        {isSubmitting ? "Creating account" : "Create account"}
      </Button>
      <p className="text-center text-small text-muted">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-semibold text-brand hover:text-brand-hover">
          Sign in
        </Link>
      </p>
    </form>
  );
}
