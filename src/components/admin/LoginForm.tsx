"use client";

import { useActionState } from "react";
import { login, type FormState } from "@/app/actions/admin";
import { fieldClass } from "@/components/contact/ContactForm";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(login, {});
  return (
    <form action={action} className="mt-6 space-y-5">
      <input type="hidden" name="next" value={next} />
      <div>
        <label htmlFor="l-email" className="font-medium">
          Email
        </label>
        <input id="l-email" name="email" type="email" required autoComplete="username" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="l-pass" className="font-medium">
          Mật khẩu
        </label>
        <input id="l-pass" name="password" type="password" required autoComplete="current-password" className={fieldClass} />
      </div>
      {state.error && (
        <p role="alert" className="rounded-md bg-chili/10 px-4 py-3 text-chili">
          {state.error}
        </p>
      )}
      <button disabled={pending} className="flex h-13 w-full items-center justify-center rounded-full bg-leaf font-semibold text-rice hover:bg-leaf-soft disabled:opacity-60">
        {pending ? "Đang đăng nhập..." : "Đăng nhập"}
      </button>
    </form>
  );
}
