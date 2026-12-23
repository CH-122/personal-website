"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const categories = ["全部", "人像", "风景", "纪实", "旅行"];

const photos = [
  { id: "p1", title: "窗边", category: "人像", src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80", aspect: "portrait" },
  { id: "p2", title: "山海", category: "风景", src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80", aspect: "landscape" },
  { id: "p3", title: "雨夜", category: "纪实", src: "https://images.unsplash.com/photo-1515542706656-8e6ef17a1521?auto=format&fit=crop&w=800&q=80", aspect: "landscape" },
  { id: "p4", title: "小巷", category: "旅行", src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80", aspect: "portrait" },
  { id: "p5", title: "回眸", category: "人像", src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80", aspect: "portrait" },
  { id: "p6", title: "晨雾", category: "风景", src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80", aspect: "landscape" },
  { id: "p7", title: "市集", category: "纪实", src: "https://images.unsplash.com/photo-1551913902-c92207136625?auto=format&fit=crop&w=800&q=80", aspect: "landscape" },
  { id: "p8", title: "灯塔", category: "旅行", src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80", aspect: "landscape" },
  { id: "p9", title: "柔光", category: "人像", src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80", aspect: "portrait" },
];

export default function PortfolioPage() {
  const [active, setActive] = useState("全部");
  const filtered = active === "全部" ? photos : photos.filter((p) => p.category === active);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <header className="mb-12">
        <h1 className="font-serif text-4xl font-medium">作品</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          这里展示了一些近期拍摄的项目。
        </p>
      </header>

      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActive(category)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              active === category
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {filtered.map((photo) => (
          <div
            key={photo.id}
            tabIndex={0}
            className={cn(
              "group relative mb-6 overflow-hidden rounded-lg bg-muted focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
              photo.aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"
            )}
          >
            <Image
              src={photo.src}
              alt={photo.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/60 via-black/20 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100" role="none">
              <p className="text-xs uppercase tracking-wider text-white/80">{photo.category}</p>
              <h3 className="font-serif text-xl text-white">{photo.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
