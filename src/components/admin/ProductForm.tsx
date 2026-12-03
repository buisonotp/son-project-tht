"use client";

import { useActionState } from "react";
import { saveProduct, type FormState } from "@/app/actions/admin";
import type { Product } from "@/db/schema";
import { categories } from "@/config/site";
import { ImageField } from "./ImageField";
import { input } from "./ui";

export function ProductForm({ p }: { p?: Product }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveProduct, {});
  return (
    <form action={action} className="grid gap-8 xl:grid-cols-3">
      {p && <input type="hidden" name="id" value={p.id} />}
      <div className="space-y-5 rounded-lg bg-white p-6 ring-1 ring-line xl:col-span-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium">
            Tên sản phẩm
          </label>
          <input id="name" name="name" required defaultValue={p?.name} className={input} />
        </div>
        <div>
          <label htmlFor="slug" className="text-sm font-medium">
            Đường dẫn <span className="font-normal text-muted">(để trống sẽ tạo tự động từ tên)</span>
          </label>
          <input id="slug" name="slug" defaultValue={p?.slug} className={input} placeholder="vi-du-cai-bo-xoi" />
        </div>
        <div>
          <label htmlFor="shortDesc" className="text-sm font-medium">
            Mô tả ngắn
          </label>
          <textarea id="shortDesc" name="shortDesc" rows={2} defaultValue={p?.shortDesc} className={input} />
        </div>
        <div>
          <label htmlFor="description" className="text-sm font-medium">
            Mô tả chi tiết <span className="font-normal text-muted">(hỗ trợ Markdown: **đậm**, ## tiêu đề, - danh sách)</span>
          </label>
          <textarea id="description" name="description" rows={10} defaultValue={p?.description} className={input + " font-mono text-sm"} />
        </div>
        <ImageField name="image" label="Ảnh sản phẩm" defaultValue={p?.image} />
      </div>

      <div className="space-y-5">
        <div className="space-y-5 rounded-lg bg-white p-6 ring-1 ring-line">
          <div>
            <label htmlFor="category" className="text-sm font-medium">
              Danh mục
            </label>
            <select id="category" name="category" defaultValue={p?.category ?? categories[0].slug} className={input}>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="price" className="text-sm font-medium">
                Giá (₫)
              </label>
              <input id="price" name="price" type="number" min={0} step={500} required defaultValue={p?.price} className={input} />
            </div>
            <div>
              <label htmlFor="salePrice" className="text-sm font-medium">
                Giá khuyến mãi
              </label>
              <input id="salePrice" name="salePrice" type="number" min={0} step={500} defaultValue={p?.salePrice ?? ""} className={input} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="unit" className="text-sm font-medium">
                Đơn vị tính
              </label>
              <input id="unit" name="unit" required defaultValue={p?.unit ?? "kg"} className={input} placeholder="kg, 500g, hộp" />
            </div>
            <div>
              <label htmlFor="sortOrder" className="text-sm font-medium">
                Thứ tự hiển thị
              </label>
              <input id="sortOrder" name="sortOrder" type="number" min={0} defaultValue={p?.sortOrder ?? 0} className={input} />
            </div>
          </div>
          <div>
            <label htmlFor="origin" className="text-sm font-medium">
              Xuất xứ
            </label>
            <input id="origin" name="origin" defaultValue={p?.origin} className={input} placeholder="Ví dụ: Đà Lạt, Lâm Đồng" />
          </div>
          <label className="flex items-center gap-3">
            <input type="checkbox" name="inStock" defaultChecked={p?.inStock ?? true} className="h-5 w-5 accent-[var(--brand-leaf)]" />
            Còn hàng
          </label>
          <label className="flex items-center gap-3">
            <input type="checkbox" name="featured" defaultChecked={p?.featured ?? false} className="h-5 w-5 accent-[var(--brand-leaf)]" />
            Hiển thị nổi bật trên trang chủ
          </label>
        </div>
        {state.error && (
          <p role="alert" className="rounded-md bg-chili/10 px-4 py-3 text-chili">
            {state.error}
          </p>
        )}
        <button disabled={pending} className="flex h-12 w-full items-center justify-center rounded-full bg-leaf font-semibold text-rice hover:bg-leaf-soft disabled:opacity-60">
          {pending ? "Đang lưu..." : p ? "Lưu thay đổi" : "Thêm sản phẩm"}
        </button>
      </div>
    </form>
  );
}
