import { ArrowUpRight, MapPin, Phone, Wrench } from "lucide-react";
import { SiInstagram, SiWhatsapp } from "react-icons/si";
import { Link } from "wouter";

const phone = "+250 784 196 098";
const whatsapp = "https://wa.me/250784196098";
const instagram = "https://www.instagram.com/intarumikwa4nes/";
const maps = "https://maps.google.com/?q=Near+Makuza+Peace+Plaza+Parking,+Kigali,+Rwanda";
const linkClass = "text-sm text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 rounded-sm";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#111111] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(215,25,32,.22),transparent_45%)]" />
      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="grid gap-10 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" aria-label="Intarumikwa Phone Store home" className="inline-flex rounded-xl bg-white p-2">
              <img src="/images/intarumikwa-logo.png" alt="Intarumikwa Phone Store" width="114" height="91" className="h-16 w-auto object-contain" />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-6 text-white/75">Premium phones and accessories, expert repairs and friendly service in Kigali.</p>
            <a href={instagram} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white/85 hover:text-white">
              <SiInstagram className="h-4 w-4 text-red-400" /> @intarumikwa4nes <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <nav aria-label="Shop and support">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-red-300">Shop & support</h2>
            <ul className="space-y-3">
              <li><Link href="/shop" className={linkClass}>Shop all phones</Link></li>
              <li><Link href="/shop?category=Phones%20Accessories" className={linkClass}>Phone accessories</Link></li>
              <li><Link href="/repair" className={linkClass}>Expert repairs</Link></li>
              <li><Link href="/contact" className={linkClass}>Contact us</Link></li>
            </ul>
          </nav>
          <div>
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-red-300">Visit or call</h2>
            <a href={maps} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-sm text-white/80 hover:text-white">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              <span>Near Makuza Peace Plaza Parking<br />Kigali, Rwanda</span>
            </a>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center gap-3 text-sm text-white/80 hover:text-white">
              <SiWhatsapp className="h-4 w-4 text-red-400" /> WhatsApp {phone}
            </a>
            <a href="tel:+250784196098" className="mt-3 flex items-center gap-3 text-sm text-white/80 hover:text-white">
              <Phone className="h-4 w-4 text-red-400" /> Call {phone}
            </a>
            <Link href="/repair" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"><Wrench className="h-4 w-4" /> Book a repair</Link>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Intarumikwa Phone Store. All rights reserved.</p>
          <Link href="/terms" className={linkClass}>Terms & privacy</Link>
        </div>
      </div>
    </footer>
  );
}
