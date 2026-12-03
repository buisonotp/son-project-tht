"use client";

import { useState } from "react";
import { Check, Minus, Plus, ShoppingBasket } from "lucide-react";
import { useCart, type CartLine } from "@/components/cart/CartProvider";

export function AddToCartButton({
  line,
  compact = false,
  disabled = false,
}: {
  line: Omit<CartLine, "qty">;
  compact?: boolean;
  disabled?: boolean;
}) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [done, setDone] = useState(false);

  const onAdd = () => {
    add(line, compact ? 1 : qty);
    setDone(true);
    setTimeout(() => setDone(false), 1400);
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={onAdd}
        disabled={disabled}
        aria-label={`Thêm ${line.name} vào giỏ`}
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
          done ? "bg-turmeric text-night" : "bg-mist text-leaf hover:bg-leaf hover:text-rice"
        }`}
      >
        {done ? <Check size={19} /> : <Plus size={19} />}
      </button>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex h-13 items-center rounded-full border border-line bg-white">
        <button type="button" className="grid h-13 w-12 place-items-center" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Giảm số lượng">
          <Minus size={17} />
        </button>
        <input
          aria-label="Số lượng"
          inputMode="numeric"
          value={qty}
          onChange={(e) => setQty(Math.max(1, Math.min(99, Number(e.target.value.replace(/\D/g, "")) || 1)))}
          className="w-10 bg-transparent text-center font-semibold outline-none"
        />
        <button type="button" className="grid h-13 w-12 place-items-center" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Tăng số lượng">
          <Plus size={17} />
        </button>
      </div>
      <button
        type="button"
        onClick={onAdd}
        disabled={disabled}
        className={`inline-flex h-13 items-center gap-2 rounded-full px-7 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
          done ? "bg-turmeric text-night" : "bg-leaf text-rice hover:bg-leaf-soft"
        }`}
      >
        {done ? <Check size={19} /> : <ShoppingBasket size={19} />}
        {disabled ? "Tạm hết hàng" : done ? "Đã thêm vào giỏ" : "Thêm vào giỏ"}
      </button>
    </div>
  );
}
