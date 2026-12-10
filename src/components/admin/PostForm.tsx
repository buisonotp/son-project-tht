"use client";

import { useActionState, useState } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";
import { savePost, type FormState } from "@/app/actions/admin";
import type { Post } from "@/db/schema";
import { ImageField } from "./ImageField";
import { input } from "./ui";

const toDateInput = (ts: number) => new Date(ts + 7 * 3600_000).toISOString().slice(0, 10);

export function PostForm({ p }: { p?: Post }) {
  const [state, action, pending] = useActionState<FormState, FormData>(savePost, {});
  const [content, setContent] = useState(p?.content ?? "");
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [today] = useState(() => toDateInput(Date.now()));

  return (
    <form action={action} className="grid gap-8 xl:grid-cols-3">
      {p && <input type="hidden" name="id" value={p.id} />}
      <div className="space-y-5 rounded-lg bg-white p-6 ring-1 ring-line xl:col-span-2">
        <div>
          <label htmlFor="title" className="text-sm font-medium">
            Tiêu đề
          </label>
          <input id="title" name="title" required defaultValue={p?.title} className={input + " text-lg font-semibold"} />
        </div>
        <div>
          <label htmlFor="excerpt" className="text-sm font-medium">
            Tóm tắt <span className="font-normal text-muted">(hiện ở danh sách bài viết và khi chia sẻ)</span>
          </label>
          <textarea id="excerpt" name="excerpt" rows={2} defaultValue={p?.excerpt} className={input} />
        </div>
        <div>
          <div className="flex items-end justify-between">
            <label htmlFor="content" className="text-sm font-medium">
              Nội dung
            </label>
            <div className="flex gap-1 rounded-full bg-mist p-1 text-sm" role="tablist">
              {(["write", "preview"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={`rounded-full px-3 py-1 font-medium ${tab === t ? "bg-white shadow-sm" : "text-muted"}`}
                >
                  {t === "write" ? "Soạn" : "Xem trước"}
                </button>
              ))}
            </div>
          </div>
          <textarea
            id="content"
            name="content"
            rows={20}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className={`${input} font-mono text-sm leading-relaxed ${tab === "write" ? "" : "hidden"}`}
          />
          {tab === "preview" && (
            <div className="prose-thth mt-1.5 min-h-[20rem] rounded-md border border-line p-5" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(marked.parse(content, { async: false })) }} />
          )}
          <p className="mt-2 text-xs text-muted">
            Markdown: <code>## Tiêu đề</code>, <code>**chữ đậm**</code>, <code>- danh sách</code>, <code>&gt; trích dẫn</code>, <code>[liên kết](https://...)</code>,{" "}
            <code>![mô tả](link ảnh)</code>.
          </p>
        </div>
      </div>

      <div className="space-y-5">
        <div className="space-y-5 rounded-lg bg-white p-6 ring-1 ring-line">
          <label className="flex items-center gap-3 font-medium">
            <input type="checkbox" name="published" defaultChecked={p?.published ?? true} className="h-5 w-5 accent-[var(--brand-leaf)]" />
            Đăng công khai
          </label>
          <div>
            <label htmlFor="publishedAt" className="text-sm font-medium">
              Ngày đăng
            </label>
            <input id="publishedAt" name="publishedAt" type="date" defaultValue={p ? toDateInput(p.publishedAt) : today} className={input} />
          </div>
          <div>
            <label htmlFor="category" className="text-sm font-medium">
              Chuyên mục
            </label>
            <input id="category" name="category" list="post-cats" required defaultValue={p?.category ?? "Tin tức"} className={input} />
            <datalist id="post-cats">
              {["Tin công ty", "Mẹo chọn thực phẩm", "Công thức", "Hậu trường", "Dịch vụ", "Tin tức"].map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </div>
          <div>
            <label htmlFor="slug" className="text-sm font-medium">
              Đường dẫn <span className="font-normal text-muted">(tự tạo nếu để trống)</span>
            </label>
            <input id="slug" name="slug" defaultValue={p?.slug} className={input} />
          </div>
          <ImageField name="cover" label="Ảnh bìa" defaultValue={p?.cover} />
        </div>
        {state.error && (
          <p role="alert" className="rounded-md bg-chili/10 px-4 py-3 text-chili">
            {state.error}
          </p>
        )}
        <button disabled={pending} className="flex h-12 w-full items-center justify-center rounded-full bg-leaf font-semibold text-rice hover:bg-leaf-soft disabled:opacity-60">
          {pending ? "Đang lưu..." : p ? "Lưu thay đổi" : "Lưu bài viết"}
        </button>
      </div>
    </form>
  );
}
