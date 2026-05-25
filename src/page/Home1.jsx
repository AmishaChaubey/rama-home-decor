
import { useState, useEffect, useRef } from "react";
import {
  Menu, X, ArrowRight, Star, Phone, Mail, MapPin,
  Sofa, Paintbrush, Home, Truck, Layers,
  ShieldCheck, Award, Users, Grid, Hammer,
  ChevronLeft, ChevronRight, CheckCircle2, Download, FileText
} from "lucide-react";
import { FaWhatsapp, FaInstagram, FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa";

const C = { navy: "#0d62ac", sky: "#06a5d9", lime: "#5a8a00", dark: "#0a0f1a", darkNav: "#0d1525" };

const navLinks = ["Home", "About", "Collections", "Services", "Gallery", "Contact"];

const categoryData = {
  "Wall Panel": {
    label: "Wall Panel",
    sub: "Premium WPC & PVC Wall Surfaces",
    images: [
      "/wall-panel/wall1.png", "/wall-panel/wall2.png", "/wall-panel/wall3.png", "/wall-panel/wall4.jpeg",
      "/wall-panel/wall5.jpeg", "/wall-panel/wall6.jpeg", "/wall-panel/wall7.jpeg", "/wall-panel/wall8.jpeg",
      "/wall-panel/wall9.jpeg", "/wall-panel/wall10.jpeg", "/wall-panel/wall11.jpeg", "/wall-panel/wall12.jpeg",
      "/wall-panel/wall13.jpeg", "/wall-panel/wall14.jpeg", "/wall-panel/wall15.jpeg","/wall-panel/wall16.jpeg","/wall-panel/wall17.jpeg",
      "/wall-panel/wall18.jpeg","/wall-panel/wall19.jpeg","/wall-panel/wall20.jpeg","/wall-panel/wall21.jpeg","/wall-panel/wall22.jpeg",
      "/wall-panel/wall23.jpeg","/wall-panel/wall24.jpeg","/wall-panel/wall25.jpeg","/wall-panel/wall26.jpeg","/wall-panel/wall27.jpeg",
      "/wall-panel/wall28.jpeg","/wall-panel/wall29.jpeg","/wall-panel/wall30.jpeg","/wall-panel/wall31.jpeg","/wall-panel/wall32.jpeg",
      "/wall-panel/wall33.jpeg","/wall-panel/wall34.jpeg","/wall-panel/wall35.jpeg","/wall-panel/wall36.jpeg","/wall-panel/wall37.jpeg",
      "/wall-panel/wall38.jpeg","/wall-panel/wall39.jpeg","/wall-panel/wall40.jpeg","/wall-panel/wall41.jpeg","/wall-panel/wall42.jpeg","/wall-panel/wall43.jpeg",
      "/wall-panel/wall44.jpeg","/wall-panel/wall45.jpeg","/wall-panel/wall46.jpeg"
    ],
  },
  "Flooring": {
    label: "Flooring",
    sub: "Elegant Floor Solutions",
    images: [
      "/flooring/flooring1.jpeg","/flooring/flooring2.jpeg","flooring/flooring3.jpeg","/flooring/flooring4.jpeg","/flooring/flooring5.jpeg",
    ],
  },
  "Ceiling": {
    label: "Ceiling",
    sub: "Elegant Overhead Designs",
    images: [
      "ceiling/ceiling1.jpeg","ceiling/ceiling2.jpeg","ceiling/ceiling3.jpeg","ceiling/ceiling4.jpeg",
    ],
  },
  "Facade Solution": {
    label: "Facade Solution",
    sub: "Weather Resistant Exteriors",
    images: [
      "facade/facade1.jpeg","facade/facade2.jpeg","facade/facade3.jpeg","facade/facade4.jpeg","facade/facade5.jpeg",
      "facade/facade6.jpeg","facade/facade7.jpeg","facade/facade8.jpeg","facade/facade9.jpeg","facade/facade10.jpeg",
      "facade/facade11.jpeg","facade/facade12.jpeg","facade/facade13.jpeg","facade/facade14.jpeg","facade/facade15.jpeg",
      "facade/facade16.jpeg","facade/facade17.jpeg","facade/facade18.jpeg","facade/facade19.jpeg","facade/facade20.jpeg",
    ],
  },
};

const services = [
  { icon: <Home size={28} />, title: "Home Styling", desc: "Full-room styling packages transforming your space from raw concept to breathtaking completion." },
  { icon: <Truck size={28} />, title: "White-Glove Delivery", desc: "Professional installation ensuring every décor piece arrives and sits in absolute perfection." },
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

const catalogues = [
  { title: "WPC Exterior Catalogue", desc: "Explore our full range of Weather-Resistant WPC Exterior Cladding & Facade solutions for residential and commercial projects.", file: "/pdf/WPC_EXTERIOR_Catalogue.pdf", filename: "WPC_EXTERIOR_Catalogue.pdf", tag: "Exterior", color: "#0d62ac", accent: "#06a5d9" },
  { title: "WPC Panel Catalogue", desc: "Discover our premium Wood Plastic Composite wall panels — natural wood aesthetics with superior strength and moisture resistance.", file: "/pdf/WPC_PANEL_Catalogue.pdf", filename: "WPC_PANEL_Catalogue.pdf", tag: "Wall Panels", color: "#1a7f3c", accent: "#a6c64c" },
  { title: "Charcoal Catalogue", desc: "Browse our exclusive Charcoal Louver & Panel collection — bold, contemporary textures for striking modern interiors.", file: "/pdf/CHARCOAL_Catalogue.pdf", filename: "CHARCOAL_Catalogue.pdf", tag: "Charcoal Series", color: "#2d3748", accent: "#718096" },
];

const galleryImgs = [
    "/wall-panel/wall1.png", "/wall-panel/wall2.png", "/wall-panel/wall3.png", "/wall-panel/wall4.jpeg",
     "ceiling/ceiling1.jpeg","ceiling/ceiling2.jpeg","ceiling/ceiling3.jpeg","ceiling/ceiling4.jpeg",
    "facade/facade6.jpeg","facade/facade7.jpeg","facade/facade8.jpeg","facade/facade9.jpeg","facade/facade10.jpeg",
      "/wall-panel/wall5.jpeg", "/wall-panel/wall6.jpeg", "/wall-panel/wall7.jpeg", "/wall-panel/wall8.jpeg",
];

const aboutFeatures = [
  { icon: <CheckCircle2 size={18} />, title: "5-Year Warranty", desc: "Comprehensive warranty on all installed products" },
  { icon: <CheckCircle2 size={18} />, title: "Wholesale Rates", desc: "Best prices for bulk orders and builders" },
  { icon: <CheckCircle2 size={18} />, title: "Expert Installation", desc: "Professional team with 9+ years of experience" },
  { icon: <CheckCircle2 size={18} />, title: "NCR Coverage", desc: "Serving Noida, Ghaziabad & Delhi since 2016" },
];

// ── CATEGORY GALLERY MODAL ──
function CategoryModal({ category, onClose }) {
  const data = categoryData[category];
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", handler); };
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(10,15,26,0.92)", display: "flex", flexDirection: "column", overflowY: "auto" }}>
      <style>{`
        .cat-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
        @media(min-width:640px){ .cat-grid { grid-template-columns: repeat(3, 1fr); gap: 14px; } }
        @media(min-width:1024px){ .cat-grid { grid-template-columns: repeat(4, 1fr); gap: 16px; } }
        .cat-img-wrap { border-radius: 12px; overflow: hidden; cursor: zoom-in; aspect-ratio: 4/3; background: #1a2035; }
        .cat-img-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.5s ease; }
        .cat-img-wrap:hover img { transform: scale(1.07); }
        .lightbox-overlay { position: fixed; inset: 0; z-index: 1100; background: rgba(0,0,0,0.95); display: flex; align-items: center; justify-content: center; }
        .lightbox-overlay img { max-width: 92vw; max-height: 88vh; object-fit: contain; border-radius: 10px; }
      `}</style>

      {selected !== null && (
        <div className="lightbox-overlay" onClick={(e) => { e.stopPropagation(); setSelected(null); }}>
          <img src={data.images[selected]} alt="Preview" />
          <button onClick={(e) => { e.stopPropagation(); setSelected(p => p > 0 ? p - 1 : data.images.length - 1); }}
            style={{ position: "fixed", left: 16, top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.15)", border: "none", borderRadius: "50%", width: 44, height: 44, color: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>‹</button>
          <button onClick={(e) => { e.stopPropagation(); setSelected(p => p < data.images.length - 1 ? p + 1 : 0); }}
            style={{ position: "fixed", right: 16, top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.15)", border: "none", borderRadius: "50%", width: 44, height: 44, color: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>›</button>
        </div>
      )}

      <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: 1280, margin: "0 auto", width: "100%", padding: "28px 16px 40px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
          <div>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 6 }}>{data.sub}</p>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.6rem,4vw,2.8rem)", fontWeight: 600, color: "white", margin: 0 }}>{data.label}</h2>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, marginTop: 6 }}>{data.images.length} photos</p>
          </div>
          <button onClick={onClose}
            style={{ width: 44, height: 44, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.07)", cursor: "pointer", color: "white", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <X size={20} />
          </button>
        </div>

        <div className="cat-grid">
          {data.images.map((img, i) => (
            <div key={i} className="cat-img-wrap" onClick={() => setSelected(i)}>
              <img src={img} alt={`${data.label} ${i + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── COLLECTIONS SECTION ──
function CollectionsSection() {
  const [activeCategory, setActiveCategory] = useState(null);

  const categoryVisuals = {
    "Wall Panel": { img: "/wall-panel/wall44.jpeg" },
    "Flooring": { img: "/flooring/flooring5.jpeg" },
    "Ceiling": { img: "ceiling/ceiling1.jpeg" },
    "Facade Solution": { img: "facade/facade4.jpeg" },
  };

  return (
    <section id="collections" style={{ padding: "80px 20px", background: "#f8f9fb" }}>
      <style>{`
        .coll4-grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
        @media(min-width:480px){ .coll4-grid { grid-template-columns: repeat(2,1fr); } }
        @media(min-width:1024px){ .coll4-grid { grid-template-columns: repeat(4,1fr); } }
        .coll4-card { border-radius: 18px; overflow: hidden; cursor: pointer; position: relative; height: 320px; box-shadow: 0 8px 32px rgba(0,0,0,0.12); transition: transform 0.4s cubic-bezier(.16,1,.3,1), box-shadow 0.4s; }
        @media(min-width:1024px){ .coll4-card { height: 420px; } }
        .coll4-card:hover { transform: translateY(-8px); box-shadow: 0 24px 56px rgba(13,98,172,0.18); }
        .coll4-card img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.7s cubic-bezier(.16,1,.3,1); }
        .coll4-card:hover img { transform: scale(1.1); }
        .coll4-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.18) 55%, transparent 100%); transition: background 0.4s; }
        .coll4-info { position: absolute; bottom: 0; left: 0; right: 0; padding: 22px 20px; }
        .coll4-btn { display: inline-flex; align-items: center; gap: 6px; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.3); color: white; font-size: 11px; font-weight: 600; letter-spacing: 0.1em; padding: 7px 14px; border-radius: 999px; margin-top: 10px; transition: background 0.3s; }
        .coll4-card:hover .coll4-btn { background: rgba(255,255,255,0.28); }
      `}</style>

      {activeCategory && (
        <CategoryModal category={activeCategory} onClose={() => setActiveCategory(null)} />
      )}

      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 999, fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: C.navy, marginBottom: 16, background: "linear-gradient(135deg,rgba(13,98,172,.07),rgba(6,165,217,.06))", border: "1px solid rgba(13,98,172,.18)" }}>✦ Our Collections</div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(2rem,5vw,3.8rem)", fontWeight: 300, marginBottom: 16 }}>
            Curated for Every <span style={{ fontFamily: "'Playfair Display',serif", fontStyle: "italic", fontWeight: 600, color: C.navy }}>Space</span>
          </h2>
          <div style={{ height: 3, background: `linear-gradient(90deg,#a6c64c,${C.sky})`, borderRadius: 9, width: 64, margin: "0 auto 16px" }} />
          <p style={{ color: "#888", maxWidth: 500, margin: "0 auto", fontWeight: 300, fontSize: "0.95rem" }}>Click any category to explore the full collection — from intimate interiors to grand commercial facades.</p>
        </div>

        <div className="coll4-grid">
          {Object.entries(categoryVisuals).map(([cat, v]) => (
            <div key={cat} className="coll4-card" onClick={() => setActiveCategory(cat)}>
              <img src={v.img} alt={cat} />
              <div className="coll4-overlay" />
              <div className="coll4-info">
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 6 }}>{categoryData[cat].sub}</p>
                <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.2rem,2.5vw,1.6rem)", fontWeight: 600, color: "white", margin: 0 }}>{cat}</h3>
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, marginTop: 4 }}>{categoryData[cat].images.length} photos</p>
                <div className="coll4-btn">
                  View All <ArrowRight size={12} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── GALLERY CAROUSEL ──
function GalleryCarousel() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );
  const [currentPage, setCurrentPage] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 640;
      setIsMobile(prev => {
        if (prev !== mobile) setCurrentPage(0);
        return mobile;
      });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const PER_PAGE = isMobile ? 3 : 5;
  const pages = [];
  for (let i = 0; i < galleryImgs.length; i += PER_PAGE) {
    pages.push(galleryImgs.slice(i, i + PER_PAGE));
  }
  const totalPages = pages.length;
  const safePage = Math.min(currentPage, totalPages - 1);

  const goTo = (n) => setCurrentPage(((n % totalPages) + totalPages) % totalPages);

  const resetAuto = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setCurrentPage(p => (p + 1) % totalPages), 4500);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => setCurrentPage(p => (p + 1) % totalPages), 4500);
    return () => clearInterval(timerRef.current);
  }, [totalPages]);

  const nav = (dir) => { goTo(safePage + dir); resetAuto(); };

  return (
    <div style={{ position: "relative" }}>
      <style>{`
        .gal-outer { overflow: hidden; border-radius: 14px; }
        .gal-track { display: flex; transition: transform .55s cubic-bezier(.16,1,.3,1); will-change: transform; }
        .gal-slide { min-width: 100%; flex-shrink: 0; }
        .gal-grid-mobile { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
        .gal-grid-mobile .cell-0 { grid-column: 1 / 3; }
        .gal-grid-mobile .cell-0 .gi { height: 220px; }
        .gal-grid-mobile .cell-1 .gi, .gal-grid-mobile .cell-2 .gi { height: 160px; }
        .gal-grid-desktop { display: grid; grid-template-columns: 2fr 1fr 1fr; grid-template-rows: 240px 240px; gap: 10px; }
        @media(min-width:1024px){ .gal-grid-desktop { grid-template-rows: 280px 280px; } }
        .gal-grid-desktop .cell-0 { grid-column: 1; grid-row: 1 / 3; }
        .gal-grid-desktop .cell-0 .gi { height: 100%; }
        .gal-grid-desktop .cell-1 { grid-column: 2; grid-row: 1; }
        .gal-grid-desktop .cell-2 { grid-column: 3; grid-row: 1; }
        .gal-grid-desktop .cell-3 { grid-column: 2; grid-row: 2; }
        .gal-grid-desktop .cell-4 { grid-column: 3; grid-row: 2; }
        .gal-grid-desktop .cell-1 .gi,
        .gal-grid-desktop .cell-2 .gi,
        .gal-grid-desktop .cell-3 .gi,
        .gal-grid-desktop .cell-4 .gi { height: 100%; }
        .gi { width: 100%; overflow: hidden; border-radius: 10px; background: #dde5f0; box-shadow: 0 4px 12px rgba(0,0,0,.08); }
        .gi img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .5s ease; }
        .gi:hover img { transform: scale(1.06); }
        .gal-btn { position: absolute; top: 50%; transform: translateY(-50%); z-index: 10; width: 40px; height: 40px; border-radius: 50%; background: rgba(255,255,255,.95); border: 1px solid rgba(0,0,0,.1); cursor: pointer; display: flex; align-items: center; justify-content: center; color: #0d62ac; box-shadow: 0 4px 16px rgba(0,0,0,.13); transition: all .25s; }
        .gal-btn:hover { background: #0d62ac; color: white; box-shadow: 0 8px 24px rgba(13,98,172,.3); }
      `}</style>

      <div className="gal-outer">
        <div className="gal-track" style={{ transform: `translateX(-${safePage * 100}%)` }}>
          {pages.map((page, pi) => (
            <div key={pi} className="gal-slide">
              {isMobile ? (
                <div className="gal-grid-mobile">
                  {[0, 1, 2].map(ii => (
                    page[ii] ? (
                      <div key={ii} className={`cell-${ii}`}>
                        <div className="gi">
                          <img src={page[ii]} alt={`Gallery ${pi * PER_PAGE + ii + 1}`} loading="lazy" />
                        </div>
                      </div>
                    ) : null
                  ))}
                </div>
              ) : (
                <div className="gal-grid-desktop">
                  {[0, 1, 2, 3, 4].map(ii => (
                    page[ii] ? (
                      <div key={ii} className={`cell-${ii}`}>
                        <div className="gi">
                          <img src={page[ii]} alt={`Gallery ${pi * PER_PAGE + ii + 1}`} loading="lazy" />
                        </div>
                      </div>
                    ) : null
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <button className="gal-btn" style={{ left: 10 }} onClick={() => nav(-1)} aria-label="Previous"><ChevronLeft size={18} /></button>
      <button className="gal-btn" style={{ right: 10 }} onClick={() => nav(1)} aria-label="Next"><ChevronRight size={18} /></button>

      <div style={{ display: "flex", gap: 6, justifyContent: "center", marginTop: 20, alignItems: "center" }}>
        {pages.map((_, i) => (
          <button key={i} onClick={() => { goTo(i); resetAuto(); }} aria-label={`Page ${i + 1}`}
            style={{ height: 7, borderRadius: 999, border: "none", cursor: "pointer", transition: "all .4s", padding: 0, width: i === safePage ? 24 : 7, background: i === safePage ? "#a6c64c" : "rgba(13,98,172,.2)" }} />
        ))}
      </div>

      <div style={{ textAlign: "center", fontSize: 11, color: "#aaa", marginTop: 8, letterSpacing: "0.12em" }}>
        {safePage * PER_PAGE + 1}–{Math.min((safePage + 1) * PER_PAGE, galleryImgs.length)} of {galleryImgs.length} photos
      </div>
    </div>
  );
}

// ── CATALOGUE SECTION ──
function CatalogueSection() {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [downloadingIdx, setDownloadingIdx] = useState(null);
  const [doneIdx, setDoneIdx] = useState(null);
  const [errorIdx, setErrorIdx] = useState(null);

  const handleDownload = async (cat, i) => {
    setDownloadingIdx(i); setErrorIdx(null); setDoneIdx(null);
    try {
      const res = await fetch(cat.file);
      if (!res.ok) throw new Error("File not found");
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = cat.filename;
      document.body.appendChild(a); a.click(); a.remove();
      window.URL.revokeObjectURL(url);
      setDoneIdx(i); setTimeout(() => setDoneIdx(null), 3500);
    } catch { setErrorIdx(i); setTimeout(() => setErrorIdx(null), 3500); }
    finally { setDownloadingIdx(null); }
  };

  const getBtnStyle = (i, cat) => {
    const isHov = hoveredIdx === i, isDone = doneIdx === i, isErr = errorIdx === i, isLoad = downloadingIdx === i;
    let bg = "rgba(255,255,255,.08)", color = "rgba(255,255,255,.7)", border = "1px solid rgba(255,255,255,.12)", shadow = "none";
    if (isDone) { bg = "linear-gradient(135deg,#1a7f3c,#a6c64c)"; color = "white"; border = "none"; shadow = "0 8px 28px rgba(26,127,60,.45)"; }
    else if (isErr) { bg = "linear-gradient(135deg,#c53030,#e53e3e)"; color = "white"; border = "none"; shadow = "0 8px 28px rgba(197,48,48,.45)"; }
    else if (isLoad) { bg = `linear-gradient(135deg,${cat.color}aa,${cat.accent}aa)`; color = "white"; border = "none"; }
    else if (isHov) { bg = `linear-gradient(135deg,${cat.color},${cat.accent})`; color = "white"; border = "none"; shadow = `0 8px 28px ${cat.color}55`; }
    return { display: "flex", alignItems: "center", justifyContent: "center", gap: 9, padding: "13px 20px", borderRadius: 12, border, fontWeight: 600, fontSize: 13, letterSpacing: "0.04em", cursor: isLoad ? "wait" : "pointer", background: bg, color, boxShadow: shadow, transition: "all .4s cubic-bezier(.16,1,.3,1)", width: "100%", fontFamily: "inherit" };
  };

  const getBtnContent = (i) => {
    if (downloadingIdx === i) return (<><span style={{ display: "inline-block", animation: "cat-spin 0.8s linear infinite" }}><Download size={15} /></span>Downloading...</>);
    if (doneIdx === i) return (<><span>✓</span>Downloaded!</>);
    if (errorIdx === i) return (<><span>✕</span>Failed — Retry?</>);
    return (<><Download size={15} />Download PDF</>);
  };

  return (
    <section id="catalogues" style={{ padding: "80px 20px", background: "linear-gradient(135deg,#0a1628 0%,#0d1f3c 60%,#071020 100%)", position: "relative", overflow: "hidden" }}>
      <style>{`@keyframes cat-spin{to{transform:rotate(360deg)}}`}</style>
      <div style={{ position: "absolute", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle,rgba(6,165,217,.12) 0%,transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -80, left: -80, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle,rgba(166,198,76,.08) 0%,transparent 70%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 10 }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 18px", borderRadius: 999, fontSize: 11, fontWeight: 600, letterSpacing: "0.22em", textTransform: "uppercase", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.1)", color: "rgba(255,255,255,.7)", marginBottom: 20 }}>✦ Free Downloads</div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(2rem,5vw,3.8rem)", fontWeight: 300, color: "white", marginBottom: 16, lineHeight: 1.15 }}>
            Download Our
            <span style={{ display: "block", fontStyle: "italic", fontWeight: 600, color: "#a6c64c", fontFamily: "'Playfair Display',serif" }}>Product Catalogues</span>
          </h2>
          <div style={{ height: 3, background: "linear-gradient(90deg,#a6c64c,#06a5d9)", borderRadius: 9, width: 64, margin: "0 auto 20px" }} />
          <p style={{ color: "rgba(255,255,255,.5)", maxWidth: 500, margin: "0 auto", fontWeight: 300, fontSize: "0.95rem", lineHeight: 1.75 }}>Explore our complete product range. Download any catalogue for detailed specifications, finishes &amp; pricing.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
          {catalogues.map((cat, i) => (
            <div key={i} onMouseEnter={() => setHoveredIdx(i)} onMouseLeave={() => setHoveredIdx(null)}
              style={{ borderRadius: 20, background: hoveredIdx === i ? "rgba(255,255,255,.10)" : "rgba(255,255,255,.05)", border: hoveredIdx === i ? "1px solid rgba(255,255,255,.18)" : "1px solid rgba(255,255,255,.08)", padding: "32px 28px", transition: "all .4s cubic-bezier(.16,1,.3,1)", transform: hoveredIdx === i ? "translateY(-6px)" : "translateY(0)", boxShadow: hoveredIdx === i ? "0 24px 60px rgba(0,0,0,.35)" : "0 4px 20px rgba(0,0,0,.2)", display: "flex", flexDirection: "column", gap: 0 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
                <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", padding: "4px 12px", borderRadius: 999, background: `${cat.accent}22`, border: `1px solid ${cat.accent}44`, color: cat.accent }}>{cat.tag}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <FileText size={14} style={{ color: "rgba(255,255,255,.3)", flexShrink: 0 }} />
                <span style={{ fontSize: 11, color: "rgba(255,255,255,.3)", fontWeight: 400, fontFamily: "monospace", letterSpacing: "0.05em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{cat.filename}</span>
              </div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.25rem", fontWeight: 500, color: "white", marginBottom: 10, lineHeight: 1.3 }}>{cat.title}</h3>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,.5)", lineHeight: 1.75, fontWeight: 300, marginBottom: 28, flex: 1 }}>{cat.desc}</p>
              <div style={{ height: 1, background: "rgba(255,255,255,.07)", marginBottom: 22 }} />
              <button onClick={() => handleDownload(cat, i)} disabled={downloadingIdx === i} style={getBtnStyle(i, cat)}>{getBtnContent(i)}</button>
              {doneIdx === i && <p style={{ textAlign: "center", fontSize: 11, color: "#a6c64c", marginTop: 10, fontWeight: 500 }}>✓ Check your Downloads folder</p>}
              {errorIdx === i && <p style={{ textAlign: "center", fontSize: 11, color: "#fc8181", marginTop: 10, fontWeight: 500 }}>File not found. Please contact us.</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function RamaHomeDecor1() {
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
        .light-nav{background:#ffffff;box-shadow:0 1px 0 rgba(0,0,0,.08),0 4px 20px rgba(0,0,0,.06)}
        .navlk{position:relative}
        .navlk::after{content:'';position:absolute;bottom:-4px;left:0;width:0;height:2px;background:#a6c64c;transition:width .3s;border-radius:9px}
        .navlk:hover::after,.navlk.active::after{width:100%}
        .navlk:hover{color:#0d62ac!important}
        .limebar{height:3px;background:linear-gradient(90deg,#a6c64c,#06a5d9);border-radius:9px}
        .badge{background:linear-gradient(135deg,rgba(13,98,172,.07),rgba(6,165,217,.06));border:1px solid rgba(13,98,172,.18)}
        .gtext{background:linear-gradient(135deg,#0d62ac,#06a5d9);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
        .glass{background:rgba(255,255,255,.08);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.18)}
        .svring{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,rgba(13,98,172,.08),rgba(6,165,217,.06));border:1.5px solid rgba(13,98,172,.12);transition:all .35s;color:#0d62ac}
        .svc:hover .svring{background:linear-gradient(135deg,#0d62ac,#06a5d9);border-color:transparent;color:white}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#f1f5f9}
        ::-webkit-scrollbar-thumb{background:linear-gradient(#0d62ac,#06a5d9);border-radius:9px}
        .lg-flex{display:none!important}
        .mobile-menu-btn{display:flex!important}
        @media(min-width:1024px){.lg-flex{display:flex!important}.mobile-menu-btn{display:none!important}}
        .md-grid-4{grid-template-columns:repeat(2,1fr)}
        @media(min-width:768px){.md-grid-4{grid-template-columns:repeat(4,1fr)!important}}
        .about-grid{grid-template-columns:1fr}
        @media(min-width:1024px){.about-grid{grid-template-columns:1fr 1fr!important}}
        .svc-grid{grid-template-columns:1fr}
        @media(min-width:640px){.svc-grid{grid-template-columns:repeat(2,1fr)!important}}
        @media(min-width:1024px){.svc-grid{grid-template-columns:repeat(3,1fr)!important}}
        .testi-section{padding:60px 16px}
        @media(min-width:768px){.testi-section{padding:80px 20px!important}}
        .testi-grid{grid-template-columns:1fr!important;gap:24px}
        @media(min-width:1024px){.testi-grid{grid-template-columns:220px 1fr!important;gap:32px!important}}
        .testi-sidebar{display:flex!important;flex-direction:row!important;gap:8px!important;overflow-x:auto!important;overflow-y:hidden!important;padding-bottom:8px!important;-webkit-overflow-scrolling:touch;scrollbar-width:none}
        .testi-sidebar::-webkit-scrollbar{display:none}
        @media(min-width:1024px){.testi-sidebar{flex-direction:column!important;overflow-x:hidden!important;overflow-y:visible!important;padding-bottom:0!important}}
        .testi-btn{flex-shrink:0;min-width:140px;max-width:160px}
        @media(min-width:1024px){.testi-btn{min-width:unset!important;max-width:unset!important;width:100%!important}}
        .testi-card{padding:24px!important}
        @media(min-width:640px){.testi-card{padding:36px!important}}
        @media(min-width:1024px){.testi-card{padding:48px!important}}
        .contact-section{padding:60px 16px!important}
        @media(min-width:640px){.contact-section{padding:80px 24px!important}}
        @media(min-width:1024px){.contact-section{padding:80px 20px!important}}
        .contact-grid{grid-template-columns:1fr!important;gap:40px}
        @media(min-width:1024px){.contact-grid{grid-template-columns:1fr 1fr!important;gap:56px!important}}
        .contact-card{padding:24px!important;border-radius:20px!important}
        @media(min-width:640px){.contact-card{padding:36px!important}}
        @media(min-width:1024px){.contact-card{padding:44px!important}}
        .person-card{padding:12px!important;border-radius:14px!important}
        .person-name{font-size:12px!important;white-space:normal!important}
        @media(min-width:480px){.person-name{font-size:13px!important;white-space:nowrap!important}}
        .footer-grid{grid-template-columns:1fr}
        @media(min-width:768px){.footer-grid{grid-template-columns:2fr 1fr 1fr!important}}
        .about-feat-item{display:flex;align-items:flex-start;gap:12px;padding:14px 16px;border-radius:12px;background:#f8faff;border:1px solid rgba(13,98,172,.08);transition:all .3s}
        .about-feat-item:hover{background:#eef4ff;border-color:rgba(13,98,172,.18);transform:translateX(4px)}
        .about-pill{display:inline-flex;align-items:center;gap:6px;background:linear-gradient(135deg,rgba(166,198,76,.12),rgba(6,165,217,.08));border:1px solid rgba(166,198,76,.3);color:#0d62ac;padding:5px 14px;border-radius:999px;font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;margin-bottom:18px}
        .about-visual-card{position:relative;border-radius:20px;overflow:hidden;box-shadow:0 20px 60px rgba(13,98,172,.14)}
        .about-stats-bar{position:absolute;bottom:0;left:0;right:0;background:rgba(255,255,255,.96);backdrop-filter:blur(10px);display:flex;padding:16px 20px;gap:20px;border-top:1px solid rgba(13,98,172,.08)}
        .cta-btns{flex-direction:column;align-items:center}
        @media(min-width:480px){.cta-btns{flex-direction:row!important}}
        .about-img-wrap{display:none}
        @media(min-width:640px){.about-img-wrap{display:block!important}}
        .logo-wrap{width:200px!important;height:46px!important}
        @media(min-width:640px){.logo-wrap{width:240px!important;height:52px!important}}
        @media(min-width:1024px){.logo-wrap{width:280px!important;height:60px!important}}

        /* ── HERO — white bg, dark text, reduced height ── */
        .hero-section{
          position:relative;
          width:100%;
          min-height:70vh;
          display:flex;
          align-items:center;
          overflow:hidden;
          background:#ffffff;
        }
        @media(min-width:768px){
          .hero-section{ min-height:75vh; }
        }

        .hero-bg-full{
          position:absolute;
          inset:0;
          width:100%;
          height:100%;
          object-fit:cover;
          object-position:center center;
          z-index:0;
          display:block;
        }

        /* NO overlay */

        .hero-left{
          position:relative;
          z-index:10;
          display:flex;
          flex-direction:column;
          justify-content:center;
          width:100%;
          padding:100px 24px 70px;
          max-width:100%;
        }
        @media(min-width:640px){
          .hero-left{ padding:110px 48px 80px; max-width:660px; }
        }
        @media(min-width:1024px){
          .hero-left{ padding:120px 0 90px 80px; max-width:700px; }
        }
        @media(min-width:1280px){
          .hero-left{ padding:120px 0 90px clamp(80px,8vw,140px); }
        }

        .hero-right{ display:none; }
        .hero-mobile-bg{ display:none; }
        .hero-mobile-overlay{ display:none; }

        .heroh1{font-size:clamp(2rem,4.5vw,4.2rem)!important;line-height:1.08!important}
        .hero-btns{flex-direction:column;align-items:stretch}
        @media(min-width:480px){.hero-btns{flex-direction:row!important;align-items:center!important}}

        /* Badge — dark text on white bg */
        .hero-badge{
          display:inline-flex;align-items:center;gap:8px;padding:6px 16px;
          border-radius:999px;font-size:11px;font-weight:700;letter-spacing:0.18em;
          text-transform:uppercase;color:#5a8a00;margin-bottom:22px;
          background:rgba(90,138,0,0.08);border:1px solid rgba(90,138,0,0.3);
          width:fit-content;
        }

        .hero-scroll-cue{
          position:absolute;bottom:24px;left:clamp(24px,5vw,80px);
          display:flex;flex-direction:column;align-items:center;gap:8px;
          color:rgba(13,98,172,.5);font-size:10px;letter-spacing:0.2em;
          text-transform:uppercase;z-index:10;
        }
        @keyframes scrollcueDark{0%{top:0}100%{top:100%}}

        /* Dark outline button for white bg hero */
        .hero-outline-btn{
          padding:13px 26px;border-radius:999px;color:#0d62ac;font-weight:600;
          font-size:14px;letter-spacing:0.04em;border:1.5px solid #0d62ac;
          cursor:pointer;display:flex;align-items:center;gap:8px;
          background:transparent;transition:all .3s;white-space:nowrap;
        }
        .hero-outline-btn:hover{background:#0d62ac;color:white;}

        /* Stats divider on white bg */
        .hero-stats-divider{
          border-top:1px solid rgba(13,98,172,.12);
        }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav className="light-nav" style={{ position: "fixed", top: 0, width: "100%", zIndex: 50, transition: "all .4s", padding: scrolled ? "4px 0" : "8px 0", borderBottom: "1px solid rgba(13,98,172,.1)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => scrollTo("home")} style={{ display: "flex", alignItems: "center", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
            <div className="logo-wrap" style={{ overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "flex-start" }}>
              <img src="/logo3.png" alt="Rama Home Decor Logo"
                onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
                style={{ width: "100%", height: "100%", objectFit: "contain" }} />
              <div style={{ display: "none", flexDirection: "column", alignItems: "flex-start" }}>
                <span style={{ color: "#0d62ac", fontWeight: 800, fontSize: "clamp(14px,2.5vw,20px)", fontFamily: "'Playfair Display',serif", letterSpacing: "0.05em" }}>Rama Home Decor<sup style={{ fontSize: "0.55em", color: "#a6c64c" }}>®</sup></span>
                <span style={{ color: "#06a5d9", fontWeight: 600, fontSize: "clamp(8px,1.2vw,11px)", letterSpacing: "0.15em", textTransform: "uppercase" }}>INTERIOR & EXTERIOR SOLUTIONS</span>
              </div>
            </div>
          </button>
          <ul className="lg-flex" style={{ listStyle: "none", gap: 28, margin: 0, padding: 0 }}>
            {navLinks.map(l => (
              <li key={l}>
                <button onClick={() => scrollTo(l.toLowerCase())} className="navlk"
                  style={{ background: "none", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 500, letterSpacing: "0.03em", color: "#334155", transition: "color .3s", padding: "4px 0" }}>{l}</button>
              </li>
            ))}
          </ul>
          <div className="lg-flex" style={{ alignItems: "center", gap: 16 }}>
            <a href="tel:+919667091675" style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 500, color: "#0d62ac", textDecoration: "none", padding: "6px 12px", background: "#f0f7ff", borderRadius: 999, border: "1px solid rgba(13,98,172,.15)" }}>
              <Phone size={13} /> +91 96670 91675
            </a>
            <button className="btnp" onClick={() => scrollTo("contact")} style={{ color: "white", fontSize: 13, padding: "10px 22px", borderRadius: 999, fontWeight: 500, border: "none", cursor: "pointer" }}>Get Quote</button>
          </div>
          <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", color: "#0d62ac" }}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        <div style={{ overflow: "hidden", transition: "max-height .4s", maxHeight: menuOpen ? "520px" : "0", background: "#ffffff", boxShadow: menuOpen ? "0 8px 32px rgba(0,0,0,.1)" : "none", borderTop: menuOpen ? "1px solid rgba(13,98,172,.08)" : "none" }}>
          <div style={{ padding: "12px 20px 20px", display: "flex", flexDirection: "column", gap: 4 }}>
            {navLinks.map(l => (
              <button key={l} onClick={() => scrollTo(l.toLowerCase())} style={{ background: "none", border: "none", borderBottom: "1px solid #f1f5f9", padding: "13px 0", textAlign: "left", cursor: "pointer", fontWeight: 500, color: "#334155", fontSize: 15 }}>{l}</button>
            ))}
            <a href="tel:+919667091675" style={{ display: "flex", alignItems: "center", gap: 8, color: "#0d62ac", fontWeight: 500, fontSize: 14, marginTop: 10, textDecoration: "none" }}><Phone size={14} /> +91 96670 91675</a>
            <button className="btnp" onClick={() => scrollTo("contact")} style={{ color: "white", padding: "13px 24px", borderRadius: 999, fontWeight: 500, border: "none", cursor: "pointer", marginTop: 8 }}>Get Free Quote</button>
          </div>
        </div>
      </nav>

      {/* ── HERO — white bg image, dark text ── */}
      <section id="home" className="hero-section">

        {/* Banner image — no overlay */}
        <img src="/banner.png" alt="Rama Home Decor" className="hero-bg-full" />

        {/* Text content — dark colors for white/light bg */}
        <div className="hero-left">

          {/* Badge — dark green on white */}
          <div className={`fu d1 ${heroVis ? "show" : ""} hero-badge`}>
            ✦ Premium Surface Solutions
          </div>

          {/* Heading — dark navy */}
          <h1
            className={`fd heroh1 fu d2 ${heroVis ? "show" : ""}`}
            style={{ fontWeight: 300, lineHeight: 1.08, margin: "0 0 16px", color: "#0a1628" }}
          >
            Premium Interior &amp;<br />Exterior
            <span className="fd" style={{ display: "block", fontStyle: "italic", fontWeight: 700, color: "#0d62ac", marginTop: 2 }}>
              Surface Solutions.
            </span>
          </h1>

          {/* Accent bar */}
          <div className={`fu d2 ${heroVis ? "show" : ""}`}
            style={{ width: 56, height: 3, background: "linear-gradient(90deg,#a6c64c,#06a5d9)", borderRadius: 9, marginBottom: 20 }} />

          {/* Subtext — dark gray */}
          <p className={`fu d3 ${heroVis ? "show" : ""}`}
            style={{ fontSize: "clamp(0.88rem,1.8vw,1.02rem)", color: "#4a5568", fontWeight: 400, maxWidth: 500, margin: "0 0 32px", lineHeight: 1.8 }}>
            Rama Home Decor — WPC &amp; PVC decorative panels, wall cladding, ceiling systems &amp; façade solutions blending aesthetics with superior durability.
          </p>

          {/* Buttons */}
          <div className={`fu d4 ${heroVis ? "show" : ""} hero-btns`}
            style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
            <button className="btnp" onClick={() => scrollTo("collections")}
              style={{ color: "white", padding: "13px 26px", borderRadius: 999, fontWeight: 600, fontSize: 14, letterSpacing: "0.04em", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap" }}>
              Explore Collections <ArrowRight size={16} />
            </button>
            <button className="hero-outline-btn" onClick={() => scrollTo("contact")}>
              <Phone size={14} /> Book Consultation
            </button>
          </div>

     
        </div>

        {/* Scroll cue — dark */}
        <div className="hero-scroll-cue">
          <span>Scroll</span>
          <div style={{ width: 1, height: 36, background: "rgba(13,98,172,.2)", position: "relative", overflow: "hidden" }}>
            <div style={{ width: "100%", height: "50%", background: "#0d62ac", position: "absolute", top: 0, animation: "scrollcueDark 1.5s ease-in-out infinite" }} />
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

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: "90px 20px", background: "white", overflow: "hidden" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gap: 64, alignItems: "center" }} className="about-grid">
          <div style={{ position: "relative" }} className="about-img-wrap">
            <div className="about-visual-card">
              <img src="/wall-panel/wall44.jpeg" alt="About Rama Home Decor" style={{ width: "100%", height: 700, objectFit: "cover", display: "block" }} />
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
          </div>
          <div>
            <div className="about-pill">✦ About Rama Home Decor</div>
            <h2 className="fd" style={{ fontSize: "clamp(2rem,5vw,3.4rem)", fontWeight: 300, lineHeight: 1.18, marginBottom: 8 }}>
              Modern Surface
              <span className="fd" style={{ display: "block", fontStyle: "italic", fontWeight: 600, color: "#0d62ac" }}>Materials</span>
            </h2>
            <div className="limebar" style={{ width: 56, marginBottom: 22 }} />
            <p style={{ color: "#4a5568", lineHeight: 1.85, marginBottom: 14, fontWeight: 300, fontSize: "1rem" }}>
              <strong style={{ color: "#1a202c", fontWeight: 600 }}>Rama Home Decor</strong> is a premium Interior &amp; Exterior solutions brand dedicated to transforming spaces with modern, stylish, and high-performance surface materials. Specializing in <strong style={{ color: "#1a202c", fontWeight: 600 }}>wall panels, flooring, ceiling systems,</strong> and <strong style={{ color: "#1a202c", fontWeight: 600 }}>façade solutions</strong>, Rama Home Decor blends aesthetics with durability.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 32 }}>
              {aboutFeatures.map((f, i) => (
                <div key={i} className="about-feat-item">
                  <span style={{ color: "#a6c64c", flexShrink: 0, marginTop: 1 }}>{f.icon}</span>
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

      {/* ── VIDEO / PHILOSOPHY ── */}
      <section style={{ position: "relative", height: "clamp(340px,55vw,520px)", overflow: "hidden" }}>
        <video autoPlay muted loop playsInline
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }}
          poster="https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1600&q=80">
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "rgba(5,12,28,0.35)" }} />
        <div style={{ position: "absolute", inset: 0, zIndex: 2, background: "radial-gradient(ellipse at center, transparent 20%, rgba(5,12,28,0.25) 100%)" }} />
        <div style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", color: "white", padding: "0 24px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 18px", borderRadius: 999, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,255,255,.8)", marginBottom: 24, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.22)", backdropFilter: "blur(8px)" }}>✦ Our Philosophy</div>
          <blockquote className="fd" style={{ fontSize: "clamp(1.8rem,5vw,3.8rem)", fontWeight: 400, fontStyle: "italic", marginBottom: 18, maxWidth: 720, lineHeight: 1.2, color: "white", textShadow: "0 2px 20px rgba(0,0,0,0.4)" }}>
            "Luxury is in each detail"
          </blockquote>
          <div style={{ width: 48, height: 2, background: "#a6c64c", borderRadius: 9, marginBottom: 16 }} />
          <p style={{ color: "rgba(255,255,255,.6)", fontSize: 13, letterSpacing: "0.2em", fontWeight: 300 }}>— Rama Home Decor</p>
        </div>
      </section>

      {/* ── COLLECTIONS ── */}
      <CollectionsSection />

      {/* ── SERVICES ── */}
      <section id="services" style={{ padding: "80px 20px", background: "white" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="badge" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 999, fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "#0d62ac", marginBottom: 16 }}>✦ What We Offer</div>
            <h2 className="fd" style={{ fontSize: "clamp(2rem,5vw,3.8rem)", fontWeight: 300, marginBottom: 16 }}>
              Premium <span className="fd" style={{ fontStyle: "italic", fontWeight: 600, color: "#0d62ac" }}>Services</span>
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

      {/* ── CATALOGUES ── */}
      <CatalogueSection />

      {/* ── GALLERY ── */}
      <section id="gallery" style={{ padding: "80px 20px", background: "#f8f9fb" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="badge" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 999, fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "#0d62ac", marginBottom: 16 }}>✦ Our Portfolio</div>
            <h2 className="fd" style={{ fontSize: "clamp(2rem,5vw,3.8rem)", fontWeight: 300, marginBottom: 16 }}>
              Design <span className="fd" style={{ fontStyle: "italic", fontWeight: 600, color: "#0d62ac" }}>Gallery</span>
            </h2>
            <div className="limebar" style={{ width: 64, margin: "0 auto" }} />
          </div>
          <GalleryCarousel />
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
              What Our Clients<span className="fd" style={{ display: "block", fontStyle: "italic", fontWeight: 600, color: "#a6c64c" }}>Are Saying</span>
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
                  style={{ width: 52, height: 52, borderRadius: "50%", objectFit: "cover", border: "2.5px solid #a6c64c", flexShrink: 0 }} />
                <div>
                  <div style={{ color: "white", fontWeight: 600, fontSize: 14 }}>{testimonials[tIdx].name}</div>
                  <div style={{ color: "rgba(255,255,255,.45)", fontSize: 12, display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}><MapPin size={11} />{testimonials[tIdx].loc}</div>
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
                  style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid rgba(255,255,255,.2)", background: "none", cursor: "pointer", color: "rgba(255,255,255,.6)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><ChevronLeft size={15} /></button>
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => setTIdx(i)}
                    style={{ height: 7, borderRadius: 999, border: "none", cursor: "pointer", transition: "all .4s", width: i === tIdx ? 24 : 7, background: i === tIdx ? "#a6c64c" : "rgba(255,255,255,.25)", flexShrink: 0 }} />
                ))}
                <button onClick={() => setTIdx(p => (p + 1) % testimonials.length)}
                  style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid rgba(255,255,255,.2)", background: "none", cursor: "pointer", color: "rgba(255,255,255,.6)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><ChevronRight size={15} /></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ position: "relative", padding: "clamp(60px,10vw,120px) 20px", overflow: "hidden" }}>
        <img src="https://images.pexels.com/photos/7045367/pexels-photo-7045367.jpeg" alt="CTA" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(0,0,0,.85) 0%,rgba(13,98,172,.45) 80%)" }} />
        <div style={{ position: "relative", zIndex: 10, textAlign: "center", color: "white", maxWidth: 760, margin: "0 auto" }}>
          <div className="glass" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 18px", borderRadius: 999, fontSize: 11, fontWeight: 600, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,255,255,.78)", marginBottom: 28 }}>✦ Get Started Today</div>
          <h2 className="fd" style={{ fontSize: "clamp(2.2rem,6vw,4.5rem)", fontWeight: 300, lineHeight: 1.1, marginBottom: 24 }}>
            Ready to Transform<br />
            <span className="fd" style={{ fontStyle: "italic", fontWeight: 600, color: "#a6c64c" }}>Your Space?</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,.65)", fontWeight: 300, marginBottom: 40, maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.8, fontSize: "clamp(0.9rem,2vw,1.05rem)" }}>
            Book a free consultation with our expert designers and get a personalized panel solution tailored just for your home or commercial space.
          </p>
          <div className="cta-btns" style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
            <button className="btnp" onClick={() => scrollTo("contact")} style={{ color: "white", padding: "15px 32px", borderRadius: 999, fontWeight: 600, fontSize: 14, border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>Book Free Consultation <ArrowRight size={15} /></button>
            <a href="https://wa.me/919667091675" className="glass" style={{ padding: "15px 32px", borderRadius: 999, color: "white", fontWeight: 500, fontSize: 14, textDecoration: "none", display: "flex", alignItems: "center", gap: 8, border: "1px solid rgba(255,255,255,.2)", transition: "all .3s" }}>
              <FaWhatsapp size={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="contact-section" style={{ background: "#f8f9fb" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid" }} className="contact-grid">
          <div>
            <div className="badge" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 999, fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "#0d62ac", marginBottom: 20 }}>✦ Get In Touch</div>
            <h2 className="fd" style={{ fontSize: "clamp(1.6rem,4vw,3.2rem)", fontWeight: 300, lineHeight: 1.2, marginBottom: 16 }}>
              Let's Create Something<span className="fd" style={{ display: "block", fontStyle: "italic", fontWeight: 600, color: "#0d62ac" }}>Beautiful Together</span>
            </h2>
            <div className="limebar" style={{ width: 64, marginBottom: 28 }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
              {[{ name: "Ram Bilash", role: "BDM", phone: "96670 91675" }, { name: "Archana Negi", role: "Sales Support Manager", phone: "88514 26567" }].map(p => (
                <div key={p.name} className="person-card" style={{ display: "flex", alignItems: "center", gap: 12, background: "white", boxShadow: "0 4px 16px rgba(0,0,0,.05)", border: "1px solid #f0f0f0" }}>
                  <div className="btnp" style={{ width: 40, height: 40, borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{p.name.split(" ").map(w => w[0]).join("")}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="person-name" style={{ fontWeight: 600, color: "#222" }}>{p.name} <span style={{ fontWeight: 400, color: "#aaa" }}>({p.role})</span></div>
                    <a href={`tel:+91${p.phone.replace(/\s/g, "")}`} style={{ display: "flex", alignItems: "center", gap: 5, color: "#0d62ac", fontWeight: 500, fontSize: 12, textDecoration: "none", marginTop: 3 }}><Phone size={11} /> +91 {p.phone}</a>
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
              {[{ icon: <FaInstagram size={15} />, href: "https://instagram.com/rama.homedecor" }, { icon: <FaFacebook size={15} />, href: "#" }, { icon: <FaYoutube size={15} />, href: "#" }, { icon: <FaWhatsapp size={15} />, href: "https://wa.me/919667091675" }].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noreferrer"
                  style={{ width: 40, height: 40, borderRadius: "50%", border: "1px solid #e5e7eb", display: "flex", alignItems: "center", justifyContent: "center", color: "#999", textDecoration: "none", transition: "all .3s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#0d62ac"; e.currentTarget.style.borderColor = "#0d62ac"; e.currentTarget.style.color = "white"; e.currentTarget.style.transform = "scale(1.1)"; }}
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
              {[{ label: "Full Name", ph: "Your full name", type: "text" }, { label: "Email Address", ph: "your@email.com", type: "email" }, { label: "Phone Number", ph: "+91 XXXXX XXXXX", type: "tel" }].map(f => (
                <div key={f.label}>
                  <label style={{ display: "block", fontSize: 10, fontWeight: 600, color: "#bbb", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 6 }}>{f.label}</label>
                  <input type={f.type} placeholder={f.ph} style={{ width: "100%", border: "1px solid #e9ecef", borderRadius: 12, padding: "12px 14px", fontSize: 14, fontWeight: 300, outline: "none", transition: "border .3s", fontFamily: "inherit" }}
                    onFocus={e => e.target.style.borderColor = "#06a5d9"} onBlur={e => e.target.style.borderColor = "#e9ecef"} />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontSize: 10, fontWeight: 600, color: "#bbb", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 6 }}>Service Interested In</label>
                <select style={{ width: "100%", border: "1px solid #e9ecef", borderRadius: 12, padding: "12px 14px", fontSize: 14, color: "#999", fontWeight: 300, outline: "none", background: "white", fontFamily: "inherit" }}>
                  <option>Select a service</option>
                  <option>Wall Panels</option>
                  <option>Ceiling Systems</option>
                  <option>Façade Cladding</option>
                  <option>Flooring &amp; Carpets</option>
                  <option>Wholesale Enquiry</option>
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 10, fontWeight: 600, color: "#bbb", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 6 }}>Message</label>
                <textarea rows={4} placeholder="Tell us about your project..." style={{ width: "100%", border: "1px solid #e9ecef", borderRadius: 12, padding: "12px 14px", fontSize: 14, fontWeight: 300, outline: "none", resize: "none", fontFamily: "inherit", transition: "border .3s" }}
                  onFocus={e => e.target.style.borderColor = "#06a5d9"} onBlur={e => e.target.style.borderColor = "#e9ecef"} />
              </div>
              <button className="btnp" style={{ color: "white", padding: "15px", borderRadius: 14, fontWeight: 600, fontSize: 14, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                Send Message <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#ffffff", color: "#334155", padding: "60px 20px 28px", borderTop: "1px solid #e8eef6" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gap: 40, marginBottom: 48 }} className="footer-grid">
            <div>
              <div style={{ marginBottom: 20 }}>
                <div style={{ width: "clamp(180px,35vw,260px)", height: "clamp(42px,7vw,58px)", display: "flex", alignItems: "center" }}>
                  <img src="/logo3.png" alt="Rama Home Decor" style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
                  <div style={{ display: "none", flexDirection: "column" }}>
                    <span style={{ color: "#0d62ac", fontWeight: 800, fontSize: "clamp(16px,2.5vw,22px)", fontFamily: "'Playfair Display',serif" }}>Rama Home Decor<sup style={{ fontSize: "0.55em", color: "#a6c64c" }}>®</sup></span>
                    <span style={{ color: "#06a5d9", fontWeight: 600, fontSize: "clamp(8px,1.2vw,11px)", letterSpacing: "0.15em", textTransform: "uppercase" }}>INTERIOR & EXTERIOR SOLUTIONS</span>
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
                    onMouseEnter={e => { e.currentTarget.style.background = "#0d62ac"; e.currentTarget.style.borderColor = "#0d62ac"; e.currentTarget.style.color = "white"; e.currentTarget.style.transform = "scale(1.1)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = ""; e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.color = "#94a3b8"; e.currentTarget.style.transform = ""; }}>{icon}</a>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#94a3b8", marginBottom: 20, paddingBottom: 10, borderBottom: "2px solid #e8eef6" }}>Quick Links</h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, padding: 0, margin: 0 }}>
                {navLinks.map(l => (
                  <li key={l}>
                    <button onClick={() => scrollTo(l.toLowerCase())} style={{ background: "none", border: "none", cursor: "pointer", color: "#64748b", fontSize: 14, fontWeight: 400, display: "flex", alignItems: "center", gap: 8, transition: "color .25s", padding: 0 }}
                      onMouseEnter={e => e.currentTarget.style.color = "#0d62ac"} onMouseLeave={e => e.currentTarget.style.color = "#64748b"}>
                      <span style={{ width: 4, height: 4, borderRadius: "50%", background: "#a6c64c", display: "inline-block", flexShrink: 0 }} />{l}
                    </button>
                  </li>
                ))}
                <li>
                  <button onClick={() => scrollTo("catalogues")} style={{ background: "none", border: "none", cursor: "pointer", color: "#64748b", fontSize: 14, fontWeight: 400, display: "flex", alignItems: "center", gap: 8, transition: "color .25s", padding: 0 }}
                    onMouseEnter={e => e.currentTarget.style.color = "#0d62ac"} onMouseLeave={e => e.currentTarget.style.color = "#64748b"}>
                    <span style={{ width: 4, height: 4, borderRadius: "50%", background: "#a6c64c", display: "inline-block", flexShrink: 0 }} />Catalogues
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#94a3b8", marginBottom: 20, paddingBottom: 10, borderBottom: "2px solid #e8eef6" }}>Contact Us</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 11, color: "#64748b", fontSize: 13, fontWeight: 300 }}>
                {[
                  { href: "tel:+919667091675", icon: <Phone size={13} style={{ color: "#06a5d9", flexShrink: 0 }} />, text: "+91 96670 91675" },
                  { href: "tel:+918851426567", icon: <Phone size={13} style={{ color: "#06a5d9", flexShrink: 0 }} />, text: "+91 88514 26567" },
                  { href: "mailto:ramahomedecor575@gmail.com", icon: <Mail size={13} style={{ color: "#06a5d9", flexShrink: 0 }} />, text: "ramahomedecor575@gmail.com" },
                  { href: "https://instagram.com/rama.homedecor", icon: <FaInstagram size={13} style={{ color: "#06a5d9", flexShrink: 0 }} />, text: "@rama.homedecor" },
                ].map((item, i) => (
                  <a key={i} href={item.href} style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", color: "#64748b", transition: "color .25s" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#0d62ac"} onMouseLeave={e => e.currentTarget.style.color = "#64748b"}>
                    {item.icon} {item.text}
                  </a>
                ))}
                <div style={{ borderTop: "1px solid #e8eef6", paddingTop: 10, marginTop: 4, fontSize: 11, color: "#94a3b8" }}>🕐 Mon–Sat: 10AM – 7PM</div>
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid #e8eef6", paddingTop: 24, display: "flex", flexDirection: "column", gap: 6, alignItems: "center", textAlign: "center", color: "#94a3b8", fontSize: 12, fontWeight: 300 }}>
            <div>© 2024 Rama Home Decor. All rights reserved. Serving NCR Since 2016.</div>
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

