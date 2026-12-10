"use server";

import { z } from "zod";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { esc, sendMail } from "@/lib/mail";
import { rateLimit, TOO_MANY } from "@/lib/rate-limit";

const Contact = z.object({
  name: z.string().trim().min(2, "Vui lòng nhập họ tên.").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?84|0)[0-9\s.]{8,12}$/, "Số điện thoại chưa đúng, ví dụ 0901 234 567."),
  email: z.union([z.literal(""), z.string().trim().email("Email chưa đúng định dạng.")]),
  topic: z.string().trim().max(60),
  message: z.string().trim().min(10, "Nội dung cần ít nhất 10 ký tự.").max(3000),
  website: z.string().max(0).optional(), // bẫy chống spam
});

export type ContactState = { ok?: boolean; error?: string; fields?: Record<string, string> };

export async function submitContact(_: ContactState, fd: FormData): Promise<ContactState> {
  const raw = Object.fromEntries(["name", "phone", "email", "topic", "message", "website"].map((k) => [k, String(fd.get(k) ?? "")]));
  const parsed = Contact.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Thông tin chưa hợp lệ.", fields: raw };
  }
  const d = parsed.data;
  if (!(await rateLimit("contact", 5, 10 * 60_000))) return { error: TOO_MANY, fields: raw };
  const db = await getDb();
  const [row] = await db
    .insert(schema.contacts)
    .values({ name: d.name, phone: d.phone, email: d.email, topic: d.topic, message: d.message, createdAt: Date.now() })
    .returning({ id: schema.contacts.id });

  const sent = await sendMail({
    subject: `[Website] ${d.topic || "Liên hệ"} – ${d.name}`,
    replyTo: d.email || undefined,
    html: `
      <h2>Liên hệ mới từ website</h2>
      <p><b>Họ tên:</b> ${esc(d.name)}<br/>
      <b>Điện thoại:</b> ${esc(d.phone)}<br/>
      <b>Email:</b> ${esc(d.email || "(không có)")}<br/>
      <b>Chủ đề:</b> ${esc(d.topic || "(không chọn)")}</p>
      <p style="white-space:pre-wrap">${esc(d.message)}</p>`,
  });
  if (sent && row) {
    await db.update(schema.contacts).set({ emailed: true }).where(eq(schema.contacts.id, row.id));
  }
  return { ok: true };
}
