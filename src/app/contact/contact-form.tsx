"use client";

import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { CheckCircle2, CircleAlert, Loader2, Send } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { submitContact } from "./actions";
import type { ContactField, ContactState } from "./schema";

const initialState: ContactState = { status: "idle" };

const fieldStyles =
  "w-full rounded-xl border border-border-strong bg-background px-4 py-3 text-[0.9375rem] text-foreground transition-[border-color,box-shadow] placeholder:text-subtle hover:border-foreground/25 focus:border-accent focus:ring-4 focus:ring-ring/30 focus:outline-none aria-[invalid=true]:border-danger";

export const ContactForm = () => {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  const errorFor = (field: ContactField) => (state.status === "error" ? state.fieldErrors?.[field] : undefined);
  const valueFor = (field: ContactField) => (state.status === "error" ? state.values?.[field] : undefined);

  return (
    <form ref={formRef} action={formAction} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" error={errorFor("name")}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            placeholder="Jane Doe"
            defaultValue={valueFor("name")}
            aria-invalid={Boolean(errorFor("name"))}
            aria-describedby={errorFor("name") ? "name-error" : undefined}
            className={fieldStyles}
          />
        </Field>
        <Field label="Email" name="email" error={errorFor("email")}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="jane@company.com"
            defaultValue={valueFor("email")}
            aria-invalid={Boolean(errorFor("email"))}
            aria-describedby={errorFor("email") ? "email-error" : undefined}
            className={fieldStyles}
          />
        </Field>
      </div>

      <Field label="Message" name="message" error={errorFor("message")}>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="Tell me about the role or project…"
          defaultValue={valueFor("message")}
          aria-invalid={Boolean(errorFor("message"))}
          aria-describedby={errorFor("message") ? "message-error" : undefined}
          className={cn(fieldStyles, "resize-y")}
        />
      </Field>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={pending} className={buttonStyles({ className: "w-full sm:w-auto" })}>
          {pending ? <Loader2 className="animate-spin" /> : <Send />}
          {pending ? "Sending…" : "Send message"}
        </button>

        <p role="status" aria-live="polite" className="text-sm">
          {state.status === "success" ? (
            <span className="inline-flex items-center gap-1.5 text-success">
              <CheckCircle2 className="size-4 shrink-0" /> {state.message}
            </span>
          ) : null}
          {state.status === "error" ? (
            <span className="inline-flex items-center gap-1.5 text-danger">
              <CircleAlert className="size-4 shrink-0" /> {state.message}
            </span>
          ) : null}
        </p>
      </div>
    </form>
  );
};

type FieldProps = {
  label: string;
  name: ContactField;
  error?: string;
  children: ReactNode;
};

const Field = ({ label, name, error, children }: FieldProps) => (
  <div className="space-y-2">
    <label htmlFor={name} className="text-sm font-medium">
      {label}
    </label>
    {children}
    {error ? (
      <p id={`${name}-error`} className="text-sm text-danger">
        {error}
      </p>
    ) : null}
  </div>
);
