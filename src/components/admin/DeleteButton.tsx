"use client";

import { Trash2 } from "lucide-react";

export function DeleteButton({
  action,
  id,
  what,
  name,
  compact = false,
}: {
  action: (fd: FormData) => Promise<void>;
  id: number;
  what: string;
  name?: string;
  compact?: boolean;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(`Xóa ${what}${name ? ` "${name}"` : ""}? Thao tác này không thể hoàn tác.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        aria-label={name ? `Xóa ${what} ${name}` : undefined}
        className={`inline-flex items-center gap-1.5 rounded-full font-semibold text-chili hover:bg-chili/10 ${compact ? "h-9 px-3 text-sm" : "h-10 px-4 text-sm"}`}
      >
        <Trash2 size={16} aria-hidden /> {compact ? "Xóa" : `Xóa ${what}`}
      </button>
    </form>
  );
}
