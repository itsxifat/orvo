"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { User, Package, LogOut } from "lucide-react";
import Image from "next/image";
import { shouldUnoptimizeImage } from "@/lib/utils";

const navItems = [
  { href: "/account", label: "Profile", icon: User },
  { href: "/account/orders", label: "Orders", icon: Package },
];

export default function AccountNav({ name, email, initials, image }) {
  const path = usePathname();

  return (
    <div className="card-quiet p-5 flex flex-col gap-5">
      <div className="flex items-center gap-4 pb-5 border-b border-haze-dark">
        <div className="w-11 h-11 rounded-full shrink-0 overflow-hidden bg-ink flex items-center justify-center text-paper text-sm font-semibold relative">
          {image ? (
            <Image src={image} alt={name || ""} fill className="object-cover" unoptimized={shouldUnoptimizeImage(image)} />
          ) : (
            initials
          )}
        </div>
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-ink truncate">{name}</p>
          <p className="text-[13px] text-smoke mt-0.5 truncate">{email}</p>
        </div>
      </div>

      <nav className="space-y-0.5">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = path === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex h-10 items-center gap-3 rounded-2xl px-3 text-[14px] transition-colors duration-fast ease-swift
                ${active
                  ? "bg-haze text-ink font-medium"
                  : "text-smoke hover:text-ink hover:bg-haze/60"
                }`}
            >
              <Icon size={16} strokeWidth={1.75} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="pt-3 border-t border-haze-dark">
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex h-10 w-full items-center gap-3 rounded-2xl px-3 text-[14px] text-smoke transition-colors duration-fast ease-swift hover:bg-haze/60 hover:text-signal"
        >
          <LogOut size={16} strokeWidth={1.75} />
          Sign out
        </button>
      </div>
    </div>
  );
}
