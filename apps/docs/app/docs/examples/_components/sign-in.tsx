"use client";

import { useState } from "react";

import { Button } from "@/registry/default/ui/button";
import { Card } from "@/registry/default/ui/card";
import { Checkbox } from "@/registry/default/ui/checkbox";
import { Label } from "@/registry/default/ui/field";
import { Input } from "@/registry/default/ui/input";
import { Toaster, toast } from "@/registry/default/ui/toast";

export function SignInExample() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const emailError =
    submitted && !email.includes("@") ? "Enter a valid email address." : "";
  const passwordError =
    submitted && password.length < 8 ? "Use at least 8 characters." : "";

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (email.includes("@") && password.length >= 8) {
      toast.success("Signed in", { description: `Welcome back, ${email}.` });
    }
  }

  return (
    <Card className="mx-auto w-full max-w-sm">
      <h2 className="text-lg font-semibold text-wuko-heading">Sign in</h2>
      <p className="mt-1 text-sm text-wuko-text">
        Use the email you registered with.
      </p>
      {/* noValidate: errors are shown in text by the fields, not by the
          browser's own bubbles. */}
      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={emailError}
        />
        <Input
          label="Password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={passwordError}
        />
        <div className="flex items-center gap-2.5">
          <Checkbox id="remember" />
          <Label htmlFor="remember">Keep me signed in</Label>
        </div>
        <Button type="submit" className="w-full">
          Sign in
        </Button>
      </form>
      <Toaster />
    </Card>
  );
}
