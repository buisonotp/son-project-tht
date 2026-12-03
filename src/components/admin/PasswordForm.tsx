"use client";

import { useActionState } from "react";
import { changePassword, type FormState } from "@/app/actions/admin";
import { input } from "./ui";

export function PasswordForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(changePassword, {});
  return (
    <form action={action} className="mt-4 space-y-4">
      <div>
        <label htmlFor="pw-cur" className="text-sm font-medium">
          Mật khẩu hiện tại
        </label>
        <input id="pw-cur" name="current" type="password" required autoComplete="current-password" className={input} />
      </div>
      <div>
        <label htmlFor="pw-new" className="text-sm font-medium">
          Mật khẩu mới <span className="font-normal text-muted">(ít nhất 10 ký tự)</span>
        </label>
        <input id="pw-new" name="next" type="password" required minLength={10} autoComplete="new-password" className={input} />
      </div>
      {state.error && <p className="rounded-md bg-chili/10 px-4 py-3 text-chili">{state.error}</p>}
      {state.ok && <p className="rounded-md bg-leaf/10 px-4 py-3 text-leaf">{state.ok}</p>}
      <button disabled={pending} className="h-11 rounded-full bg-leaf px-6 font-semibold text-rice hover:bg-leaf-soft disabled:opacity-60">
        {pending ? "Đang lưu..." : "Đổi mật khẩu"}
      </button>
    </form>
  );
}
