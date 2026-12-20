import * as React from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { CheckCircle2, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { safeRedirectPath } from "@/lib/auth-utils";
import { isAdminDemoMode } from "@/lib/admin-demo-mode";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>) => ({
    redirect: safeRedirectPath(search["redirect"]),
  }),
  head: () => ({
    meta: [
      { title: "Customer Account – GAJANANA" },
      {
        name: "description",
        content: "Sign in or create your GAJANANA customer account.",
      },
      { property: "og:title", content: "Customer Account – GAJANANA" },
      {
        property: "og:description",
        content: "Sign in or create your GAJANANA customer account.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CustomerAuthPage,
});

function CustomerAuthPage() {
  const { redirect: redirectPath } = Route.useSearch();
  const navigate = useNavigate();
  const [mode, setMode] = React.useState<"sign-in" | "sign-up">("sign-in");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState("");

  React.useEffect(() => {
    let active = true;
    if (isAdminDemoMode) {
      void import("@/lib/customer-demo-auth")
        .then(({ getDemoCustomerEmail }) => {
          if (active && getDemoCustomerEmail()) {
            void navigate({ to: redirectPath, replace: true });
          }
        })
        .catch(() => {
          if (active) setError("Your local demo account could not be read. Please try again.");
        });
      return () => {
        active = false;
      };
    }
    void supabase.auth.getUser().then(({ data }) => {
      if (active && data.user) void navigate({ to: redirectPath, replace: true });
    });
    return () => {
      active = false;
    };
  }, [navigate, redirectPath]);

  async function submitEmailPassword(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (mode === "sign-up" && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setPending(true);
    const normalizedEmail = email.trim().toLowerCase();

    try {
      if (isAdminDemoMode) {
        const { registerDemoCustomer, signInDemoCustomer } =
          await import("@/lib/customer-demo-auth");
        if (mode === "sign-up") {
          await registerDemoCustomer(normalizedEmail, password);
          setPassword("");
          setConfirmPassword("");
          setMode("sign-in");
          setSuccess("Local demo account created. Sign in to continue to checkout.");
          return;
        }

        await signInDemoCustomer(normalizedEmail, password);
        setPassword("");
        await navigate({ to: redirectPath, replace: true });
        return;
      }

      if (mode === "sign-up") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: normalizedEmail,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth?redirect=${encodeURIComponent(redirectPath)}`,
          },
        });
        if (signUpError) {
          setError(signUpError.message);
          return;
        }
        if (data.session) {
          const { error: signOutError } = await supabase.auth.signOut();
          if (signOutError) {
            setError(
              "Your account was created, but sign-in could not be reset. Please sign out and try again.",
            );
            return;
          }
        }
        setPassword("");
        setConfirmPassword("");
        setMode("sign-in");
        setSuccess(
          data.session
            ? "Your account has been created. Please sign in."
            : "Account created. Check your email to confirm your address, then sign in.",
        );
        return;
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });
      if (signInError) {
        setError(signInError.message);
        return;
      }
      setPassword("");
      await navigate({ to: redirectPath, replace: true });
    } catch {
      setError(
        mode === "sign-up"
          ? "Your account could not be created. Please try again."
          : "Sign-in could not be completed. Check your details and try again.",
      );
    } finally {
      setPending(false);
    }
  }

  function changeMode(nextMode: "sign-in" | "sign-up") {
    setMode(nextMode);
    setError("");
    setSuccess("");
  }

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-1 items-center px-4 py-10 sm:px-6 sm:py-14">
      <div className="grid w-full overflow-hidden rounded-2xl border border-border bg-card shadow-lg md:min-h-[560px] md:grid-cols-[0.9fr_1.1fr]">
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-primary p-9 text-primary-foreground md:flex lg:p-12">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-20 h-72 w-72 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute -right-12 -top-8 h-48 w-48 rounded-full border border-white/10"
          />
          <div className="relative">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-gold">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              GAJANANA
            </p>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight lg:text-5xl">
              A better way to shop.
            </h1>
            <p className="mt-4 max-w-sm text-sm leading-6 text-primary-foreground/75">
              Sign in to keep your account details and shopping experience together.
            </p>
          </div>

          <ul className="relative space-y-4 text-sm text-primary-foreground/85">
            <li className="flex items-center gap-3">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
              Your details in one secure place
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
              Easy access to your cart and wishlist
            </li>
          </ul>
        </aside>

        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
          <div className="w-full max-w-md">
            <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-primary md:hidden">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Customer account
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-primary">
              {mode === "sign-in" ? "Welcome back" : "Create your account"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {mode === "sign-in"
                ? "Sign in with your email and password to continue."
                : "Enter your email and choose a password to get started."}
            </p>
            {isAdminDemoMode && (
              <p className="mt-4 rounded-md border border-primary/20 bg-accent p-3 text-sm leading-relaxed text-primary">
                Development demo only. Accounts are saved in this browser and are not real or
                shared. Supabase is not connected.
              </p>
            )}

            <form onSubmit={(event) => void submitEmailPassword(event)} className="mt-7 space-y-5">
              <div>
                <Label htmlFor="customer-email">Email address</Label>
                <div className="relative mt-2">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="customer-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="h-11 pl-9"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="customer-password">Password</Label>
                <div className="relative mt-2">
                  <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="customer-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete={mode === "sign-up" ? "new-password" : "current-password"}
                    minLength={mode === "sign-up" ? 8 : undefined}
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder={
                      mode === "sign-up" ? "At least 8 characters" : "Enter your password"
                    }
                    className="h-11 pl-9 pr-10"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((visible) => !visible)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1.5 text-muted-foreground transition-colors hover:text-primary"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {mode === "sign-up" && (
                  <p className="mt-2 text-xs text-muted-foreground">
                    Use at least 8 characters for your password.
                  </p>
                )}
              </div>
              {mode === "sign-up" && (
                <div>
                  <Label htmlFor="customer-confirm-password">Confirm password</Label>
                  <div className="relative mt-2">
                    <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="customer-confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      autoComplete="new-password"
                      minLength={8}
                      required
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                      placeholder="Re-enter your password"
                      className="h-11 pl-9 pr-10"
                    />
                    <button
                      type="button"
                      aria-label={
                        showConfirmPassword ? "Hide confirm password" : "Show confirm password"
                      }
                      onClick={() => setShowConfirmPassword((visible) => !visible)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1.5 text-muted-foreground transition-colors hover:text-primary"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              {error && (
                <p
                  role="alert"
                  className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
                >
                  {error}
                </p>
              )}
              {success && (
                <p
                  role="status"
                  className="rounded-md border border-primary/20 bg-accent p-3 text-sm leading-relaxed text-primary"
                >
                  {success}
                </p>
              )}

              <Button type="submit" disabled={pending} className="h-11 w-full">
                {pending
                  ? mode === "sign-up"
                    ? "Creating account…"
                    : "Signing in…"
                  : mode === "sign-up"
                    ? "Create account"
                    : "Sign in"}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              {mode === "sign-in" ? "New to GAJANANA?" : "Already have an account?"}{" "}
              <button
                type="button"
                disabled={pending}
                onClick={() => changeMode(mode === "sign-in" ? "sign-up" : "sign-in")}
                className="font-semibold text-primary hover:underline disabled:opacity-60"
              >
                {mode === "sign-in" ? "Register" : "Sign in"}
              </button>
            </p>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Administrator?{" "}
              <Link
                to="/admin/login"
                search={{ redirect: "/admin/dashboard" }}
                className="font-semibold text-primary hover:underline"
              >
                Admin login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
