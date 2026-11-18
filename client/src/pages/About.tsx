import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { ArrowRight, Smartphone, Wrench, Headphones } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const services = [
  { icon: Smartphone, title: "Premium phones", text: "Explore phones selected for everyday use, work and staying connected." },
  { icon: Headphones, title: "Phone accessories", text: "Find useful accessories and add-ons for your devices." },
  { icon: Wrench, title: "Expert repairs", text: "Get help with device repairs and service from our Kigali team." },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>About Intarumikwa Phone Store | Kigali</title>
        <meta name="description" content="Intarumikwa Phone Store offers premium phones, accessories and expert repairs near Makuza Peace Plaza Parking in Kigali." />
        <link rel="canonical" href="https://intarumikwaphones.com/about" />
      </Helmet>
      <Navbar /><WhatsAppFloat />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <section className="overflow-hidden rounded-3xl bg-[#111111] px-6 py-12 text-white sm:px-10 sm:py-16">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-red-300">Intarumikwa Phone Store</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight sm:text-6xl">Your advanced phone gate.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">Premium phones and accessories, expert repairs and local service in Kigali.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/shop" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-red-600 px-5 text-sm font-bold text-white hover:bg-red-700">Shop phones <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/repair" className="inline-flex min-h-11 items-center rounded-xl border border-white/25 px-5 text-sm font-bold text-white hover:bg-white/10">Repair services</Link>
          </div>
        </section>
        <section className="mt-10 grid gap-4 sm:grid-cols-3" aria-label="What we offer">
          {services.map(({icon: Icon,title,text})=><article key={title} className="rounded-2xl border border-border bg-card p-6"><span className="inline-flex rounded-xl bg-primary/10 p-3 text-primary"><Icon className="h-5 w-5" /></span><h2 className="mt-4 text-lg font-bold">{title}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></article>)}
        </section>
        <section className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h2 className="text-xl font-bold">Come see us in Kigali</h2>
          <p className="mt-2 text-muted-foreground">Near Makuza Peace Plaza Parking. Call or WhatsApp <a className="font-semibold text-primary" href="tel:+250784196098">+250 784 196 098</a>.</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
