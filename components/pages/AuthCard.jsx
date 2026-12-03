"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { auth } from "@/lib/content";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/layout/Logo";
import { useToast } from "@/components/ui/Toast";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.77.43 3.45 1.18 4.94l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
    </svg>
  );
}

function validate(mode, v) {
  const e = {};
  if (mode === "signup" && v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!v.email.trim()) e.email = "Email is required.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (!v.password) e.password = "Password is required.";
  else if (mode === "signup" && v.password.length < 8) e.password = "Use at least 8 characters.";
  else if (mode === "signup" && !/\d/.test(v.password)) e.password = "Include at least one number.";
  return e;
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-head">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

const inputBase =
  "h-12 w-full rounded-btn border bg-surface px-4 text-[15px] text-head outline-none transition-[border-color,box-shadow] placeholder:text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/15";

/** Centered glass auth card for /login and /signup with client-side validation. */
export function AuthCard({ mode }) {
  const copy = auth[mode];
  const uid = useId();
  const { toast } = useToast();
  const [values, setValues] = useState({ name: "", email: "", password: "", remember: true });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const update = (key) => (e) => {
    const next = { ...values, [key]: key === "remember" ? e.target.checked : e.target.value };
    setValues(next);
    if (touched) setErrors(validate(mode, next));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    const errs = validate(mode, values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`${uid}-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setSubmitting(true);
    // AUTH: call the Tuitx auth API here, e.g.
    //   POST /api/auth/login  { email, password, remember }
    //   POST /api/auth/register { name, email, password }
    // then store the session and redirect to the dashboard.
    window.setTimeout(() => {
      setSubmitting(false);
      toast(mode === "login" ? "Signed in successfully" : "Account created. Welcome to Tuitx!");
    }, 900);
  };

  const onGoogle = () => {
    // AUTH: start the Google OAuth flow here (e.g. redirect to /api/auth/google).
    toast("Redirecting to Google sign-in…", "info");
  };

  const errProps = (k) => ({
    "aria-invalid": Boolean(errors[k]) || undefined,
    "aria-describedby": errors[k] ? `${uid}-${k}-error` : undefined,
  });

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pb-16 pt-32">
      {/* gradient blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-24 size-[420px] animate-float-slow rounded-full bg-brand/30 blur-[110px]" />
        <div className="absolute -right-24 bottom-10 size-[380px] animate-float rounded-full bg-violet/30 blur-[110px]" />
        <div className="absolute left-1/2 top-1/2 size-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink/15 blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="glass relative w-full max-w-md rounded-card p-7 shadow-lift sm:p-9"
      >
        <div className="flex flex-col items-center text-center">
          <Link href="/" aria-label="Tuitx home">
            <LogoMark size={52} />
          </Link>
          <h1 className="mt-5 font-display text-2xl font-extrabold sm:text-3xl">{copy.title}</h1>
          <p className="mt-2 text-[15px]">{copy.sub}</p>
        </div>

        <form noValidate onSubmit={onSubmit} className="mt-8 flex flex-col gap-4">
          {mode === "signup" && (
            <Field id={`${uid}-name`} label="Full name" error={errors.name}>
              <input
                id={`${uid}-name`}
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={update("name")}
                className={cn(inputBase, errors.name ? "border-red-500" : "border-line")}
                placeholder="Priya Sharma"
                {...errProps("name")}
              />
            </Field>
          )}
          <Field id={`${uid}-email`} label="Email" error={errors.email}>
            <input
              id={`${uid}-email`}
              type="email"
              autoComplete="email"
              inputMode="email"
              value={values.email}
              onChange={update("email")}
              className={cn(inputBase, errors.email ? "border-red-500" : "border-line")}
              placeholder="you@school.edu.in"
              {...errProps("email")}
            />
          </Field>
          <Field id={`${uid}-password`} label="Password" error={errors.password}>
            <div className="relative">
              <input
                id={`${uid}-password`}
                type={showPw ? "text" : "password"}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                value={values.password}
                onChange={update("password")}
                className={cn(inputBase, "pr-12", errors.password ? "border-red-500" : "border-line")}
                placeholder={mode === "signup" ? "At least 8 characters" : "Your password"}
                {...errProps("password")}
              />
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                aria-label={showPw ? "Hide password" : "Show password"}
                aria-pressed={showPw}
                className="absolute right-2 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted transition hover:text-head"
              >
                {showPw ? <EyeOff className="size-[18px]" aria-hidden /> : <Eye className="size-[18px]" aria-hidden />}
              </button>
            </div>
          </Field>

          <div className="flex items-center justify-between text-sm">
            <label className="inline-flex cursor-pointer items-center gap-2 font-medium">
              <input
                type="checkbox"
                checked={values.remember}
                onChange={update("remember")}
                className="size-4 rounded accent-brand"
              />
              {auth.remember}
            </label>
            {mode === "login" && (
              <a href="mailto:support@tuitx.com?subject=Password%20reset" className="font-semibold text-brand hover:underline dark:text-brand-300">
                Forgot password?
              </a>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-btn bg-brand-gradient font-semibold text-white shadow-glow transition hover:brightness-110 disabled:opacity-70"
          >
            {submitting && <Loader2 className="size-4 animate-spin" aria-hidden />}
            {copy.submit}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-muted">
          <span className="h-px flex-1 bg-line" />
          {auth.divider}
          <span className="h-px flex-1 bg-line" />
        </div>

        <button
          type="button"
          onClick={onGoogle}
          className="inline-flex h-12 w-full items-center justify-center gap-3 rounded-btn border border-line bg-surface font-semibold text-head transition hover:border-brand/40"
        >
          <GoogleIcon />
          {auth.google}
        </button>

        <p className="mt-7 text-center text-sm">
          {copy.switchText}{" "}
          <Link href={copy.switchHref} className="font-semibold text-brand hover:underline dark:text-brand-300">
            {copy.switchLabel}
          </Link>
        </p>
      </motion.div>
    </section>
  );
}
