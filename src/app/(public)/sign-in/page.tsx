import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/patterns/AuthShell";
import { SignInForm } from "./SignInForm";

export const metadata: Metadata = {
  title: "Sign in | FixMate",
};

export default function SignInPage() {
  return (
    <AuthShell title="Welcome back" description="Sign in to book and track your repairs.">
      <Suspense>
        <SignInForm />
      </Suspense>
    </AuthShell>
  );
}
