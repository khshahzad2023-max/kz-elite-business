
import "./globals.css";
import "./cars-marketplace.css";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import ContactDock from "./ContactDock";
import ContactAnalytics from "./ContactAnalytics";
import SiteIntro from "./SiteIntro";

export const metadata = {
  metadataBase: new URL("https://www.kzelitebusiness.com"),
  title: "K&Z ELITE BUSINESS | Buy & Sell Cars in Muscat, Oman",
  description: "Explore cars for sale in Muscat, Oman with K&Z ELITE BUSINESS. Buy, sell, find a car and enquire about car finance assistance.",
  robots: { index: process.env.VERCEL_ENV !== "preview", follow: process.env.VERCEL_ENV !== "preview" },
};

const nav = [
  ["Buy Cars","/cars"],
  ["Sell Your Car","/sell-your-car"],
  ["Doorstep Car Care","/#doorstep-car-care"],
  ["Find a Car","/find-a-car"],
  ["Car Finance","/finance-assistance"],
];

export default function RootLayout({children}:{children:React.ReactNode}) {
  return (
    <html lang="en">
      <body>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-VGTEMG48H9" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag("js", new Date());
          gtag("config", "G-VGTEMG48H9");
        `}</Script>
        <Script id="mobile-menu-close" strategy="afterInteractive">{`
          document.addEventListener("click", function(event) {
            var menu = document.querySelector(".kz-mobile-menu[open]");
            if (!menu || !(event.target instanceof Element)) return;
            if (event.target.closest(".kz-mobile-menu-links a") || !menu.contains(event.target)) menu.removeAttribute("open");
          });
          document.addEventListener("keydown", function(event) {
            if (event.key !== "Escape") return;
            var menu = document.querySelector(".kz-mobile-menu[open]");
            if (menu) { menu.removeAttribute("open"); menu.querySelector("summary")?.focus(); }
          });
        `}</Script>
        <ContactAnalytics />
        <SiteIntro />
        <header className="header">
          <div className="container navbar">
            <Link href="/" className="brand">
              <Image src="/kz-master-logo.png" alt="K&Z ELITE BUSINESS" width={80} height={80} sizes="(max-width: 900px) 54px, 80px" loading="eager" />
              <div className="brand-text">
                <strong>K&Z ELITE BUSINESS</strong>
                <span>ONE NAME • MANY SOLUTIONS</span>
              </div>
            </Link>
            <nav className="navlinks">
              {nav.map(([label,href]) => <Link key={href} href={href}>{label}</Link>)}
              <Link href="/admin/cars" aria-label="Open owner dashboard" style={{whiteSpace:"nowrap",fontSize:12}}>🔒 Admin Login</Link>
              <Link className="nav-cta" href="/contact">CONTACT</Link>
            </nav>
            <details className="kz-mobile-menu"><summary aria-label="Open navigation menu">☰ Menu</summary><div className="kz-mobile-menu-links">{nav.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}<Link href="/contact">Contact</Link><Link href="/admin/cars" aria-label="Open owner dashboard" style={{whiteSpace:"nowrap",fontSize:12}}>🔒 Admin Login</Link></div></details>
          </div>
        </header>
        {children}
        <ContactDock />
        <section aria-label="Google customer reviews" style={{ padding: "28px 20px 48px", textAlign: "center", background: "#07182b", color: "#f4f5f8" }}>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <p style={{ color: "#d6aa52", fontSize: 12, letterSpacing: "0.18em", fontWeight: 700, marginBottom: 10 }}>CUSTOMER FEEDBACK</p>
            <h2 style={{ fontSize: "clamp(24px, 4vw, 36px)", marginBottom: 10 }}>Your Experience Matters</h2>
            <p style={{ lineHeight: 1.65, color: "#c8d3df", marginBottom: 22 }}>Bought or sold a car with K&amp;Z, or received help finding or financing one? Share your genuine experience on Google.</p>
            <a href="https://g.page/r/CX2yk5KX5Yu2EBM/review" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", border: "1px solid #d6aa52", borderRadius: 9, padding: "13px 24px", color: "#07182b", background: "#d6aa52", fontWeight: 700, textDecoration: "none" }}>★ Write a Google Review ↗</a>
          </div>
        </section>
        <footer className="footer">
          <div className="container">
            <div className="footer-grid">
              <div>
                <div className="brand">
                  <Image src="/kz-master-logo.png" alt="K&Z ELITE BUSINESS" width={58} height={58} sizes="(max-width: 720px) 48px, 58px" />
                  <div className="brand-text">
                    <strong>K&Z ELITE BUSINESS</strong>
                    <span>ONE NAME • MANY SOLUTIONS</span>
                  </div>
                </div>
                <p>K&amp;Z ELITE BUSINESS helps customers buy, sell and find cars, with car finance enquiry assistance through independent providers — all from Muscat, Sultanate of Oman.</p>
              </div>
              <div>
                <h3>Car Marketplace</h3>
                <p><Link href="/cars">Buy Cars</Link><br/>
                <Link href="/sell-your-car">Sell Your Car</Link><br/>
                <Link href="/sold-cars">Sold Cars</Link><br/>
                <Link href="/find-a-car">Find a Car</Link><br/>
                <Link href="/finance-assistance">Finance Assistance</Link><br/><Link href="/#doorstep-car-care">Doorstep Car Care</Link></p>
              </div>
              <div>
                <h3>Contact</h3>
                <p>Muscat, Sultanate of Oman<br/>
                <a href="tel:+96878967229">+968 78967229</a><br/>
                <a href="tel:+96899248431">+968 99248431</a><br/>
                <a href="mailto:info@kzelitebusiness.com">info@kzelitebusiness.com</a><br/>
                <a href="https://www.kzelitebusiness.com">kzelitebusiness.com</a></p>
              </div>
            </div>
            <div className="kz-footer-links-group">
              <h3>Follow &amp; Contact K&amp;Z</h3>
              <div className="kz-footer-social"><a href="https://www.instagram.com/kz_elite_business/" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a href="https://www.facebook.com/share/1H4otouqhj/" target="_blank" rel="noopener noreferrer">Facebook ↗</a><a href="https://www.tiktok.com/@kz_elite_business" target="_blank" rel="noopener noreferrer">TikTok ↗</a><a href="https://api.whatsapp.com/send?phone=96878967229" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a></div>
            </div>
            <div className="kz-footer-links-group kz-footer-marketplaces">
              <h3>Car Listing Platforms</h3>
              <div className="kz-footer-marketplace-links">
                <a href="https://sooq-cars.com/om/en/ready/cars" target="_blank" rel="noopener noreferrer">Sooq Cars ↗</a>
                <a href="https://www.dubizzle.com.om/en/" target="_blank" rel="noopener noreferrer">Dubizzle Oman (OLX) ↗</a>
                <a href="https://om.opensooq.com/en" target="_blank" rel="noopener noreferrer">OpenSooq ↗</a>
                <a href="https://oman.yallamotor.com/" target="_blank" rel="noopener noreferrer">YallaMotor ↗</a>
                <a href="https://www.omanicar.com/" target="_blank" rel="noopener noreferrer">OmaniCar ↗</a>
                <a href="https://om.digitalmall.app/" target="_blank" rel="noopener noreferrer">Digital Mall ↗</a>
              </div>
            </div>
            <div className="footer-bottom">
              <span>© 2026 K&Z ELITE BUSINESS. All rights reserved.</span>
              <span>KHURRAM & ZAINAB ELITE BUSINESS LLC</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
