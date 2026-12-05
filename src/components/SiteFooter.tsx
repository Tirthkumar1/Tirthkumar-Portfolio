import type { Content } from "@/data/content";

export function SiteFooter({ footer, name }: { footer: Content["footer"]; name: string }) {
  return (
    <footer className="flex flex-col items-center gap-2 border-t border-white/10 pt-8 text-[10px] tracking-[0.22em] text-slate-500 sm:text-xs sm:tracking-[0.3em]">
      <span>
        {footer.copyright} {new Date().getFullYear()} {name}
      </span>
      <span>{footer.crafted}</span>
    </footer>
  );
}
