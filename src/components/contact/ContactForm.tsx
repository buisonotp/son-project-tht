"use client";

import { useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitContact, type ContactState } from "@/app/actions/contact";

const topics: Record<string, string> = {
  "dat-hang": "Đặt hàng cho gia đình",
  "bao-gia": "Báo giá cho doanh nghiệp",
  "ho-so": "Hồ sơ năng lực, chứng nhận",
  "tham-quan": "Đặt lịch tham quan xưởng",
  "gop-y": "Góp ý, khiếu nại",
  khac: "Khác",
};

export const fieldClass =
  "mt-2 block w-full rounded-md border border-line bg-white px-4 py-3 text-[1rem] outline-none transition-colors focus:border-leaf focus:ring-2 focus:ring-leaf/15";

export function ContactForm({ defaultTopic = "" }: { defaultTopic?: string }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, {});

  if (state.ok) {
    return (
      <div role="status" className="rounded-lg bg-mist p-8">
        <CheckCircle2 className="text-leaf" size={36} aria-hidden />
        <h3 className="display mt-4 text-3xl font-extrabold text-leaf">Đã gửi tin nhắn</h3>
        <p className="mt-3 max-w-md leading-relaxed">Chúng tôi sẽ gọi lại cho bạn trong thời gian sớm nhất. Cần gấp, hãy gọi hotline hoặc nhắn Zalo.</p>
      </div>
    );
  }

  const f = state.fields ?? {};
  const topicDefault = f.topic || topics[defaultTopic] || "";

  return (
    <form action={action} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
      <div>
        <label htmlFor="c-name" className="font-medium">
          Họ và tên
        </label>
        <input id="c-name" name="name" required minLength={2} autoComplete="name" defaultValue={f.name} className={fieldClass} />
      </div>
      <div>
        <label htmlFor="c-phone" className="font-medium">
          Số điện thoại
        </label>
        <input id="c-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" defaultValue={f.phone} className={fieldClass} placeholder="0901 234 567" />
      </div>
      <div>
        <label htmlFor="c-email" className="font-medium">
          Email <span className="font-normal text-muted">(không bắt buộc)</span>
        </label>
        <input id="c-email" name="email" type="email" autoComplete="email" defaultValue={f.email} className={fieldClass} />
      </div>
      <div>
        <label htmlFor="c-topic" className="font-medium">
          Bạn cần hỗ trợ về
        </label>
        <select id="c-topic" name="topic" defaultValue={topicDefault} className={fieldClass}>
          <option value="">Chọn chủ đề</option>
          {Object.values(topics).map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-message" className="font-medium">
          Nội dung
        </label>
        <textarea
          id="c-message"
          name="message"
          required
          minLength={10}
          rows={5}
          defaultValue={f.message}
          className={fieldClass}
          placeholder="Ví dụ: Bếp ăn công ty cần 50kg rau các loại và 20kg thịt heo mỗi ngày, giao tại KCN Amata, Biên Hòa."
        />
      </div>
      {/* Bẫy spam: người dùng thật không thấy ô này */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {state.error && (
        <p role="alert" className="rounded-md bg-chili/10 px-4 py-3 text-chili sm:col-span-2">
          {state.error}
        </p>
      )}
      <div className="sm:col-span-2">
        <button disabled={pending} className="inline-flex h-14 items-center rounded-full bg-leaf px-9 font-semibold text-rice hover:bg-leaf-soft disabled:opacity-60">
          {pending ? "Đang gửi..." : "Gửi tin nhắn"}
        </button>
      </div>
    </form>
  );
}
