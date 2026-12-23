import Link from "next/link";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_EMAIL } from "@/lib/site";

export const metadata = {
  title: "联系",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center md:px-6">
      <h1 className="font-serif text-4xl font-medium">联系</h1>
      <p className="mt-4 text-muted-foreground">
        如果你有兴趣合作、预约拍摄，或者只是想聊聊摄影，欢迎发邮件。
      </p>

      <div className="mt-10">
        <Button size="lg" asChild>
          <Link href={`mailto:${SITE_EMAIL}`} className="inline-flex items-center gap-2">
            <Mail className="h-5 w-5" />
            {SITE_EMAIL}
          </Link>
        </Button>
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        通常会在 1–2 个工作日内回复。
      </p>
    </div>
  );
}
