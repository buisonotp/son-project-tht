"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { saveBoardItem, type FormState } from "@/app/actions/admin";
import type { BoardItem } from "@/db/schema";
import { input } from "./ui";

type Option = { id: number; name: string; unit: string; inStock: boolean };

export function BoardItemForm({ item, products }: { item?: BoardItem; products: Option[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveBoardItem, {});
  const [productId, setProductId] = useState(item ? String(item.productId) : "");
  const unit = products.find((p) => String(p.id) === productId)?.unit;

  return (
    <form action={action} className="space-y-5 rounded-lg bg-white p-6 ring-1 ring-line">
      <h2 className="display text-xl font-bold text-leaf">{item ? "Sửa dòng" : "Thêm sản phẩm vào bảng"}</h2>
      {item && <input type="hidden" name="id" value={item.id} />}
      <div>
        <label htmlFor="productId" className="text-sm font-medium">
          Sản phẩm
        </label>
        <select id="productId" name="productId" required value={productId} onChange={(e) => setProductId(e.target.value)} className={input}>
          <option value="">Chọn sản phẩm</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
              {p.inStock ? "" : " (hết hàng)"}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="orderedQty" className="text-sm font-medium">
          Số lượng đã đặt {unit && <span className="font-normal text-muted">({unit})</span>}
        </label>
        <input
          id="orderedQty"
          name="orderedQty"
          type="number"
          min={0}
          step={1}
          inputMode="numeric"
          defaultValue={item?.orderedQty || ""}
          className={input}
          placeholder="Ví dụ: 120"
        />
        <p className="mt-1 text-sm text-muted">Hiện trên trang chủ dạng “Đã đặt 120 {unit ?? "kg"}”. Để trống thì hiện nơi xuất xứ.</p>
      </div>
      <div>
        <label htmlFor="sortOrder" className="text-sm font-medium">
          Thứ tự <span className="font-normal text-muted">(số nhỏ đứng trên)</span>
        </label>
        <input id="sortOrder" name="sortOrder" type="number" min={0} step={1} inputMode="numeric" defaultValue={item?.sortOrder ?? ""} className={input} placeholder="Để trống: xếp cuối bảng" />
      </div>
      {state.error && (
        <p role="alert" className="rounded-md bg-chili/10 px-4 py-3 text-chili">
          {state.error}
        </p>
      )}
      <button disabled={pending} className="flex h-12 w-full items-center justify-center rounded-full bg-leaf font-semibold text-rice hover:bg-leaf-soft disabled:opacity-60">
        {pending ? "Đang lưu..." : item ? "Lưu thay đổi" : "Thêm vào bảng"}
      </button>
      {item && (
        <Link href="/admin/dat-hang-nhieu" className="block text-center text-sm text-muted hover:text-leaf">
          Hủy, thêm dòng mới
        </Link>
      )}
    </form>
  );
}
