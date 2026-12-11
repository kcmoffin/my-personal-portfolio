import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <section className="flex min-h-[75vh] flex-col items-center justify-center px-4 py-8 text-center">
      <div className="relative mb-6">
        <div className="h-36 w-36 overflow-hidden rounded-full border-4 border-pink-200 shadow-md ring-4 ring-pink-100 sm:h-44 sm:w-44">
          <Image
            src="/khiana-carranza.jpg"
            alt="Khiana Carranza"
            width={1080}
            height={1440}
            priority
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-100 px-4 py-2 text-base font-medium text-pink-800 shadow-sm">
        <Sparkles aria-hidden="true" className="h-4 w-4 text-pink-600" />
        <span>2nd-Year Information Systems Student</span>
      </div>

      <h1 className="mb-4 max-w-3xl font-[family-name:var(--font-intro)] text-4xl tracking-tight text-slate-900 sm:text-6xl">
        你好，<span className="text-pink-600">Khiana</span>
      </h1>

      <p className="mb-8 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl">
        I&apos;m a student at Naga College Foundation Inc. who enjoys programming, exploring
        technology, and finding practical ways to solve problems through software.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/about"
          className="inline-flex items-center gap-2 rounded-full bg-pink-600 px-6 py-3 font-medium text-white shadow-sm transition-colors hover:bg-pink-700"
        >
          <span>Learn More About Me</span>
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
        <a
          href="https://github.com/kcmoffin"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-100 px-6 py-3 font-medium text-purple-900 transition-colors hover:bg-purple-200/60"
        >
          GitHub
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
