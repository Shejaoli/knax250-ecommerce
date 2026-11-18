import { Helmet } from "react-helmet-async";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { SiInstagram, SiWhatsapp } from "react-icons/si";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const phone = "+250 784 196 098";
const whatsapp = "https://wa.me/250784196098";
const instagram = "https://www.instagram.com/intarumikwa4nes/";
const mapUrl = "https://maps.google.com/?q=Near+Makuza+Peace+Plaza+Parking,+Kigali,+Rwanda";

export default function Contact() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "ElectronicsStore",
    name: "Intarumikwa Phone Store",
    url: "https://intarumikwaphones.com",
    telephone: "+250784196098",
    address: { "@type": "PostalAddress", streetAddress: "Near Makuza Peace Plaza Parking", addressLocality: "Kigali", addressCountry: "RW" },
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Contact Intarumikwa Phone Store | Kigali</title>
        <meta name="description" content="Call, WhatsApp or visit Intarumikwa Phone Store near Makuza Peace Plaza Parking in Kigali." />
        <link rel="canonical" href="https://intarumikwaphones.com/contact" />
        <script type="application/ld+json">{JSON.stringify(organization)}</script>
      </Helmet>
      <Navbar />
      <WhatsAppFloat />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-primary">We’re here to help</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Visit or contact us</h1>
          <p className="mt-4 text-lg leading-7 text-muted-foreground">Ask about phones, accessories, repairs or directions to our Kigali store.</p>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          <a href="tel:+250784196098" className="rounded-2xl border border-border bg-card p-6 transition hover:border-primary/50 hover:shadow-lg">
            <Phone className="h-6 w-6 text-primary" /><h2 className="mt-4 font-bold">Call us</h2><p className="mt-2 text-muted-foreground">{phone}</p>
          </a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-border bg-card p-6 transition hover:border-primary/50 hover:shadow-lg">
            <SiWhatsapp className="h-6 w-6 text-primary" /><h2 className="mt-4 font-bold">WhatsApp</h2><p className="mt-2 text-muted-foreground">Chat with our store team</p>
          </a>
          <a href={instagram} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-border bg-card p-6 transition hover:border-primary/50 hover:shadow-lg">
            <SiInstagram className="h-6 w-6 text-primary" /><h2 className="mt-4 font-bold">Instagram</h2><p className="mt-2 inline-flex items-center gap-1 text-muted-foreground">@intarumikwa4nes <ArrowUpRight className="h-3.5 w-3.5" /></p>
          </a>
        </div>
        <section className="mt-8 grid overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-2">
          <div className="p-7 sm:p-9">
            <MapPin className="h-6 w-6 text-primary" />
            <h2 className="mt-4 text-xl font-bold">Find our store</h2>
            <p className="mt-2 leading-6 text-muted-foreground">Near Makuza Peace Plaza Parking<br />Kigali, Rwanda</p>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary/90">Open directions</a>
          </div>
          <iframe title="Map to Intarumikwa Phone Store near Makuza Peace Plaza in Kigali" src="https://www.google.com/maps?q=Makuza%20Peace%20Plaza%20Parking%20Kigali&output=embed" className="h-72 w-full border-0 md:h-full md:min-h-72" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </section>
      </main>
      <Footer />
    </div>
  );
}
