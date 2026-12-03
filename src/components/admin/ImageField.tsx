"use client";

import { useRef, useState } from "react";
import { ImageUp } from "lucide-react";
import { input } from "./ui";

export function ImageField({ name, label, defaultValue = "" }: { name: string; label: string; defaultValue?: string }) {
  const [url, setUrl] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const upload = async (file: File) => {
    setBusy(true);
    setErr(null);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) setErr(data.error ?? "Tải ảnh thất bại.");
    else setUrl(data.url);
  };

  return (
    <div>
      <label htmlFor={`img-${name}`} className="text-sm font-medium">
        {label}
      </label>
      <div className="mt-1.5 flex gap-4">
        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md bg-mist ring-1 ring-line">
          {/* eslint-disable-next-line @next/next/no-img-element -- xem trước ảnh bất kỳ nguồn */}
          {url && <img src={url} alt="" className="h-full w-full object-cover" />}
        </div>
        <div className="min-w-0 flex-1">
          <input id={`img-${name}`} name={name} value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Dán link ảnh hoặc tải lên" className={input + " mt-0"} />
          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/avif" hidden onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={busy}
            className="mt-2 inline-flex h-10 items-center gap-2 rounded-full bg-mist px-4 text-sm font-semibold text-leaf hover:bg-leaf hover:text-rice disabled:opacity-60"
          >
            <ImageUp size={16} aria-hidden /> {busy ? "Đang tải..." : "Tải ảnh lên"}
          </button>
          {err && <p className="mt-1 text-sm text-chili">{err}</p>}
          <p className="mt-1 text-xs text-muted">JPG, PNG, WebP tối đa 5MB. Nên dùng ảnh ngang 1600px.</p>
        </div>
      </div>
    </div>
  );
}
