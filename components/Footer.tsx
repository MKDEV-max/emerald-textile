import Link from "next/link";
import { Logo } from "./Logo";
import { CONTACTS } from "@/lib/site";
import s from "./Footer.module.css";

export function Footer() {
  const { email, phone, showroom } = CONTACTS;
  return (
    <footer className={s.footer}>
      <div className={`container ${s.inner}`}>
        <Link href="/"><Logo variant="lockup" tone="cream" height={54} /></Link>
        {email && <a href={`mailto:${email}`}>{email}</a>}
        {phone && <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>}
        {showroom && <span>{showroom}</span>}
        <small>© 2026 Emerald Textile</small>
      </div>
    </footer>
  );
}
