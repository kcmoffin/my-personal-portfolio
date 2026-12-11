import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function Home() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col justify-center gap-8 py-10">
      <div className="space-y-5">
        <p className="flex items-center gap-2 text-sm font-medium text-primary">
          <Code2 aria-hidden="true" className="h-4 w-4" />
          2nd-Year Information Systems Student
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Hi, I&apos;m Khiana Carranza.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
          I’m a programmer with an interest in technology and software development. I enjoy
          working with technology, exploring ideas, and finding practical ways to solve
          problems through programming.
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
    </section>
  );
}
