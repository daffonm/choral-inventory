"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/providers/AuthProvider";
import { Icons } from "@/components/ui";
import { Button } from "@/components/ui/shadcn/button";
import { Checkbox } from "@/components/ui/shadcn/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/shadcn/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/shadcn/input-group";

export default function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email || !password) {
      setErrorMessage("Harap masukkan email dan kata sandi.");
      return;
    }

    setIsLoading(true);
    try {
      const result = await login(email, password, keepSignedIn);
      if (result.success) {
        router.push("/persediaan");
      } else {
        setErrorMessage(result.error);
      }
    } catch {
      setErrorMessage("Terjadi kesalahan sistem saat mencoba masuk.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickFill = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setErrorMessage("");
  };

  // Stagger order for the entrance animation (40ms apart)
  const stagger = (i) => ({ "--i": i });

  // Corner "+" marks of the dashed frame, centred on each corner
  const corners = ["-left-[7px] -top-[7px]", "-right-[7px] -top-[7px]", "-left-[7px] -bottom-[7px]", "-right-[7px] -bottom-[7px]"];

  // App toggles `.dark` by class while Tailwind's `dark:` is media-based, so set the input surface explicitly.
  const inputGroup = "h-10 rounded-lg border-input bg-white/[0.03] dark:bg-white/[0.03]";

  return (
    <div
      data-slot="login-container"
      className="min-h-screen w-full flex items-center justify-center lg:justify-end p-4 sm:p-6 lg:pr-[8vw] bg-background relative overflow-hidden"
    >
      {/* Background: portrait photo on small screens, widescreen version from md up */}
      <div
        data-slot="background-image"
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-[url('/login-bg-portrait.jpg')] md:bg-[url('/login-bg.jpg')] pointer-events-none"
      />

      {/* Framed panel (auth-7 composition): dashed frame, corner marks, form section + footer section */}
      <section
        data-slot="card"
        aria-labelledby="login-title"
        className="login-card relative z-10 w-full max-w-[420px] border border-dashed border-white/20 bg-background"
      >
        {corners.map((pos) => (
          <Icons.Plus key={pos} aria-hidden="true" className={`absolute ${pos} size-3.5 text-white/40`} />
        ))}

        <div className="px-6 sm:px-10 pt-10 pb-8">
          <header className="login-stagger text-center select-none" style={stagger(0)}>
            <p className="font-heading text-sm font-bold text-primary">CHORAL.ID</p>
            <h1 id="login-title" className="mt-3 text-2xl font-bold tracking-tight text-foreground">
              Masuk ke akun Anda
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">Gunakan email kerja yang terdaftar.</p>
          </header>

          <form onSubmit={handleSubmit} className="mt-8" noValidate>
            <FieldGroup className="gap-5">
              {errorMessage && (
                <div
                  data-slot="alert-error"
                  role="alert"
                  className="login-alert rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
                >
                  {errorMessage}
                </div>
              )}

              <Field className="login-stagger gap-2" style={stagger(1)}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <InputGroup className={inputGroup}>
                  <InputGroupAddon>
                    <Icons.Mail aria-hidden="true" />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@choral.id"
                    required
                    disabled={isLoading}
                    autoComplete="email"
                    className="text-sm"
                  />
                </InputGroup>
              </Field>

              <Field className="login-stagger gap-2" style={stagger(2)}>
                <FieldLabel htmlFor="password">Kata sandi</FieldLabel>
                <InputGroup className={inputGroup}>
                  <InputGroupAddon>
                    <Icons.Lock aria-hidden="true" />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={isLoading}
                    autoComplete="current-password"
                    className="text-sm"
                  />
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton
                      size="icon-xs"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                      aria-pressed={showPassword}
                      className="rounded-md active:scale-[0.96]"
                    >
                      {showPassword ? <Icons.EyeOff /> : <Icons.Eye />}
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>
              </Field>

              <Field orientation="horizontal" className="login-stagger" style={stagger(3)}>
                <Checkbox
                  id="keep-signed-in"
                  name="keep-signed-in"
                  checked={keepSignedIn}
                  onCheckedChange={(value) => setKeepSignedIn(value === true)}
                  disabled={isLoading}
                  className="login-checkbox dark:bg-transparent"
                />
                <FieldContent className="gap-1">
                  <FieldLabel htmlFor="keep-signed-in" className="font-normal">Tetap masuk</FieldLabel>
                  <FieldDescription className="text-xs">
                    Hanya di HP/perangkat scanner pribadi, jangan di komputer bersama.
                  </FieldDescription>
                </FieldContent>
              </Field>

              <Field className="login-stagger" style={stagger(4)}>
                <Button type="submit" size="lg" disabled={isLoading} aria-busy={isLoading} className="w-full font-semibold active:scale-[0.97] transition-[background-color,transform] duration-150 ease-out">
                  {isLoading ? (
                    <span key="loading" className="login-swap flex items-center gap-2">
                      <span className="size-4 rounded-full border-2 border-current border-t-transparent animate-spin [animation-duration:500ms]" />
                      Mengotentikasi...
                    </span>
                  ) : (
                    <span key="idle" className="login-swap">Masuk</span>
                  )}
                </Button>
              </Field>

              <FieldSeparator className="login-stagger" style={stagger(5)}>atau</FieldSeparator>

              <Field className="login-stagger" style={stagger(5)}>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => handleQuickFill("admin@choral.id", "choral2026")}
                  disabled={isLoading}
                  className="w-full bg-transparent dark:bg-transparent active:scale-[0.97] transition-[background-color,transform] duration-150 ease-out"
                >
                  Gunakan akun demo
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </div>

        {/* Footer section, split by the dashed rule like auth-7 */}
        <footer className="login-stagger border-t border-dashed border-white/20 px-6 py-4" style={stagger(6)}>
          <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground select-none">
            <Icons.ShieldCheck aria-hidden="true" className="size-3.5 shrink-0" />
            Terlindungi dengan Firebase Auth &amp; Firestore Rules
          </p>
        </footer>
      </section>
    </div>
  );
}
