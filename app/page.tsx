import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_BRAND } from "@/lib/site";

const featured = [
  { id: "hero-1", title: "晨光", category: "风景", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80" },
  { id: "hero-2", title: "凝视", category: "人像", src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80" },
  { id: "hero-3", title: "街角", category: "纪实", src: "https://images.unsplash.com/photo-1517732306149-e8f829eb588a?auto=format&fit=crop&w=800&q=80" },
];

export default function HomePage() {
  return (
    <>
      <section className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-24 md:px-6 md:py-32">
        <p className="text-sm uppercase tracking-widest text-muted-foreground">Photography Portfolio</p>
        <h1 className="max-w-3xl font-serif text-4xl font-medium leading-tight md:text-6xl">
          用镜头记录光与情绪之间的缝隙。
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          我是 {SITE_BRAND}，一名独立摄影师。专注于人像、旅行与日常记录，
          相信每一张照片都应该有自己的呼吸节奏。
        </p>
        <div className="flex flex-wrap gap-4 pt-4">
          <Button asChild>
            <Link href="/portfolio">
              浏览作品 <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/contact">取得联系</Link>
          </Button>
        </div>
      </section>

      <section className="border-y bg-muted/30 py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="mb-12 font-serif text-3xl font-medium">精选作品</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((photo) => (
              <Link
                key={photo.id}
                href="/portfolio"
                className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-muted"
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100" role="none">
                  <p className="text-xs uppercase tracking-wider text-white/80">{photo.category}</p>
                  <h3 className="font-serif text-2xl text-white">{photo.title}</h3>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button variant="outline" asChild>
              <Link href="/portfolio">查看全部作品</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="flex flex-col items-start justify-between gap-8 rounded-lg border bg-card p-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-2xl font-medium">需要拍摄？</h2>
            <p className="mt-2 text-muted-foreground">无论是个人肖像、活动记录还是旅行随拍，都欢迎聊聊。</p>
          </div>
          <Button asChild>
            <Link href="/contact">预约咨询</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
