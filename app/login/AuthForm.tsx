"use client";
import Link from "next/link";
import { useActionState } from "react";
import { login, requestReset, updatePassword, type AuthState } from "./actions";

export default function AuthForm({ mode, next }: { mode: "login" | "reset" | "update"; next?: string }) {
  const action = mode === "login" ? login : mode === "reset" ? requestReset : updatePassword;
  const [state, formAction, pending] = useActionState(action, {} as AuthState);
  return <form action={formAction} className="mt-9 grid gap-5">
    {mode === "login" && next && <input type="hidden" name="next" value={next} />}
    {mode !== "update" && <label className="grid gap-2 text-[10px] uppercase tracking-[.2em] text-bronze">Email<input name="email" type="email" autoComplete="email" required className="rounded-xl border border-ink/15 bg-surface px-4 py-3 text-base normal-case tracking-normal text-ink" /></label>}
    {mode !== "reset" && <label className="grid gap-2 text-[10px] uppercase tracking-[.2em] text-bronze">{mode === "update" ? "New password" : "Password"}<input name="password" type="password" autoComplete={mode === "update" ? "new-password" : "current-password"} minLength={mode === "update" ? 12 : 8} required className="rounded-xl border border-ink/15 bg-surface px-4 py-3 text-base normal-case tracking-normal text-ink" /></label>}
    {state.error && <p role="alert" className="rounded-xl border border-red-300/20 bg-red-300/5 p-4 text-sm text-red-800">{state.error}</p>}
    {state.message && <p role="status" className="rounded-xl border border-gold/25 bg-gold/5 p-4 text-sm">{state.message}</p>}
    <button disabled={pending} className="rounded-full bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[.18em] text-[#17130E] disabled:opacity-60">{pending ? "Working…" : mode === "login" ? "Enter Portal" : mode === "reset" ? "Send Reset Link" : "Update Password"}</button>
    {mode === "login" && <><label className="flex items-center gap-3 text-sm text-ink/72"><input type="checkbox" name="remember" defaultChecked className="accent-gold" /> Remember me on this device</label><Link href="/login/forgot-password" className="text-sm text-bronze">Forgot password?</Link></>}
    {mode !== "login" && <Link href="/login" className="text-sm text-bronze">Return to login</Link>}
  </form>;
}
