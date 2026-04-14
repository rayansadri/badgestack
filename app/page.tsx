import { BadgeForgeStudio } from "@/components/generator/BadgeForgeStudio";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-12 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <section className="rounded-[36px] border border-black/8 bg-white/52 px-5 py-8 shadow-card backdrop-blur sm:px-8 lg:px-10 lg:py-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div className="space-y-6">
            <div className="inline-flex rounded-full border border-black/8 bg-white/72 px-4 py-2 text-[11px] font-medium uppercase tracking-subtle text-ink-700">
              Badgeforge • phase 1
            </div>
            <div className="space-y-4">
              <h1 className="max-w-4xl font-display text-6xl leading-[0.92] text-ink-950 sm:text-7xl lg:text-[5.7rem]">
                Premium badges for founders, products, and launch pages.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-ink-700 sm:text-lg">
                Badgeforge turns startup claims into clean, embeddable product signals: single badges, grouped rows, and inline signatures that look native to modern websites.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#generator"
                className="rounded-full bg-ink-950 px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-ink-900"
              >
                Open generator
              </a>
              <div className="rounded-full border border-black/10 bg-white/70 px-6 py-3 text-sm text-ink-700">
                Single badge • badge row • inline signature
              </div>
            </div>
          </div>

          <div className="rounded-[32px] bg-[#f7f3eb] p-5 ring-1 ring-black/6">
            <div className="space-y-5 rounded-[26px] bg-white/78 p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium uppercase tracking-subtle text-ink-600">Product promise</p>
                <p className="text-xs text-ink-500">Minimal by default</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[22px] border border-black/8 bg-[#fbfaf8] p-4">
                  <p className="text-sm font-medium text-ink-950">Tasteful in production</p>
                  <p className="mt-2 text-sm leading-6 text-ink-700">
                    Every badge is designed to feel credible on a serious website, while still flexible enough for founder personality.
                  </p>
                </div>
                <div className="rounded-[22px] border border-black/8 bg-[#fbfaf8] p-4">
                  <p className="text-sm font-medium text-ink-950">Built for tiny sizes</p>
                  <p className="mt-2 text-sm leading-6 text-ink-700">
                    The badge system is optimized for footers, launch pages, about pages, and compact product surfaces first.
                  </p>
                </div>
              </div>
              <div className="rounded-[22px] border border-black/8 bg-[#111317] px-4 py-4 text-white">
                <p className="text-xs uppercase tracking-[0.22em] text-white/55">Starter claims</p>
                <p className="mt-3 text-sm leading-7 text-white/80">
                  Backed by customers • Built in Toronto • Bootstrapped • Solo founder • Public beta • Shipping weekly
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BadgeForgeStudio />
    </main>
  );
}
