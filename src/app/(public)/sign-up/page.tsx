import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/patterns/AuthShell";
import { SignUpForm } from "./SignUpForm";

export const metadata: Metadata = {
  title: "Create your account | FixMate",
};

export default function SignUpPage() {
  return (
    <AuthShell title="Create your account" description="Book repairs, or offer your own services.">
      <Suspense>
        <SignUpForm />
      </Suspense>
    </AuthShell>
  );
}
