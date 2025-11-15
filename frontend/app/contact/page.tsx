"use client";

import { FormEvent, useState } from "react";

import { contactContent } from "@/content/contact";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

type FormStatus =
  | { state: "idle" }
  | { state: "loading" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState<FormStatus>({ state: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name")?.toString().trim() ?? "";
    const email = formData.get("email")?.toString().trim() ?? "";
    const message = formData.get("message")?.toString().trim() ?? "";

    if (!name || !email || !message) {
      setFormStatus({
        state: "error",
        message: "Please fill in your name, email, and message.",
      });
      return;
    }

    if (!API_BASE_URL) {
      setFormStatus({
        state: "error",
        message:
          "API base URL is not configured. Set NEXT_PUBLIC_API_BASE_URL in your environment.",
      });
      return;
    }

    setFormStatus({ state: "loading" });

    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = (await response.json().catch(() => null)) as
        | { message?: string }
        | null;

      if (!response.ok) {
        throw new Error(
          data?.message ?? contactContent.defaultError
        );
      }

      event.currentTarget.reset();
      setFormStatus({
        state: "success",
        message: data?.message ?? contactContent.defaultSuccess,
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : contactContent.defaultError;
      setFormStatus({ state: "error", message });
    }
  }

  return (
    <div className="relative mx-auto flex w-full max-w-5xl flex-col gap-12 px-4 py-16 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl shadow-primary/10 backdrop-blur md:p-12">
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {contactContent.heading}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/70">
          {contactContent.description}
        </p>
      </section>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl border border-white/10 bg-black/40 p-8 shadow-2xl shadow-secondary/20 backdrop-blur"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-white/80">
              Name
            </Label>
            <Input
              id="name"
              name="name"
              placeholder={contactContent.placeholders.name}
              className="border-white/20 bg-black/30 text-white placeholder:text-white/40 focus-visible:ring-primary/50"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-white/80">
              Email
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder={contactContent.placeholders.email}
              className="border-white/20 bg-black/30 text-white placeholder:text-white/40 focus-visible:ring-primary/50"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="message" className="text-white/80">
            Message
          </Label>
          <Textarea
            id="message"
            name="message"
            placeholder={contactContent.placeholders.message}
            rows={6}
            className="border-white/20 bg-black/30 text-white placeholder:text-white/40 focus-visible:ring-primary/50"
            required
          />
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/60">{contactContent.responseTime}</p>
          <Button
            type="submit"
            size="lg"
            disabled={formStatus.state === "loading"}
          >
            {formStatus.state === "loading" ? "Sending..." : "Send message"}
          </Button>
        </div>

        {formStatus.state === "success" && (
          <Alert variant="success">
            <AlertTitle>Message sent</AlertTitle>
            <AlertDescription>{formStatus.message}</AlertDescription>
          </Alert>
        )}
        {formStatus.state === "error" && (
          <Alert variant="destructive">
            <AlertTitle>Submission failed</AlertTitle>
            <AlertDescription>{formStatus.message}</AlertDescription>
          </Alert>
        )}
      </form>
    </div>
  );
}




