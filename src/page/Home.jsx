import { useState, useEffect, useRef } from "react";
import {
  Menu, X, ArrowRight, Star, Phone, Mail, MapPin,
  Sofa, Paintbrush, Home, Truck, Layers,
  ShieldCheck, Award, Users, Grid, Hammer,
  ChevronLeft, ChevronRight, CheckCircle2
} from "lucide-react";
import { FaWhatsapp, FaInstagram, FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa";

const C = { navy: "#0d62ac", sky: "#06a5d9", lime: "#a6c64c", dark: "#0a0f1a", darkNav: "#0d1525" };

const navLinks = ["Home", "About", "Collections", "Services", "Gallery", "Contact"];

const collections = [
  {
    title: "WPC Wall Panels",
    img: "/wpc2.jpg",
    sub: "Modern Wooden Finish",
  },
  {
    title: "PVC Marble Sheets",
    img: "/pvc2.jpeg",
    sub: "Luxury Surface Solutions",
  },
  {
    title: "Charcoal Louvers",
    img: "/char1.jpeg",
    sub: "Contemporary Textures",
  },
  {
    title: "Ceiling Panels",
    img: "/ceiling1.jpeg",
    sub: "Elegant Overhead Designs",
  },
  {
    title: "Exterior Cladding",
    img: "/ex2.jpeg",
    sub: "Weather Resistant Facades",
  },
  {
    title: "Fluted Panels",
    img: "/fluted.jpeg",
    sub: "Minimal Modern Interiors",
  },
];

const services = [
  { icon: <Sofa size={28} />, title: "Interior Consultation", desc: "Expert designers craft spaces that reflect your personality and lifestyle with unmatched precision." },
  { icon: <Paintbrush size={28} />, title: "Custom Furniture", desc: "Bespoke pieces handcrafted to your exact dimensions, materials, and aesthetic vision." },
  { icon: <Home size={28} />, title: "Home Styling", desc: "Full-room styling packages transforming your space from raw concept to breathtaking completion." },
  { icon: <Truck size={28} />, title: "White-Glove Delivery", desc: "Professional installation ensuring every décor piece arrives and sits in absolute perfection." },
  { icon: <Layers size={28} />, title: "Rama Home Decor Panel Solutions", desc: "Authorised distributor of WPC & PVC decorative panels — wall, ceiling & façade solutions." },
  { icon: <ShieldCheck size={28} />, title: "5-Year Warranty", desc: "Every product backed by our comprehensive 5-year warranty for complete peace of mind." },
];

const testimonials = [
  { name: "Priya Sharma", loc: "Delhi NCR", rating: 5, text: "Rama Home Decor transformed our living room completely. The WPC panels are outstanding — the quality is unmatched and the team's attention to detail is exceptional.", avatar: "https://i.pinimg.com/736x/32/a7/99/32a7993dcecb6362112b938b84519a30.jpg" },
  { name: "Arjun Mehta", loc: "Noida", rating: 5, text: "I was amazed by how they understood our brief and delivered beyond expectations. The custom bedroom set is truly luxurious. Their wall panel work is outstanding!", avatar: "https://i.pinimg.com/736x/43/e5/27/43e52730a7d07d543f2f61095f7c9834.jpg" },
  { name: "Sunita Agarwal", loc: "Ghaziabad", rating: 5, text: "Professional service from start to finish. The interior consultation was thorough and the final result exceeded our imagination. Worth every rupee!", avatar: "https://i.pinimg.com/736x/e4/be/c6/e4bec674d12054d6b6e8c27515cb1c6a.jpg" },
  { name: "Rohit Verma", loc: "Greater Noida", rating: 5, text: "The ceiling panels they installed have completely changed the look of our office. Exceptional quality and the team was professional throughout.", avatar: "https://i.pinimg.com/1200x/57/0b/59/570b5908e9101248428587a73fd22fa4.jpg" },
];

const stats = [
  { value: "9+", label: "Years Experience", icon: <Award size={22} /> },
  { value: "5000+", label: "Happy Clients", icon: <Users size={22} /> },
  { value: "200+", label: "Design Projects", icon: <Grid size={22} /> },
  { value: "50+", label: "Expert Designers", icon: <Hammer size={22} /> },
];

const galleryImgs = [
  "/about1.jpeg", "/ceiling2.jpeg", "/char2.jpeg", "/ex2.jpeg",
  "/fluted2.jpeg", "/pvc2.jpeg", "/img.jpg", "/wpc1.jpg",
];

const aboutFeatures = [
  { icon: <CheckCircle2 size={18} />, title: "Authorised Distributor", desc: "Official distributor serving NCR since 2016" },
  { icon: <CheckCircle2 size={18} />, title: "WPC & PVC Panels", desc: "Premium wood-look panels with superior durability" },
  { icon: <CheckCircle2 size={18} />, title: "Façade Solutions", desc: "Exterior cladding for residential & commercial spaces" },
  { icon: <CheckCircle2 size={18} />, title: "5-Year Warranty", desc: "Comprehensive warranty on all installed products" },
  { icon: <CheckCircle2 size={18} />, title: "Wholesale Rates", desc: "Best prices for bulk orders and builders" },
  { icon: <CheckCircle2 size={18} />, title: "Expert Installation", desc: "Professional team with 9+ years of experience" },
];

export default function RamaHomeDecor() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [heroVis, setHeroVis] = useState(false);
  const [tIdx, setTIdx] = useState(0);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    setTimeout(() => setHeroVis(true), 120);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setTIdx(p => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div style={{ fontFamily: "'DM Sans',sans-serif" }} className="bg-white text-gray-900 overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=DM+Sans:wght@300;400;500;600&display=swap');
        *,*::before,*::after{box-sizing:border-box}
        body{margin:0;padding:0}
        .fd{font-family:'Playfair Display',serif}
        .fu{opacity:0;transform:translateY(34px);transition:opacity .9s cubic-bezier(.16,1,.3,1),transform .9s cubic-bezier(.16,1,.3,1)}
        .fu.show{opacity:1;transform:translateY(0)}
        .d1{transition-delay:.15s}.d2{transition-delay:.3s}.d3{transition-delay:.45s}.d4{transition-delay:.6s}
        .btnp{background:linear-gradient(135deg,#0d62ac,#06a5d9);transition:all .3s}
        .btnp:hover{transform:translateY(-2px);box-shadow:0 14px 32px rgba(6,165,217,.32)}
        .btno{border:1.5px solid #0d62ac;color:#0d62ac;transition:all .3s}
        .btno:hover{background:#0d62ac;color:#fff;transform:translateY(-2px)}
        .card-lift{transition:transform .4s cubic-bezier(.16,1,.3,1),box-shadow .4s}
        .card-lift:hover{transform:translateY(-8px);box-shadow:0 24px 48px rgba(13,98,172,.11)}
        .iz{overflow:hidden}.iz img{transition:transform .7s cubic-bezier(.16,1,.3,1)}
        .iz:hover img{transform:scale(1.06)}

        /* ── LIGHT NAVBAR ── */
        .light-nav{
          background:#ffffff;
          box-shadow: 0 1px 0 rgba(0,0,0,.08), 0 4px 20px rgba(0,0,0,.06);
        }
        .navlk{position:relative}
        .navlk::after{content:'';position:absolute;bottom:-4px;left:0;width:0;height:2px;background:#a6c64c;transition:width .3s;border-radius:9px}
        .navlk:hover::after,.navlk.active::after{width:100%}
        .navlk:hover{color:#0d62ac!important}
        .limebar{height:3px;background:linear-gradient(90deg,#a6c64c,#06a5d9);border-radius:9px}
        .badge{background:linear-gradient(135deg,rgba(13,98,172,.07),rgba(6,165,217,.06));border:1px solid rgba(13,98,172,.18)}
        .gtext{background:linear-gradient(135deg,#0d62ac,#06a5d9);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
        .glass{background:rgba(255,255,255,.08);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.18)}
        .cc{position:relative;overflow:hidden;border-radius:1.1rem;cursor:pointer}
        .cc img{transition:transform .65s cubic-bezier(.16,1,.3,1);width:100%;height:100%;object-fit:cover}
        .cc:hover img{transform:scale(1.1)}
        .cov{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.78) 0%,rgba(0,0,0,.15) 60%,transparent 100%)}
        .ctag{position:absolute;top:14px;left:14px}
        .cinfo{position:absolute;bottom:0;left:0;right:0;padding:1.2rem}
        .svring{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,rgba(13,98,172,.08),rgba(6,165,217,.06));border:1.5px solid rgba(13,98,172,.12);transition:all .35s;color:#0d62ac}
        .svc:hover .svring{background:linear-gradient(135deg,#0d62ac,#06a5d9);border-color:transparent;color:white}
        .gi{overflow:hidden}.gi img{transition:transform .55s;width:100%;height:100%;object-fit:cover}
        .gi:hover img{transform:scale(1.08)}
        .floatani{animation:fl 4s ease-in-out infinite}
        @keyframes fl{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#f1f5f9}
        ::-webkit-scrollbar-thumb{background:linear-gradient(#0d62ac,#06a5d9);border-radius:9px}
        @keyframes scrollcue{0%{top:0}100%{top:100%}}

        /* ── Responsive ── */
        .lg-flex{display:none!important}
        .mobile-menu-btn{display:flex!important}
        @media(min-width:1024px){
          .lg-flex{display:flex!important}
          .mobile-menu-btn{display:none!important}
        }
        .md-grid-4{grid-template-columns:repeat(2,1fr)}
        @media(min-width:768px){.md-grid-4{grid-template-columns:repeat(4,1fr)!important}}
        .about-grid{grid-template-columns:1fr}
        @media(min-width:1024px){.about-grid{grid-template-columns:1fr 1fr!important}}
        .coll-grid{grid-template-columns:1fr}
        @media(min-width:640px){.coll-grid{grid-template-columns:repeat(2,1fr)!important}}
        @media(min-width:768px){
          .coll-grid{grid-template-columns:repeat(3,1fr)!important}
          .coll-big{grid-column:span 2;grid-row:span 2;height:520px!important}
          .coll-sm{height:246px!important}
        }
        .svc-grid{grid-template-columns:1fr}
        @media(min-width:640px){.svc-grid{grid-template-columns:repeat(2,1fr)!important}}
        @media(min-width:1024px){.svc-grid{grid-template-columns:repeat(3,1fr)!important}}
        .gal-grid{display:grid;grid-template-columns:repeat(2,1fr);grid-auto-rows:180px;gap:10px}
        @media(min-width:768px){
          .gal-grid{grid-template-columns:repeat(4,1fr);grid-auto-rows:220px;gap:12px}
          .gi-big-0{grid-column:span 2;grid-row:span 2}
          .gi-big-6{grid-column:span 2}
        }
        .gi{overflow:hidden;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.08)}
        .testi-section{padding:60px 16px}
        @media(min-width:768px){.testi-section{padding:80px 20px!important}}
        .testi-grid{grid-template-columns:1fr!important;gap:24px}
        @media(min-width:1024px){.testi-grid{grid-template-columns:220px 1fr!important;gap:32px!important}}
        .testi-sidebar{
          display:flex!important;flex-direction:row!important;gap:8px!important;
          overflow-x:auto!important;overflow-y:hidden!important;padding-bottom:8px!important;
          -webkit-overflow-scrolling:touch;scrollbar-width:none;
        }
        .testi-sidebar::-webkit-scrollbar{display:none}
        @media(min-width:1024px){
          .testi-sidebar{flex-direction:column!important;overflow-x:hidden!important;overflow-y:visible!important;padding-bottom:0!important;}
        }
        .testi-btn{flex-shrink:0;min-width:140px;max-width:160px;}
        @media(min-width:1024px){.testi-btn{min-width:unset!important;max-width:unset!important;width:100%!important}}
        .testi-card{padding:24px!important}
        @media(min-width:640px){.testi-card{padding:36px!important}}
        @media(min-width:1024px){.testi-card{padding:48px!important}}
        .contact-section{padding:60px 16px!important}
        @media(min-width:640px){.contact-section{padding:80px 24px!important}}
        @media(min-width:1024px){.contact-section{padding:80px 20px!important}}
        .contact-grid{grid-template-columns:1fr!important;gap:40px}
        @media(min-width:1024px){.contact-grid{grid-template-columns:1fr 1fr!important;gap:56px!important}}
        .contact-card{padding:24px!important;border-radius:20px!important;}
        @media(min-width:640px){.contact-card{padding:36px!important}}
        @media(min-width:1024px){.contact-card{padding:44px!important}}
        .person-card{padding:12px!important;border-radius:14px!important;}
        .person-name{font-size:12px!important;white-space:normal!important;}
        @media(min-width:480px){.person-name{font-size:13px!important;white-space:nowrap!important}}

        /* ── LIGHT FOOTER ── */
        .footer-grid{grid-template-columns:1fr}
        @media(min-width:768px){.footer-grid{grid-template-columns:2fr 1fr 1fr!important}}

        .heroh1{font-size:clamp(2.4rem,8vw,5.5rem)!important;line-height:1.05!important}
        .hero-btns{flex-direction:column;align-items:stretch}
        @media(min-width:480px){.hero-btns{flex-direction:row!important;align-items:center!important}}
        .cta-btns{flex-direction:column;align-items:center}
        @media(min-width:480px){.cta-btns{flex-direction:row!important}}
        .about-img-wrap{display:none}
        @media(min-width:640px){.about-img-wrap{display:block!important}}
        .about-floater{display:none}
        @media(min-width:640px){.about-floater{display:block!important}}

        /* Mobile menu light */
        .mobile-dropdown{background:#ffffff;}
        .logo-wrap{width:200px!important;height:46px!important}
        @media(min-width:640px){.logo-wrap{width:240px!important;height:52px!important}}
        @media(min-width:1024px){.logo-wrap{width:280px!important;height:60px!important}}

        /* About section enhancements */
        .about-feat-item{
          display:flex;align-items:flex-start;gap:12px;padding:14px 16px;
          border-radius:12px;background:#f8faff;border:1px solid rgba(13,98,172,.08);
          transition:all .3s;
        }
        .about-feat-item:hover{background:#eef4ff;border-color:rgba(13,98,172,.18);transform:translateX(4px)}
        .about-pill{
          display:inline-flex;align-items:center;gap:6px;
          background:linear-gradient(135deg,rgba(166,198,76,.12),rgba(6,165,217,.08));
          border:1px solid rgba(166,198,76,.3);
          color:#0d62ac;padding:5px 14px;border-radius:999px;
          font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;
          margin-bottom:18px;
        }
        .about-visual-card{
          position:relative;border-radius:20px;overflow:hidden;
          box-shadow:0 20px 60px rgba(13,98,172,.14);
        }
        .about-stats-bar{
          position:absolute;bottom:0;left:0;right:0;
          background:rgba(255,255,255,.96);backdrop-filter:blur(10px);
          display:flex;padding:16px 20px;gap:20px;border-top:1px solid rgba(13,98,172,.08);
        }
        .nav-pill{
          display:inline-flex;align-items:center;gap:6px;
          background:#f0f7ff;border:1px solid rgba(13,98,172,.15);
          color:#0d62ac;padding:4px 12px;border-radius:999px;
          font-size:11px;font-weight:600;letter-spacing:.15em;
        }
        .footer-link{
          color:#555;font-size:14px;font-weight:400;
          transition:color .25s;text-decoration:none;display:flex;align-items:center;gap:8px;
        }
        .footer-link:hover{color:#0d62ac}
      `}</style>

      {/* ── NAVBAR — LIGHT ── */}
      <nav className="light-nav" style={{
        position: "fixed", top: 0, width: "100%", zIndex: 50,
        transition: "all .4s",
        padding: scrolled ? "4px 0" : "8px 0",
        borderBottom: "1px solid rgba(13,98,172,.1)",
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

          {/* Logo */}
          <button onClick={() => scrollTo("home")} style={{ display: "flex", alignItems: "center", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
            <div className="logo-wrap" style={{ overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "flex-start" }}>
              <img
                src="/logo3.png"
                alt="Rama Home Decor Logo"
                onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
              <div style={{ display: "none", flexDirection: "column", alignItems: "flex-start" }}>
                <span style={{ color: C.navy, fontWeight: 800, fontSize: "clamp(14px,2.5vw,20px)", fontFamily: "'Playfair Display',serif", letterSpacing: "0.05em" }}>
                  Rama Home Decor<sup style={{ fontSize: "0.55em", color: C.lime }}>®</sup>
                </span>
                <span style={{ color: C.sky, fontWeight: 600, fontSize: "clamp(8px,1.2vw,11px)", letterSpacing: "0.15em", textTransform: "uppercase" }}>INTERIOR & EXTERIOR SOLUTIONS</span>
              </div>
            </div>
          </button>

          {/* Desktop nav links */}
          <ul className="lg-flex" style={{ listStyle: "none", gap: 28, margin: 0, padding: 0 }}>
            {navLinks.map(l => (
              <li key={l}>
                <button onClick={() => scrollTo(l.toLowerCase())} className="navlk"
                  style={{ background: "none", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 500, letterSpacing: "0.03em", color: "#334155", transition: "color .3s", padding: "4px 0" }}>
                  {l}
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop right */}
          <div className="lg-flex" style={{ alignItems: "center", gap: 16 }}>
            <a href="tel:+919667091675" style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 500, color: C.navy, textDecoration: "none", padding: "6px 12px", background: "#f0f7ff", borderRadius: 999, border: "1px solid rgba(13,98,172,.15)" }}>
              <Phone size={13} /> +91 96670 91675
            </a>
            <button className="btnp" onClick={() => scrollTo("contact")}
              style={{ color: "white", fontSize: 13, padding: "10px 22px", borderRadius: 999, fontWeight: 500, border: "none", cursor: "pointer" }}>
              Get Quote
            </button>
          </div>

          {/* Mobile menu button */}
          <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", cursor: "pointer", color: C.navy }}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile dropdown — light */}
        <div style={{ overflow: "hidden", transition: "max-height .4s", maxHeight: menuOpen ? "520px" : "0", background: "#ffffff", boxShadow: menuOpen ? "0 8px 32px rgba(0,0,0,.1)" : "none", borderTop: menuOpen ? "1px solid rgba(13,98,172,.08)" : "none" }}>
          <div style={{ padding: "12px 20px 20px", display: "flex", flexDirection: "column", gap: 4 }}>
            {navLinks.map(l => (
              <button key={l} onClick={() => scrollTo(l.toLowerCase())}
                style={{ background: "none", border: "none", borderBottom: "1px solid #f1f5f9", padding: "13px 0", textAlign: "left", cursor: "pointer", fontWeight: 500, color: "#334155", fontSize: 15 }}>
                {l}
              </button>
            ))}
            <a href="tel:+919667091675" style={{ display: "flex", alignItems: "center", gap: 8, color: C.navy, fontWeight: 500, fontSize: 14, marginTop: 10, textDecoration: "none" }}>
              <Phone size={14} /> +91 96670 91675
            </a>
            <button className="btnp" onClick={() => scrollTo("contact")}
              style={{ color: "white", padding: "13px 24px", borderRadius: 999, fontWeight: 500, border: "none", cursor: "pointer", marginTop: 8 }}>
              Get Free Quote
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="home" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1800&q=90" alt="hero"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,rgba(0,0,0,.82) 0%,rgba(13,21,37,.65) 50%,rgba(13,98,172,.28) 100%)" }} />
        <div style={{ position: "absolute", top: "30%", right: 60, width: 280, height: 280, borderRadius: "50%", background: C.sky, filter: "blur(80px)", opacity: .18 }} />
        <div style={{ position: "absolute", bottom: "25%", left: 40, width: 200, height: 200, borderRadius: "50%", background: C.lime, filter: "blur(70px)", opacity: .14 }} />

        <div style={{ position: "relative", zIndex: 10, textAlign: "center", color: "white", padding: "100px 20px 40px", maxWidth: 980, margin: "0 auto", width: "100%" }}>
          <div className={`fu d1 ${heroVis ? "show" : ""} glass`} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 18px", borderRadius: 999, fontSize: 11, fontWeight: 600, letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: 24, color: "rgba(255,255,255,.88)" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.lime, display: "inline-block" }} />
            Authorised Distributor · Since 2016
          </div>

          <h1 className={`fu d2 ${heroVis ? "show" : ""} fd heroh1`} style={{ fontWeight: 300, lineHeight: 1.05, marginBottom: 24, margin: "0 0 24px" }}>
            Premium Interior &amp; Exterior
            <span className="fd" style={{ display: "block", fontStyle: "italic", fontWeight: 600, color: C.lime, marginTop: 4 }}>Surface Solutions.</span>
          </h1>

          <p className={`fu d3 ${heroVis ? "show" : ""}`} style={{ fontSize: "clamp(0.95rem,2.5vw,1.15rem)", color: "rgba(255,255,255,.72)", fontWeight: 300, maxWidth: 680, margin: "0 auto 40px", lineHeight: 1.75 }}>
            Rama Home Decor — WPC &amp; PVC decorative panels, wall cladding, ceiling systems &amp; façade solutions blending aesthetics with superior durability.
          </p>

          <div className={`fu d4 ${heroVis ? "show" : ""} hero-btns`} style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center", alignItems: "center" }}>
            <button className="btnp" onClick={() => scrollTo("collections")}
              style={{ color: "white", padding: "15px 28px", borderRadius: 999, fontWeight: 600, fontSize: 14, letterSpacing: "0.04em", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, width: "100%", maxWidth: 260, justifyContent: "center" }}>
              Explore Collections <ArrowRight size={16} />
            </button>
            <button className="glass" onClick={() => scrollTo("contact")}
              style={{ padding: "15px 28px", borderRadius: 999, color: "white", fontWeight: 500, fontSize: 14, letterSpacing: "0.04em", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, transition: "all .3s", width: "100%", maxWidth: 260, justifyContent: "center" }}>
              <Phone size={14} /> Book Consultation
            </button>
          </div>
        </div>

        <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: "rgba(255,255,255,.45)", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase" }}>
          <span>Scroll</span>
          <div style={{ width: 1, height: 40, background: "rgba(255,255,255,.2)", position: "relative", overflow: "hidden" }}>
            <div style={{ width: "100%", height: "50%", background: "rgba(255,255,255,.75)", position: "absolute", top: 0, animation: "scrollcue 1.5s ease-in-out infinite" }} />
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ padding: "52px 0", background: "linear-gradient(135deg,#0d62ac,#06a5d9)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 20px", display: "grid", gap: 32 }} className="md-grid-4">
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: "center", color: "white" }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 8, opacity: .75 }}>{s.icon}</div>
              <div className="fd" style={{ fontSize: "clamp(2rem,5vw,2.8rem)", fontWeight: 700, lineHeight: 1.1, marginBottom: 4 }}>{s.value}</div>
              <div style={{ color: "rgba(255,255,255,.65)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 400 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT — ENHANCED ── */}
      <section id="about" style={{ padding: "90px 20px", background: "white", overflow: "hidden" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gap: 64, alignItems: "center" }} className="about-grid">

          {/* Left: Visual */}
          <div style={{ position: "relative" }} className="about-img-wrap">
            <div className="about-visual-card">
              <img src="about.jpg" alt="About Rama Home Decor"
                style={{ width: "100%", height: 650, objectFit: "cover", display: "block" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 50%, rgba(13,21,37,.6) 100%)" }} />
              <div className="about-stats-bar">
                {[{ val: "9+", lbl: "Years" }, { val: "5000+", lbl: "Clients" }, { val: "200+", lbl: "Projects" }].map((s, i) => (
                  <div key={i} style={{ textAlign: "center", flex: 1, borderRight: i < 2 ? "1px solid rgba(13,98,172,.12)" : "none" }}>
                    <div className="fd gtext" style={{ fontSize: "1.6rem", fontWeight: 700, lineHeight: 1 }}>{s.val}</div>
                    <div style={{ fontSize: 11, color: "#888", letterSpacing: "0.15em", textTransform: "uppercase", marginTop: 4 }}>{s.lbl}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div className="floatani about-floater" style={{
              position: "absolute", top: 24, right: -20,
              background: "white", borderRadius: 16,
              boxShadow: "0 12px 40px rgba(13,98,172,.18)",
              padding: "14px 18px", textAlign: "center",
              border: "1px solid rgba(13,98,172,.1)", minWidth: 130
            }}>
              <div style={{ fontSize: 10, color: "#aaa", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 4 }}>Authorised</div>
              <div className="fd gtext" style={{ fontSize: "1.2rem", fontWeight: 700 }}>Distributor</div>
              <div style={{ fontSize: 10, color: "#aaa", letterSpacing: "0.12em", marginTop: 2 }}>Since 2016</div>
            </div>

            {/* Corner image */}
            <div className="iz about-floater" style={{ position: "absolute", bottom: 80, left: -20, width: 90, height: 90, borderRadius: 14, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,.18)", border: "3px solid white" }}>
              <img src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=200&q=80" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <div className="about-pill">✦ About Rama Home Decor</div>

            <h2
              className="fd"
              style={{
                fontSize: "clamp(2rem,5vw,3.4rem)",
                fontWeight: 300,
                lineHeight: 1.18,
                marginBottom: 8,
              }}
            >
              Modern Surface
              <span
                className="fd"
                style={{
                  display: "block",
                  fontStyle: "italic",
                  fontWeight: 600,
                  color: C.navy,
                }}
              >
                Materials
              </span>
            </h2>

            <div className="limebar" style={{ width: 56, marginBottom: 22 }} />

            <p style={{ color: "#4a5568", lineHeight: 1.85, marginBottom: 14, fontWeight: 300, fontSize: "1rem" }}>
              <strong style={{ color: "#1a202c", fontWeight: 600 }}>Rama Home Decor</strong> is a premium Interior &amp; Exterior solutions brand dedicated to transforming spaces with modern, stylish, and high-performance surface materials. Specializing in <strong style={{ color: "#1a202c", fontWeight: 600 }}>wall panels, flooring, ceiling systems,</strong> and <strong style={{ color: "#1a202c", fontWeight: 600 }}>façade solutions</strong>, Rama Home Decor blends aesthetics with durability.
            </p>

            <p style={{ color: "#718096", lineHeight: 1.8, marginBottom: 28, fontWeight: 300, fontSize: "0.92rem" }}>
              We offer a wide range of <strong style={{ color: "#4a5568" }}>WPC (Wood Plastic Composite)</strong> and PVC-based decorative panels that replicate the natural beauty of wood while delivering superior strength and longevity — crafted for contemporary interiors that are minimal, luxurious, and functional.
            </p>

            {/* Feature grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 32 }}>
              {aboutFeatures.map((f, i) => (
                <div key={i} className="about-feat-item">
                  <span style={{ color: C.lime, flexShrink: 0, marginTop: 1 }}>{f.icon}</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#1a202c", marginBottom: 2 }}>{f.title}</div>
                    <div style={{ fontSize: 11, color: "#94a3b8", lineHeight: 1.4 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VIDEO ── */}
      <section style={{ position: "relative", height: "clamp(320px,50vw,480px)", overflow: "hidden" }}>
        <video autoPlay muted loop playsInline
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          poster="https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1600&q=80">
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.55)" }} />
        <div style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", color: "white", padding: "0 20px" }}>
          <div className="glass" style={{ display: "inline-flex", padding: "6px 18px", borderRadius: 999, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,255,255,.75)", marginBottom: 24 }}>✦ Our Philosophy</div>
          <blockquote className="fd" style={{ fontSize: "clamp(1.6rem,5vw,3.5rem)", fontWeight: 300, fontStyle: "italic", marginBottom: 16, maxWidth: 700, lineHeight: 1.2 }}>
            "Luxury is in each detail"
          </blockquote>
          <p style={{ color: "rgba(255,255,255,.5)", fontSize: 13, letterSpacing: "0.2em" }}>— Rama Home Decor</p>
        </div>
      </section>

      {/* ── COLLECTIONS ── */}
      <section id="collections" style={{ padding: "80px 20px", background: "#f8f9fb" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="badge" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 999, fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: C.navy, marginBottom: 16 }}>✦ Our Collections</div>
            <h2 className="fd" style={{ fontSize: "clamp(2rem,5vw,3.8rem)", fontWeight: 300, marginBottom: 16 }}>
              Curated for Every <span className="fd" style={{ fontStyle: "italic", fontWeight: 600, color: C.navy }}>Space</span>
            </h2>
            <div className="limebar" style={{ width: 64, margin: "0 auto 16px" }} />
            <p style={{ color: "#888", maxWidth: 500, margin: "0 auto", fontWeight: 300, fontSize: "0.95rem" }}>From intimate bedrooms to grand commercial facades — collections that speak to every taste.</p>
          </div>

          <div style={{ display: "grid", gap: 16 }} className="coll-grid">
            <div className="cc coll-big" style={{ height: 300, boxShadow: "0 12px 40px rgba(0,0,0,.12)" }}>
              <img src={collections[0].img} alt={collections[0].title} />
              <div className="cov" />
              <span className="ctag" style={{ background: C.lime, color: "white", fontSize: 11, fontWeight: 700, padding: "4px 12px", borderRadius: 999 }}>{collections[0].tag}</span>
              <div className="cinfo">
                <p style={{ color: "rgba(255,255,255,.6)", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 6 }}>{collections[0].sub}</p>
                <h3 className="fd" style={{ fontSize: "clamp(1.3rem,3vw,1.9rem)", fontWeight: 500, color: "white", marginBottom: 0 }}>{collections[0].title}</h3>
              </div>
            </div>
            {collections.slice(1).map((c, i) => (
              <div key={i} className="cc coll-sm" style={{ height: 210, boxShadow: "0 8px 28px rgba(0,0,0,.1)" }}>
                <img src={c.img} alt={c.title} />
                <div className="cov" />
                <span className="ctag" style={{ background: C.lime, color: "white", fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 999 }}>{c.tag}</span>
                <div className="cinfo">
                  <p style={{ color: "rgba(255,255,255,.55)", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 4 }}>{c.sub}</p>
                  <h3 className="fd" style={{ fontSize: "clamp(1rem,2.5vw,1.2rem)", fontWeight: 500, color: "white" }}>{c.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" style={{ padding: "80px 20px", background: "white" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="badge" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 999, fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: C.navy, marginBottom: 16 }}>✦ What We Offer</div>
            <h2 className="fd" style={{ fontSize: "clamp(2rem,5vw,3.8rem)", fontWeight: 300, marginBottom: 16 }}>
              Premium <span className="fd" style={{ fontStyle: "italic", fontWeight: 600, color: C.navy }}>Services</span>
            </h2>
            <div className="limebar" style={{ width: 64, margin: "0 auto" }} />
          </div>

          <div style={{ display: "grid", gap: 20 }} className="svc-grid">
            {services.map((s, i) => (
              <div key={i} className="svc card-lift" style={{ padding: "28px 24px", borderRadius: 18, border: "1px solid #eff0f4", background: "white", cursor: "pointer", boxShadow: "0 2px 12px rgba(0,0,0,.04)" }}>
                <div className="svring" style={{ marginBottom: 18 }}>{s.icon}</div>
                <h3 className="fd" style={{ fontSize: "1.1rem", fontWeight: 500, marginBottom: 10, color: "#111" }}>{s.title}</h3>
                <p style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.75, fontWeight: 300 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" style={{ padding: "80px 20px", background: "#f8f9fb" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="badge" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 999, fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: C.navy, marginBottom: 16 }}>✦ Our Portfolio</div>
            <h2 className="fd" style={{ fontSize: "clamp(2rem,5vw,3.8rem)", fontWeight: 300, marginBottom: 16 }}>
              Design <span className="fd" style={{ fontStyle: "italic", fontWeight: 600, color: C.navy }}>Gallery</span>
            </h2>
            <div className="limebar" style={{ width: 64, margin: "0 auto" }} />
          </div>
          <div className="gal-grid">
            {galleryImgs.map((img, i) => (
              <div key={i} className={`gi ${i === 0 ? "gi-big-0" : ""} ${i === 6 ? "gi-big-6" : ""}`}>
                <img src={img} alt={`Gallery ${i + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="testi-section" style={{ background: "#0a1628", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -80, left: -80, width: 320, height: 320, borderRadius: "50%", border: "1px solid rgba(255,255,255,.05)" }} />
        <div style={{ position: "absolute", bottom: -60, right: -60, width: 240, height: 240, borderRadius: "50%", border: "1px solid rgba(255,255,255,.04)" }} />
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 10 }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 999, fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.1)", color: "rgba(255,255,255,.7)", marginBottom: 16 }}>✦ Client Love</div>
            <h2 className="fd" style={{ fontSize: "clamp(2rem,5vw,3.8rem)", fontWeight: 300, color: "white", marginBottom: 4 }}>
              What Our Clients<span className="fd" style={{ display: "block", fontStyle: "italic", fontWeight: 600, color: C.lime }}>Are Saying</span>
            </h2>
          </div>

          <div style={{ display: "grid" }} className="testi-grid">
            <div className="testi-sidebar">
              {testimonials.map((t, i) => (
                <button key={i} onClick={() => setTIdx(i)} className="testi-btn"
                  style={{ display: "flex", alignItems: "center", gap: 10, padding: 12, borderRadius: 14, border: "none", cursor: "pointer", background: tIdx === i ? "rgba(255,255,255,.1)" : "transparent", outline: tIdx === i ? "1px solid rgba(255,255,255,.12)" : "1px solid transparent", opacity: tIdx === i ? 1 : .45, transition: "all .35s", textAlign: "left" }}>
                  <img src={t.avatar} alt={t.name} style={{ width: 38, height: 38, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ color: "white", fontSize: 12, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.name}</div>
                    <div style={{ color: "rgba(255,255,255,.45)", fontSize: 10, marginTop: 2, whiteSpace: "nowrap" }}>{t.loc}</div>
                  </div>
                </button>
              ))}
            </div>

            <div className="glass testi-card" style={{ borderRadius: 24, position: "relative" }}>
              <div className="fd" style={{ position: "absolute", top: 12, right: 20, fontSize: "clamp(4rem,10vw,7rem)", lineHeight: 1, color: "rgba(255,255,255,.06)", userSelect: "none", fontStyle: "italic" }}>"</div>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
                <img src={testimonials[tIdx].avatar} alt={testimonials[tIdx].name}
                  style={{ width: 52, height: 52, borderRadius: "50%", objectFit: "cover", border: `2.5px solid ${C.lime}`, flexShrink: 0 }} />
                <div>
                  <div style={{ color: "white", fontWeight: 600, fontSize: 14 }}>{testimonials[tIdx].name}</div>
                  <div style={{ color: "rgba(255,255,255,.45)", fontSize: 12, display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
                    <MapPin size={11} />{testimonials[tIdx].loc}
                  </div>
                  <div style={{ display: "flex", gap: 3, marginTop: 6 }}>
                    {[...Array(testimonials[tIdx].rating)].map((_, j) => <Star key={j} size={12} style={{ fill: "#facc15", color: "#facc15" }} />)}
                  </div>
                </div>
              </div>
              <blockquote className="fd" style={{ fontSize: "clamp(0.95rem,2.5vw,1.35rem)", fontWeight: 300, fontStyle: "italic", color: "rgba(255,255,255,.9)", lineHeight: 1.7, marginBottom: 24 }}>
                "{testimonials[tIdx].text}"
              </blockquote>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <button onClick={() => setTIdx(p => (p - 1 + testimonials.length) % testimonials.length)}
                  style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid rgba(255,255,255,.2)", background: "none", cursor: "pointer", color: "rgba(255,255,255,.6)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <ChevronLeft size={15} />
                </button>
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => setTIdx(i)}
                    style={{ height: 7, borderRadius: 999, border: "none", cursor: "pointer", transition: "all .4s", width: i === tIdx ? 24 : 7, background: i === tIdx ? C.lime : "rgba(255,255,255,.25)", flexShrink: 0 }} />
                ))}
                <button onClick={() => setTIdx(p => (p + 1) % testimonials.length)}
                  style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid rgba(255,255,255,.2)", background: "none", cursor: "pointer", color: "rgba(255,255,255,.6)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ position: "relative", padding: "clamp(60px,10vw,120px) 20px", overflow: "hidden" }}>
        <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1600&q=85" alt="CTA"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(0,0,0,.85) 0%,rgba(13,98,172,.45) 100%)" }} />
        <div style={{ position: "relative", zIndex: 10, textAlign: "center", color: "white", maxWidth: 760, margin: "0 auto" }}>
          <div className="glass" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 18px", borderRadius: 999, fontSize: 11, fontWeight: 600, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,255,255,.78)", marginBottom: 28 }}>✦ Get Started Today</div>
          <h2 className="fd" style={{ fontSize: "clamp(2.2rem,6vw,4.5rem)", fontWeight: 300, lineHeight: 1.1, marginBottom: 24 }}>
            Ready to Transform<br />
            <span className="fd" style={{ fontStyle: "italic", fontWeight: 600, color: C.lime }}>Your Space?</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,.65)", fontWeight: 300, marginBottom: 40, maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.8, fontSize: "clamp(0.9rem,2vw,1.05rem)" }}>
            Book a free consultation with our expert designers and get a personalized panel solution tailored just for your home or commercial space.
          </p>
          <div className="cta-btns" style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
            <button className="btnp" onClick={() => scrollTo("contact")}
              style={{ color: "white", padding: "15px 32px", borderRadius: 999, fontWeight: 600, fontSize: 14, border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
              Book Free Consultation <ArrowRight size={15} />
            </button>
            <a href="https://wa.me/919667091675" className="glass"
              style={{ padding: "15px 32px", borderRadius: 999, color: "white", fontWeight: 500, fontSize: 14, textDecoration: "none", display: "flex", alignItems: "center", gap: 8, border: "1px solid rgba(255,255,255,.2)", transition: "all .3s" }}>
              <FaWhatsapp size={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="contact-section" style={{ background: "#f8f9fb" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid" }} className="contact-grid">
          <div>
            <div className="badge" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 999, fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: C.navy, marginBottom: 20 }}>✦ Get In Touch</div>
            <h2 className="fd" style={{ fontSize: "clamp(1.6rem,4vw,3.2rem)", fontWeight: 300, lineHeight: 1.2, marginBottom: 16 }}>
              Let's Create Something<span className="fd" style={{ display: "block", fontStyle: "italic", fontWeight: 600, color: C.navy }}>Beautiful Together</span>
            </h2>
            <div className="limebar" style={{ width: 64, marginBottom: 28 }} />

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
              {[
                { name: "Ram Bilash", role: "BDM", phone: "96670 91675" },
                { name: "Archana Negi", role: "Sales Support Manager", phone: "88514 26567" },
              ].map(p => (
                <div key={p.name} className="person-card" style={{ display: "flex", alignItems: "center", gap: 12, background: "white", boxShadow: "0 4px 16px rgba(0,0,0,.05)", border: "1px solid #f0f0f0" }}>
                  <div className="btnp" style={{ width: 40, height: 40, borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
                    {p.name.split(" ").map(w => w[0]).join("")}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="person-name" style={{ fontWeight: 600, color: "#222" }}>
                      {p.name} <span style={{ fontWeight: 400, color: "#aaa" }}>({p.role})</span>
                    </div>
                    <a href={`tel:+91${p.phone.replace(/\s/g, "")}`} style={{ display: "flex", alignItems: "center", gap: 5, color: C.navy, fontWeight: 500, fontSize: 12, textDecoration: "none", marginTop: 3 }}>
                      <Phone size={11} /> +91 {p.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 24 }}>
              {[
                { icon: <Mail size={15} />, label: "Email", val: "ramahomedecor575@gmail.com", href: "mailto:ramahomedecor575@gmail.com" },
                { icon: <MapPin size={15} />, label: "Address", val: "1st Floor, Prem Singh Complex, Basai Market, Sector 70, Near Bhagwati Garden, Noida 201301", href: "#" },
                { icon: <FaInstagram size={15} />, label: "Instagram", val: "@rama.homedecor", href: "https://instagram.com/rama.homedecor" },
              ].map(c => (
                <a key={c.label} href={c.href} style={{ display: "flex", alignItems: "flex-start", gap: 12, textDecoration: "none" }}>
                  <div className="btnp" style={{ width: 36, height: 36, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "white", flexShrink: 0 }}>{c.icon}</div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 9, color: "#bbb", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600 }}>{c.label}</div>
                    <div style={{ color: "#444", fontSize: 13, fontWeight: 500, marginTop: 2, wordBreak: "break-word" }}>{c.val}</div>
                  </div>
                </a>
              ))}
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {[
                { icon: <FaInstagram size={15} />, href: "https://instagram.com/rama.homedecor" },
                { icon: <FaFacebook size={15} />, href: "#" },
                { icon: <FaYoutube size={15} />, href: "#" },
                { icon: <FaWhatsapp size={15} />, href: "https://wa.me/919667091675" }
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noreferrer"
                  style={{ width: 40, height: 40, borderRadius: "50%", border: "1px solid #e5e7eb", display: "flex", alignItems: "center", justifyContent: "center", color: "#999", textDecoration: "none", transition: "all .3s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = C.navy; e.currentTarget.style.borderColor = C.navy; e.currentTarget.style.color = "white"; e.currentTarget.style.transform = "scale(1.1)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = ""; e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.color = "#999"; e.currentTarget.style.transform = ""; }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="contact-card" style={{ background: "white", boxShadow: "0 16px 64px rgba(0,0,0,.08)" }}>
            <h3 className="fd" style={{ fontSize: "1.4rem", fontWeight: 500, marginBottom: 8 }}>Send Us a Message</h3>
            <p style={{ color: "#bbb", fontSize: 13, marginBottom: 24, fontWeight: 300 }}>We typically respond within 2 hours during business hours.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { label: "Full Name", ph: "Your full name", type: "text" },
                { label: "Email Address", ph: "your@email.com", type: "email" },
                { label: "Phone Number", ph: "+91 XXXXX XXXXX", type: "tel" },
              ].map(f => (
                <div key={f.label}>
                  <label style={{ display: "block", fontSize: 10, fontWeight: 600, color: "#bbb", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 6 }}>{f.label}</label>
                  <input type={f.type} placeholder={f.ph}
                    style={{ width: "100%", border: "1px solid #e9ecef", borderRadius: 12, padding: "12px 14px", fontSize: 14, fontWeight: 300, outline: "none", transition: "border .3s", fontFamily: "inherit" }}
                    onFocus={e => e.target.style.borderColor = C.sky} onBlur={e => e.target.style.borderColor = "#e9ecef"} />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontSize: 10, fontWeight: 600, color: "#bbb", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 6 }}>Service Interested In</label>
                <select style={{ width: "100%", border: "1px solid #e9ecef", borderRadius: 12, padding: "12px 14px", fontSize: 14, color: "#999", fontWeight: 300, outline: "none", background: "white", fontFamily: "inherit" }}>
                  <option>Select a service</option>
                  <option>Interior Consultation</option>
                  <option>WPC Wall Panels</option>
                  <option>PVC Fluted Panels</option>
                  <option>Ceiling Systems</option>
                  <option>Exterior Façade Cladding</option>
                  <option>Flooring &amp; Carpets</option>
                  <option>Custom Furniture</option>
                  <option>Wholesale Enquiry</option>
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 10, fontWeight: 600, color: "#bbb", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 6 }}>Message</label>
                <textarea rows={4} placeholder="Tell us about your project..."
                  style={{ width: "100%", border: "1px solid #e9ecef", borderRadius: 12, padding: "12px 14px", fontSize: 14, fontWeight: 300, outline: "none", resize: "none", fontFamily: "inherit", transition: "border .3s" }}
                  onFocus={e => e.target.style.borderColor = C.sky} onBlur={e => e.target.style.borderColor = "#e9ecef"} />
              </div>
              <button className="btnp"
                style={{ color: "white", padding: "15px", borderRadius: 14, fontWeight: 600, fontSize: 14, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                Send Message <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER — LIGHT ── */}
      <footer style={{ background: "#ffffff", color: "#334155", padding: "60px 20px 28px", borderTop: "1px solid #e8eef6" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gap: 40, marginBottom: 48 }} className="footer-grid">

            {/* Brand column */}
            <div>
              <div style={{ marginBottom: 20 }}>
                <div style={{ width: "clamp(180px,35vw,260px)", height: "clamp(42px,7vw,58px)", display: "flex", alignItems: "center" }}>
                  <img src="/logo3.png" alt="Rama Home Decor" style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
                  <div style={{ display: "none", flexDirection: "column" }}>
                    <span style={{ color: C.navy, fontWeight: 800, fontSize: "clamp(16px,2.5vw,22px)", fontFamily: "'Playfair Display',serif" }}>
                      Rama Home Decor<sup style={{ fontSize: "0.55em", color: C.lime }}>®</sup>
                    </span>
                    <span style={{ color: C.sky, fontWeight: 600, fontSize: "clamp(8px,1.2vw,11px)", letterSpacing: "0.15em", textTransform: "uppercase" }}>INTERIOR & EXTERIOR SOLUTIONS</span>
                  </div>
                </div>
              </div>
              <p style={{ color: "#64748b", fontWeight: 300, lineHeight: 1.75, marginBottom: 8, maxWidth: 340, fontSize: 13 }}>
                Rama Home Decor — premium WPC &amp; PVC surface solutions. Transforming spaces across Noida, Ghaziabad &amp; Delhi NCR since 2016.
              </p>
              <p style={{ color: "#94a3b8", fontSize: 12, marginBottom: 20 }}>📍 Sector 70, Near Bhagwati Garden, Noida 201301</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[<FaInstagram size={14} />, <FaFacebook size={14} />, <FaTwitter size={14} />, <FaYoutube size={14} />, <FaWhatsapp size={14} />].map((icon, i) => (
                  <a key={i} href="#" style={{ width: 36, height: 36, borderRadius: "50%", border: "1px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "center", color: "#94a3b8", textDecoration: "none", transition: "all .3s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = C.navy; e.currentTarget.style.borderColor = C.navy; e.currentTarget.style.color = "white"; e.currentTarget.style.transform = "scale(1.1)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = ""; e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.color = "#94a3b8"; e.currentTarget.style.transform = ""; }}>
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h4 style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#94a3b8", marginBottom: 20, paddingBottom: 10, borderBottom: "2px solid #e8eef6" }}>Quick Links</h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, padding: 0, margin: 0 }}>
                {navLinks.map(l => (
                  <li key={l}>
                    <button onClick={() => scrollTo(l.toLowerCase())} style={{ background: "none", border: "none", cursor: "pointer", color: "#64748b", fontSize: 14, fontWeight: 400, display: "flex", alignItems: "center", gap: 8, transition: "color .25s", padding: 0 }}
                      onMouseEnter={e => e.currentTarget.style.color = C.navy} onMouseLeave={e => e.currentTarget.style.color = "#64748b"}>
                      <span style={{ width: 4, height: 4, borderRadius: "50%", background: C.lime, display: "inline-block", flexShrink: 0 }} />{l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#94a3b8", marginBottom: 20, paddingBottom: 10, borderBottom: "2px solid #e8eef6" }}>Contact Us</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 11, color: "#64748b", fontSize: 13, fontWeight: 300 }}>
                <a href="tel:+919667091675" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", color: "#64748b", transition: "color .25s" }}
                  onMouseEnter={e => e.currentTarget.style.color = C.navy} onMouseLeave={e => e.currentTarget.style.color = "#64748b"}>
                  <Phone size={13} style={{ color: C.sky, flexShrink: 0 }} /> +91 96670 91675
                </a>
                <a href="tel:+918851426567" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", color: "#64748b", transition: "color .25s" }}
                  onMouseEnter={e => e.currentTarget.style.color = C.navy} onMouseLeave={e => e.currentTarget.style.color = "#64748b"}>
                  <Phone size={13} style={{ color: C.sky, flexShrink: 0 }} /> +91 88514 26567
                </a>
                <a href="mailto:ramahomedecor575@gmail.com" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", color: "#64748b", transition: "color .25s" }}
                  onMouseEnter={e => e.currentTarget.style.color = C.navy} onMouseLeave={e => e.currentTarget.style.color = "#64748b"}>
                  <Mail size={13} style={{ color: C.sky, flexShrink: 0 }} /> ramahomedecor575@gmail.com
                </a>
                <a href="https://instagram.com/rama.homedecor" target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", color: "#64748b", transition: "color .25s" }}
                  onMouseEnter={e => e.currentTarget.style.color = C.navy} onMouseLeave={e => e.currentTarget.style.color = "#64748b"}>
                  <FaInstagram size={13} style={{ color: C.sky, flexShrink: 0 }} /> @rama.homedecor
                </a>
                <div style={{ borderTop: "1px solid #e8eef6", paddingTop: 10, marginTop: 4, fontSize: 11, color: "#94a3b8" }}>
                  🕐 Mon–Sat: 10AM – 7PM
                </div>
              </div>
            </div>
          </div>

          {/* Footer bottom */}
          <div style={{ borderTop: "1px solid #e8eef6", paddingTop: 24, display: "flex", flexDirection: "column", gap: 6, alignItems: "center", textAlign: "center", color: "#94a3b8", fontSize: 12, fontWeight: 300 }}>
            <div>© 2024 Rama Home Decor. All rights reserved. Authorised Distributor Since 2016.</div>
          </div>
        </div>
      </footer>

      {/* WhatsApp FAB */}
      <a href="https://wa.me/919667091675" target="_blank" rel="noreferrer"
        style={{ position: "fixed", bottom: 24, right: 20, zIndex: 50, width: 54, height: 54, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", color: "white", boxShadow: "0 8px 28px rgba(37,211,102,.4)", transition: "transform .3s", textDecoration: "none" }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.12)"} onMouseLeave={e => e.currentTarget.style.transform = ""}>
        <FaWhatsapp size={26} />
      </a>
    </div>
  );
}