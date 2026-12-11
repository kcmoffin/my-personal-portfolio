import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function Home() {
  return (
    <section className="mx-auto grid min-h-[60vh] max-w-5xl items-center gap-10 py-10 md:grid-cols-[1fr_300px] md:gap-14">
      <div className="space-y-7">
        <div className="space-y-4">
          <p className="text-sm font-medium text-primary">2nd-Year Information Systems Student</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            你好，<span className="block">I&apos;m Khiana Carranza.</span>
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            I&apos;m a student who enjoys programming, exploring technology, and finding practical
            ways to solve problems through software.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/about" className={buttonVariants()}>
            More about me
          </Link>
          <a
            href="https://github.com/kcmoffin"
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: "outline" })}
          >
            GitHub <ArrowUpRight aria-hidden="true" className="ml-2 h-4 w-4" />
          </a>
        </div>
      </div>
      <div className="relative mx-auto aspect-[3/4] w-full max-w-[300px] overflow-hidden rounded-2xl border bg-muted shadow-lg">
        <Image
          src="/khiana-carranza.jpg"
          alt="Khiana Carranza"
          width={1080}
          height={1440}
          priority
          className="h-full w-full object-cover"
        />
      </div>
    </section>
  );
}
