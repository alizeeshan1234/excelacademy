"use client";

import { useActionState } from "react";
import { signIn, type SignInState } from "./actions";

const initial: SignInState = {};

export function SignInForm() {
  const [state, action, pending] = useActionState(signIn, initial);
  return (
    <div className="flex min-h-dvh items-center justify-center bg-chalk px-5">
      <form
        action={action}
        className="w-full max-w-sm rounded-lg bg-surface p-8 shadow-sm"
      >
        <h1 className="font-display text-3xl font-bold text-heading">
          Excel Academy admin
        </h1>
        <label htmlFor="password" className="label mt-6">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          className="field"
          aria-invalid={Boolean(state.error)}
          aria-describedby={state.error ? "password-error" : undefined}
          required
        />
        {state.error && (
          <p id="password-error" role="alert" className="field-error">
            {state.error}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="btn btn-navy mt-6 w-full disabled:opacity-60"
        >
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
