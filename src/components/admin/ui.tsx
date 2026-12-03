import Link from "next/link";

export const input =
  "mt-1.5 block w-full rounded-md border border-line bg-white px-3.5 py-2.5 outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/15";

export function AdminTitle({ title, action, children }: { title: string; action?: { href: string; label: string }; children?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="display text-4xl font-extrabold text-leaf">{title}</h1>
        {children}
      </div>
      {action && (
        <Link href={action.href} className="inline-flex h-11 items-center rounded-full bg-leaf px-5 font-semibold text-rice hover:bg-leaf-soft">
          {action.label}
        </Link>
      )}
    </div>
  );
}

export function Notice({ children }: { children: React.ReactNode }) {
  return (
    <p role="status" className="mb-6 rounded-md bg-leaf/10 px-4 py-3 font-medium text-leaf">
      {children}
    </p>
  );
}

export function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-lg bg-white ring-1 ring-line ${className}`}>{children}</div>;
}

export function Badge({ tone = "gray", children }: { tone?: "gray" | "green" | "yellow" | "red" | "blue"; children: React.ReactNode }) {
  const tones = {
    gray: "bg-mist text-ink/80",
    green: "bg-leaf/12 text-leaf",
    yellow: "bg-turmeric/25 text-turmeric-deep",
    red: "bg-chili/12 text-chili",
    blue: "bg-[#0068ff]/10 text-[#0050c8]",
  };
  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${tones[tone]}`}>{children}</span>;
}
