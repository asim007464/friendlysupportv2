import Link from "next/link";
import Logo from "@/components/Logo";
import {
  ChatIcon,
  ShoppingIcon,
  HomeIcon,
  MoonIcon,
  ClockIcon,
  HeartIcon,
} from "@/components/ServiceIcons";

const services = [
  {
    title: "Companionship and social visits",
    desc: "A cuppa, a chat, a walk – whatever makes the day feel brighter.",
    icon: ChatIcon,
  },
  {
    title: "Shopping, errands and appointments",
    desc: "Help with the weekly shop, prescriptions and getting to appointments.",
    icon: ShoppingIcon,
  },
  {
    title: "Light domestic support",
    desc: "Tidying, laundry, washing up and simple meal preparation at home.",
    icon: HomeIcon,
  },
  {
    title: "Live-in home support",
    desc: "Short or long-term – someone in the house day and night for peace of mind.",
    icon: MoonIcon,
  },
  {
    title: "Visits from 2 hours upwards",
    desc: "Unhurried visits with time to get things done and have a proper chat.",
    icon: ClockIcon,
  },
  {
    title: "NHS experience at the heart",
    desc: "Founded by someone with many years working with adults and older people.",
    icon: HeartIcon,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F5F7F7]">
      {/* Header – refined, sticky */}
      <header className="sticky top-0 z-50 border-b border-[#1F7A7A]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Logo size="sm" />
          <nav className="flex gap-8 text-sm font-medium text-[#2c3e50]">
            <Link href="/" className="transition-colors hover:text-[#1F7A7A]">Home</Link>
            <Link href="/services" className="transition-colors hover:text-[#1F7A7A]">Services</Link>
            <Link href="/contact" className="transition-colors hover:text-[#1F7A7A]">Contact</Link>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero – gradient overlay, refined typography */}
        <section className="relative min-h-[60vh] overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1400&q=80')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#1F7A7A]/80 via-[#1a5f5f]/75 to-[#1F7A7A]/85" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.04%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
          <div className="relative mx-auto flex min-h-[60vh] max-w-6xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-12 bg-[#7FBF7F]" />
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-[#7FBF7F]">
                Barnet & Enfield
              </p>
            </div>
            <h1 className="font-heading mb-4 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Friendly Support Limited
            </h1>
            <p className="mb-3 text-xl font-medium text-[#6BAED6] sm:text-2xl">
              Home Help in Barnet & Enfield
            </p>
            <p className="max-w-2xl text-lg leading-relaxed text-white/95">
              Friendly faces, practical help and time to talk – so you or your loved one can stay happily at home.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-base font-semibold text-[#1F7A7A] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                Get in touch
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center rounded-lg border-2 border-white/80 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Our services
              </Link>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#F5F7F7] to-transparent" />
        </section>

        {/* Intro – refined with decorative elements */}
        <section className="relative bg-white py-20">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <div className="mb-8 flex justify-center">
              <div className="flex items-center gap-4">
                <span className="h-px w-16 bg-[#1F7A7A]/30" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#7FBF7F]" />
                <span className="h-px w-16 bg-[#1F7A7A]/30" />
              </div>
            </div>
            <p className="text-base leading-relaxed text-[#4a5568]">
              At Friendly Support Limited, we give adults in Barnet and Enfield the kind of everyday support most families wish they had more time for. We&apos;re here for companionship, errands, light help around the house – and, when needed, live‑in home support – so life feels easier and a lot less lonely.
            </p>
            <div className="mt-12 flex flex-wrap justify-center gap-8">
              {["From 2 hours per visit", "NHS experience", "Local to Barnet & Enfield"].map((item, i) => (
                <span key={i} className="flex items-center gap-2.5 rounded-full bg-[#F5F7F7] px-5 py-2.5 text-sm font-medium text-[#1F7A7A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7FBF7F]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Services – refined cards with depth */}
        <section className="pattern-dots py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-20 text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#1F7A7A]">
                How we can help
              </p>
              <h2 className="font-heading mb-5 text-3xl font-bold text-[#1a3d3d] sm:text-4xl lg:text-5xl">
                Support That Makes a Difference
              </h2>
              <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#7FBF7F]" />
              <p className="mx-auto max-w-xl text-lg leading-relaxed text-[#5a6575]">
                Practical help and warm companionship – so life at home feels easier and less lonely.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((point, i) => {
                const Icon = point.icon;
                return (
                  <div
                    key={i}
                    className="group relative overflow-hidden rounded-2xl border border-[#1F7A7A]/10 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#1F7A7A] to-[#6BAED6] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#1F7A7A]/20 to-[#1F7A7A]/5 transition-all duration-300 group-hover:from-[#7FBF7F]/30 group-hover:to-[#7FBF7F]/10">
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="mb-3 font-heading text-lg font-bold text-[#1a3d3d]">
                      {point.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#5a6575]">
                      {point.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA – gradient, refined */}
        <section className="relative overflow-hidden py-24">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1F7A7A] via-[#1a5f5f] to-[#1F7A7A]" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.05%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-60" />
          <div className="relative mx-auto max-w-3xl px-4 text-center">
            <h2 className="font-heading mb-5 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Not sure where to start?
            </h2>
            <p className="mb-10 text-lg leading-relaxed text-white/90">
              Use our simple form to ask a question, talk about support at home, or book a first visit.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-lg bg-white px-10 py-4 text-base font-semibold text-[#1F7A7A] shadow-xl transition-all hover:-translate-y-0.5 hover:shadow-2xl"
            >
              Get in touch
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </section>

        {/* Footer – refined with more structure */}
        <footer className="border-t border-[#1F7A7A]/10 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
              <div>
                <Logo size="md" />
                <p className="mt-3 text-sm text-[#5a6575]">
                  Home care support in Barnet & Enfield
                </p>
              </div>
              <nav className="flex gap-10 text-sm font-medium text-[#5a6575]">
                <Link href="/" className="transition-colors hover:text-[#1F7A7A]">Home</Link>
                <Link href="/services" className="transition-colors hover:text-[#1F7A7A]">Services</Link>
                <Link href="/contact" className="transition-colors hover:text-[#1F7A7A]">Contact</Link>
              </nav>
            </div>
            <div className="mt-12 flex justify-center">
              <span className="h-px w-24 bg-[#1F7A7A]/20" />
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
