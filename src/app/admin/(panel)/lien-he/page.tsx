import { connection } from "next/server";
import { desc } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { AdminTitle, Badge, Panel } from "@/components/admin/ui";
import { toggleContact } from "@/app/actions/admin";
import { dateTimeVi } from "@/lib/format";

export const metadata = { title: "Liên hệ" };

export default async function AdminContacts() {
  await connection();
  const db = await getDb();
  const rows = await db.select().from(schema.contacts).orderBy(desc(schema.contacts.createdAt)).limit(300);
  return (
    <>
      <AdminTitle title="Liên hệ">
        <p className="mt-1 text-muted">Tin nhắn gửi từ form Liên hệ. Mỗi tin cũng được gửi về email nếu đã cấu hình SMTP.</p>
      </AdminTitle>
      {rows.length === 0 && (
        <Panel>
          <p className="p-6 text-muted">Chưa có tin nhắn nào.</p>
        </Panel>
      )}
      <div className="space-y-4">
        {rows.map((c) => (
          <Panel key={c.id} className={`p-5 ${c.handled ? "opacity-60" : ""}`}>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <b>{c.name}</b>
              <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="text-leaf underline">
                {c.phone}
              </a>
              {c.email && (
                <a href={`mailto:${c.email}`} className="text-leaf underline">
                  {c.email}
                </a>
              )}
              <span className="text-sm text-muted">{dateTimeVi(c.createdAt)}</span>
              <span className="ml-auto flex items-center gap-2">
                {c.topic && <Badge tone="blue">{c.topic}</Badge>}
                {!c.emailed && <Badge tone="gray">Chưa gửi email</Badge>}
                <form action={toggleContact}>
                  <input type="hidden" name="id" value={c.id} />
                  <input type="hidden" name="handled" value={c.handled ? "0" : "1"} />
                  <button className="h-9 rounded-full bg-mist px-4 text-sm font-semibold text-leaf hover:bg-leaf hover:text-rice">
                    {c.handled ? "Đánh dấu chưa xử lý" : "Đánh dấu đã xử lý"}
                  </button>
                </form>
              </span>
            </div>
            <p className="mt-3 whitespace-pre-wrap">{c.message}</p>
          </Panel>
        ))}
      </div>
    </>
  );
}
