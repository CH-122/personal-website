import Link from "next/link";
import { Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-muted-foreground md:flex-row md:px-6">
        <p>© {new Date().getFullYear()} Lumière Photography. All rights reserved.</p>
        <Link
          href="mailto:hello@lumiere.photo"
          className="inline-flex items-center gap-2 hover:text-foreground"
        >
          <Mail className="h-4 w-4" />
          hello@lumiere.photo
        </Link>
      </div>
    </footer>
  );
}
