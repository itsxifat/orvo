import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";

// Any address the shop does not have. It used to fall through to Next's bare
// "404 | This page could not be found." on a blank page, with no way back in.
export const metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="container-custom py-12 md:py-20">
        <div className="card flex flex-col items-start gap-6 p-8 sm:p-12 lg:p-16">
          <p className="text-[13px] font-medium tabular-nums text-smoke">404</p>
          <div>
            <h1 className="text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-ink">
              Page not found
            </h1>
            <p className="mt-3 max-w-[48ch] text-[16px] leading-relaxed text-smoke">
              This address doesn&apos;t lead to anything in the shop. The page may have moved, or the link may be mistyped.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-3">
            <Link href="/shop" className="btn-beam group/cta">
              Browse the shop
              <ArrowUpRight
                size={17}
                strokeWidth={2.2}
                className="transition-transform duration-base ease-swift group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
              />
            </Link>
            <Link href="/" className="btn-outline">
              Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
