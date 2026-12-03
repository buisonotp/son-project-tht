"use client";

import { Trash2 } from "lucide-react";

export function DeleteButton({ action, id, what }: { action: (fd: FormData) => Promise<void>; id: number; what: string }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(`Xóa ${what}? Không thể hoàn tác.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold text-chili hover:bg-chili/10">
        <Trash2 size={16} aria-hidden /> Xóa {what}
      </button>
    </form>
  );
}
