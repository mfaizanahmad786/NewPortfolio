import type { Metadata } from "next";
import { ArrowLink } from "@/components/ArrowLink";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-prose px-5 pb-28 pt-36 min-[810px]:px-10 min-[1280px]:pt-40">
      <p className="text-[13px] tracking-[-0.02em] text-accent-deep">404</p>
      <h1 className="mt-3 text-[56px] font-semibold leading-none tracking-[-0.03em] min-[810px]:text-[76px]">Page not found</h1>
      <p className="mt-6 max-w-[420px] text-[16px] leading-[1.5] tracking-[-0.02em] text-ink/90">
        The page you are looking for doesn&apos;t exist or has moved.
      </p>
      <div className="mt-10">
        <ArrowLink href="/work">Back to work</ArrowLink>
      </div>
    </main>
  );
}
