import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink, useNavigate, useLocation } from 'react-router-dom';
import AdminLogin from './admin/Login.jsx';
import AdminDashboard from './admin/Dashboard.jsx';
import Products from "./pages/Products";
import PlywoodVarieties from "./pages/PlywoodVarieties";
import about1 from "./assets/about.jpg";
import about2 from "./assets/about2.jpg";
import about3 from "./assets/about3.jpg";
// ---------- UI Helpers ----------
const Container = ({ children }) => (
  <div className="max-w-6xl mx-auto px-4">{children}</div>
);






const Badge = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-3 py-1 text-sm">
    {children}
  </span>
);

const Button = ({ children, className = '', ...props }) => (
  <button
    className={`rounded-2xl px-4 py-2 shadow hover:shadow-md transition font-medium ${className}`}
    {...props}
  >
    {children}
  </button>
);

const Card = ({ children, className = '' }) => (
  <div className={`rounded-2xl border shadow-sm p-4 ${className}`}>{children}</div>
);
const Hero = ({ title, subtitle }) => (
  <div className="bg-green-50 border-b border-green-100">
    <div className="max-w-6xl mx-auto px-4 py-8">
       <h1 className="text-3xl md:text-4xl font-bold text-[#2a4b2f]">{title}</h1>
      {subtitle && <p className="text-gray-700 mt-1">{subtitle}</p>}
    </div>
  </div>
);


// ---------- Navbar ----------
import logo from "./assets/logo.png";
const Navbar = () => {
  const [open, setOpen] = React.useState(false);
  const navLink = ({ isActive }) =>
    `block px-4 py-2 rounded-lg ${isActive ? 'bg-green-800 text-white' : 'text-gray-800 hover:bg-green-100'}`;

  return (
    <header className="sticky top-0 z-40 bg-[#f7f3e8] shadow-md border-b border-[#d8c4a4]">
      <Container>
        <div className="flex items-center justify-between py-3">
          {/* Logo + Brand */}
          <div className="flex items-center gap-3">
            <img src={logo} alt="Logo" className="h-12 w-12 rounded-full border border-[#c9a858]" />
            <div>
              <div className="text-xl font-bold text-[#4a6b3a]">Gumtree Plywood</div>
              <div className="text-xs text-gray-600">Jagadhri, Yamunanagar</div>
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-3">
            <NavLink to="/" className={navLink}>Home</NavLink>
            <NavLink to="/about" className={navLink}>About</NavLink>
            <NavLink to="/products" className={navLink}>Products</NavLink>
            <NavLink to="/contact" className={navLink}>Contact</NavLink>
          </nav>

          {/* Mobile Toggle */}
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded border border-[#6b4e24] text-[#4a6b3a] font-bold">
            {open ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {open && (
          <div className="md:hidden bg-[#f7f3e8] border-t border-[#d8c4a4] pb-3">
            <NavLink to="/" className={navLink} onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/about" className={navLink} onClick={() => setOpen(false)}>About</NavLink>
            <NavLink to="/products" className={navLink} onClick={() => setOpen(false)}>Products</NavLink>
            <NavLink to="/contact" className={navLink} onClick={() => setOpen(false)}>Contact</NavLink>
          </div>
        )}
      </Container>
    </header>
  );
};

// ---------- Footer ----------
const Footer = () => (
  <footer className="mt-16 bg-[#14331d] text-gray-200 border-t-4 border-[#c9a858]">
    <Container>
      <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
        {/* Brand Column */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <img
              src={logo}
              alt="Gumtree Plywood Logo"
              className="h-12 w-12 rounded-full border-2 border-[#c9a858] object-cover"
            />
            <div>
              <div className="text-lg font-bold text-white leading-tight">Gumtree Plywood</div>
              <div className="text-xs text-[#e5c478]">Jagadhri, Yamunanagar</div>
            </div>
          </div>
          <p className="text-gray-300 text-xs leading-relaxed">
            Manufacturer of calibrated Plywood, Seasoned Block Boards &amp; Architectural Flush Doors built for lasting strength.
          </p>
          <span className="inline-block mt-3 text-[11px] font-semibold tracking-wide uppercase px-3 py-1 rounded-full bg-white/10 text-[#f3d488] border border-[#c9a858]/40">
            MR • BWR • BWP • FR Grades
          </span>
        </div>

        {/* Quick Links */}
        <div>
          <div className="font-semibold text-white mb-3 text-base">Quick Links</div>
          <ul className="space-y-2 text-gray-300">
            <li><NavLink to="/" className="hover:text-[#f3d488] transition">Home</NavLink></li>
            <li><NavLink to="/about" className="hover:text-[#f3d488] transition">About Us</NavLink></li>
            <li><NavLink to="/products" className="hover:text-[#f3d488] transition">All Products</NavLink></li>
            <li><NavLink to="/contact" className="hover:text-[#f3d488] transition">Get a Quote</NavLink></li>
          </ul>
        </div>

        {/* Product Categories */}
        <div>
          <div className="font-semibold text-white mb-3 text-base">Our Categories</div>
          <ul className="space-y-2 text-gray-300">
            <li><NavLink to="/products/plywood" className="hover:text-[#f3d488] transition">Plywood (Marine, BWR, FR)</NavLink></li>
            <li><NavLink to="/products/blockboard" className="hover:text-[#f3d488] transition">Block Boards</NavLink></li>
            <li><NavLink to="/products/flush-door" className="hover:text-[#f3d488] transition">Flush Doors</NavLink></li>
          </ul>
        </div>

        {/* Contact & Social Icons */}
        <div>
          <div className="font-semibold text-white mb-3 text-base">Connect With Us</div>
          <div className="space-y-2.5 text-gray-300 text-xs sm:text-sm">
            <a
              href="tel:+918053031325"
              className="flex items-center gap-2.5 hover:text-[#f3d488] transition"
            >
              <span className="w-7 h-7 rounded-lg bg-white/10 grid place-items-center shrink-0">📞</span>
              <span>+91-8053031325</span>
            </a>

            <a
              href="mailto:gumtree.plywoods@gmail.com"
              className="flex items-center gap-2.5 hover:text-[#f3d488] transition break-all"
            >
              <span className="w-7 h-7 rounded-lg bg-white/10 grid place-items-center shrink-0">✉️</span>
              <span>gumtree.plywoods@gmail.com</span>
            </a>

            <div className="flex items-start gap-2.5 text-gray-300">
              <span className="w-7 h-7 rounded-lg bg-white/10 grid place-items-center shrink-0">📍</span>
              <span>Jagadhri, Yamunanagar, Haryana</span>
            </div>
          </div>

          {/* Social Logo Buttons */}
          <div className="mt-4 flex items-center gap-3">
            {/* Instagram Logo */}
            <a
              href="https://www.instagram.com/gumtreeplywood/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white grid place-items-center shadow-md hover:scale-110 transition"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>

            {/* Facebook Logo */}
            <a
              href="https://www.facebook.com/gumtreeplywood/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
              className="w-10 h-10 rounded-xl bg-[#1877f2] text-white grid place-items-center shadow-md hover:scale-110 transition"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.3v8h3.2z" />
              </svg>
            </a>

            {/* WhatsApp Logo */}
            <a
              href="https://wa.me/918053031325"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
              className="w-10 h-10 rounded-xl bg-[#25D366] text-white grid place-items-center shadow-md hover:scale-110 transition"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.5 3.5A11.8 11.8 0 0 0 2.1 17.7L1 23l5.4-1.4A11.8 11.8 0 0 0 20.5 3.5zm-8.5 18a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.2.8.9-3.1-.2-.4a9.8 9.8 0 1 1 7.9 4.3zm5.4-7.3c-.3-.1-1.7-.9-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.4.1-.6l.4-.5.3-.5v-.5c-.1-.2-.7-1.6-.9-2.2-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-white/15 py-5 pb-20 md:pb-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
        <div>© {new Date().getFullYear()} Gumtree Plywood. All rights reserved.</div>
        <div>Crafted in Jagadhri, Yamunanagar • Haryana</div>
      </div>
    </Container>
  </footer>
);
// ---------- Home ----------
const Home = () => {
  const navigate = useNavigate();

  // Slider Images
  const slides = [about1, about2, about3];
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto Slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="bg-gradient-to-b from-green-50 to-white">
        <Container>
          <div className="py-16 grid md:grid-cols-2 gap-8 items-center">

            {/* LEFT TEXT */}
            <div>
              <Badge>Manufacturer • Jagadhri</Badge>
              <h1 className="text-4xl md:text-5xl font-extrabold mt-4 leading-tight text-[#2a4b2f]">
                Premium Plywood, Block Boards & Flush Doors
              </h1>
              <p className="mt-4 text-gray-600">
                Built on trust and craftsmanship. We deliver durable sheets and doors for homes, offices and construction.
              </p>
            </div>

          {/* RIGHT SINGLE VIDEO (Vertical 9:16) */}
<div className="mx-auto w-full max-w-[290px] sm:max-w-[320px] aspect-[9/16] overflow-hidden rounded-3xl shadow-2xl border-2 border-[#c9a858] bg-black">
  <video
    src="https://res.cloudinary.com/df9hmbsiz/video/upload/f_mp4,q_auto:best/v1796908580/074d837d-782f-44e9-8ea8-0b6debace116.mp4"
    autoPlay
    muted
    loop
    playsInline
    className="w-full h-full object-cover"
  />
</div>
          </div>
        </Container>
      </section>
             

      {/* FEATURES SECTION */}
      <section className="py-12  bg-cover bg-center bg-fixed">
        <Container>
          <div className="grid md:grid-cols-3 gap-6">
            {[{
              title: 'MR / BWR / BWP',
              text: 'All major grades available in popular thicknesses with consistent quality.',
            },{
              title: 'Construction Ready',
              text: 'Shuttering ply and Block Boards engineered for strength and stability.',
            },{
              title: 'Fast Dispatch',
              text: 'Yamunanagar hub with reliable logistics and cash-friendly billing.',
            }].map((b,i)=>(
              <div key={i} className="p-6 rounded-xl bg-white/90 border border-[#d5c29e] shadow-md hover:shadow-xl hover:-translate-y-1 transition cursor-pointer">
                <div className="font-bold text-[#2a4b2f] text-lg">{b.title}</div>
                <p className="mt-2 text-gray-700 text-sm">{b.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
};
// ...//about

const About = () => {
  const slides = [about1, about2, about3];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <Hero
        title="About Gumtree Plywood"
        subtitle="Crafted with care. Trusted by dealers across North India."
      />

      <Container>
        <div className="py-12 max-w-3xl">
          <p className="text-gray-700">
            We are a Yamunanagar-based plywood manufacturer...
          </p>

          {/* Slider */}
<div className="mt-6 w-full overflow-hidden rounded-2xl shadow-lg border border-[#d5c29e] relative h-[320px] sm:h-[380px] md:h-[450px] lg:h-[520px]">
            <div
              className="flex transition-transform duration-700"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((src, i) => (
                <img
                  key={i}
                  src={src}
className="w-full h-full object-contain bg-white flex-shrink-0"
                  style={{ minWidth: "100%" }}
                  alt="Factory"
                />
              ))}
            </div>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`w-3 h-3 rounded-full border border-white ${
                    currentSlide === i ? "bg-white" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* ✅ Features Section Added Here */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[{
              title: 'MR / BWR / BWP',
              text: 'All major grades available in popular thicknesses with consistent quality.',
            },{
              title: 'Construction Ready',
              text: 'Shuttering ply and Block Boards engineered for strength and stability.',
            },{
              title: 'Fast Dispatch',
              text: 'Yamunanagar hub with reliable logistics and cash-friendly billing.',
            }].map((b,i)=>(
              <div key={i} className="p-6 rounded-xl bg-white/90 border border-[#d5c29e] shadow-md hover:shadow-xl hover:-translate-y-1 transition cursor-pointer">
                <div className="font-bold text-[#2a4b2f] text-lg">{b.title}</div>
                <p className="mt-2 text-gray-700 text-sm">{b.text}</p>
              </div>
            ))}
          </div>

        </div>
      </Container>
    </>
  );
};


// ---------- Products ----------
const ProductCard = ({ item }) => (
  <Card>
    <div className="aspect-[4/3] bg-gray-100 rounded-xl grid place-items-center text-gray-500">Image</div>
    <div className="mt-3 font-semibold">{item.name}</div>
    <div className="text-gray-600 text-sm">{item.description}</div>
    <div className="mt-2 text-sm">Thicknesses: {item.thicknesses?.join(', ')} mm</div>
  </Card>
);


// ---------- Contact ----------
const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('https://gumtree-backend-u7q8.onrender.com/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed');
      setSent(true);
    } catch (err) {
      setError(err.message);
    }
  };

  if (sent) {
    return (
     
      <Container>
        <div className="py-12 max-w-xl">
          <h2 className="text-3xl font-bold">Thank you!</h2>
          <p className="mt-2 text-gray-700">We have received your message. Our sales team will call you shortly for a cash quote.</p>
        </div>
      </Container>
    
    );
  }
  return (
    <>
      <Hero title="Get a Quote" subtitle="We respond quickly." />
      <Container>
        <div className="py-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold">Get a Quote</h2>
            <p className="text-gray-600 mt-2">
              Share quantities, grade &amp; thickness. We respond quickly.
            </p>
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              {['name', 'email', 'phone'].map((k) => (
                <div key={k}>
                  <label className="block text-sm font-medium capitalize">{k}</label>
                  <input
                    name={k}
                    value={form[k]}
                    onChange={onChange}
                    className="mt-1 w-full rounded-xl border px-3 py-2"
                    placeholder={k === 'phone' ? '+91-' : ''}
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  className="mt-1 w-full rounded-xl border px-3 py-2 h-28"
                  placeholder="I need 50 sheets BWR 18mm in Delhi..."
                />
              </div>
              {error && <div className="text-sm text-red-600">{error}</div>}
              <Button className="bg-green-700 text-white">Send</Button>
            </form>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-full max-w-[290px] sm:max-w-[320px] aspect-[9/16] overflow-hidden rounded-3xl shadow-xl border-2 border-[#c9a858] bg-black">
              <video
                src="https://res.cloudinary.com/df9hmbsiz/video/upload/f_mp4,q_auto:best/v1796908580/074d837d-782f-44e9-8ea8-0b6debace116.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-4 text-sm text-gray-700 text-center">
              Address: Jagadhri, Yamunanagar, Haryana • Phone: +91-8053031325 • Email: gumtree.plywoods@gmail.com
            </div>
          </div>
        </div>
{/* ✅ Add Feature Section Here */}
<div className="mt-12 grid md:grid-cols-3 gap-6">
  {[
    {
      title: 'MR / BWR / FR',
      text: 'All major grades available in popular and eucalyptus thicknesses with consistent quality.',
    },
    {
      title: 'Construction Ready',
      text: 'Block Boards engineered for strength and stability.',
    },
    {
      title: 'Fast Dispatch',
      text: 'Yamunanagar hub with reliable logistics and cash-friendly billing.',
    },
  ].map((b, i) => (
    <div
      key={i}
      className="p-6 rounded-xl bg-white/90 border border-[#d5c29e] shadow-md hover:shadow-xl hover:-translate-y-1 transition cursor-pointer"
    >
      <div className="font-bold text-[#2a4b2f] text-lg">{b.title}</div>
      <p className="mt-2 text-gray-700 text-sm">{b.text}</p>
    </div>
  ))}
</div>

</Container>

    </>
  );
};

// ---------- Chat Widget ----------
const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [msgs, setMsgs] = useState(() => [
    { role: 'bot', text: 'Namaste! How can I help you today?' }
  ]);
  const endRef = useRef(null);

  const sessionId = useMemo(() => {
    const k = 'gumtree_chat_session';
    let id = localStorage.getItem(k);
    if (!id) {
      id = Math.random().toString(36).slice(2);
      localStorage.setItem(k, id);
    }
    return id;
  }, []);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [msgs, open, loading]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setMsgs((m) => [...m, { role: 'user', text }]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('https://gumtree-backend-u7q8.onrender.com/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, text })
      });
      const data = await res.json();
      setMsgs((m) => [...m, { role: 'bot', text: data.reply || 'OK' }]);
    } catch {
      setMsgs((m) => [
        ...m,
        { role: 'bot', text: 'Network issue. Please call +91-8053031325 for instant support.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end">
      {open && (
        <div className="w-[calc(100vw-2rem)] sm:w-96 h-[min(72dvh,28rem)] rounded-2xl border border-[#d5c29e] shadow-2xl bg-white flex flex-col overflow-hidden mb-3">
          {/* Header */}
          <div className="px-4 py-3 bg-green-800 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <div>
                <div className="font-semibold text-sm leading-tight">Chat with Gumtree</div>
                <div className="text-[11px] text-green-100">Jagadhri Support Desk</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center text-lg leading-none"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-3 space-y-2.5 overflow-y-auto bg-[#faf8f3]">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed break-words shadow-sm ${
                  m.role === 'bot'
                    ? 'bg-white text-gray-800 border border-gray-200 rounded-bl-sm'
                    : 'bg-green-700 text-white ml-auto rounded-br-sm'
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading && (
              <div className="max-w-[60%] rounded-2xl px-3.5 py-2 text-xs bg-white text-gray-500 border border-gray-200">
                Typing...
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input Bar */}
          <div className="p-2.5 border-t bg-white flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              className="flex-1 min-w-0 rounded-xl border border-gray-300 px-3 py-2 text-base sm:text-sm focus:outline-none focus:border-green-700"
              placeholder="Ask about price, stock..."
            />
            <Button
              type="button"
              disabled={loading || !input.trim()}
              className="bg-green-700 text-white px-4 py-2 shrink-0 disabled:opacity-50"
              onClick={send}
            >
              Send
            </Button>
          </div>
        </div>
      )}

      <Button
        type="button"
        className="bg-green-800 text-white px-5 py-2.5 rounded-full shadow-lg"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? 'Close Chat' : '💬 Chat'}
      </Button>
    </div>
  );
};
// ---------- App ----------
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};
export default function App() {
    const [quoteOpen, setQuoteOpen] = useState(false);
const [quote, setQuote] = useState({ name:"", city:"", grade:"", qty:"" });

const sendQuoteToWhatsapp = () => {
  const msg = `Hello, I want a price quote:
Name: ${quote.name}
City: ${quote.city}
Grade: ${quote.grade}
Quantity: ${quote.qty} sheets`;
  
  window.open(`https://wa.me/918053031325?text=${encodeURIComponent(msg)}`, "_blank");
  setQuoteOpen(false);
};

  return (
    <BrowserRouter>
            <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
 <Route path="/secure-gumtree-admin-portal-7821"
    element={<AdminLogin onSuccess={() => window.location.assign('/admin/dashboard')} />}
  /><Route
  path="/admin/dashboard"
  element={localStorage.getItem("gumtree_token") ? <AdminDashboard /> : <AdminLogin />}
/><Route path="/products" element={<Products />} />
<Route path="/products/:category" element={<PlywoodVarieties />} />

          </Routes>
        </main>
       <Footer />



{/* ---- Floating Call & WhatsApp Buttons ---- */}
<div className="fixed bottom-20 right-4 flex flex-col gap-2.5 z-40">
  <a href="tel:+918053031325" className="bg-green-700 text-white px-4 py-3 rounded-full shadow-lg hover:bg-green-800 transition flex items-center gap-2">
    📞 Call
  </a>
  <a href="https://wa.me/918053031325" target="_blank" className="bg-green-600 text-white px-4 py-3 rounded-full shadow-lg hover:bg-green-700 transition flex items-center gap-2">
    💬 WhatsApp
  </a>
</div>

{/* ---- Quote Popup ---- */}
{quoteOpen && (
  <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
    <div className="bg-white w-80 p-6 rounded-2xl shadow-xl border border-[#d5c29e]">

      <h3 className="text-xl font-semibold text-[#2a4b2f] mb-3">Get Best Cash Rate</h3>

      {["name","city","grade","qty"].map((field) => (
        <input
          key={field}
          placeholder={
            field === "qty"
              ? "Quantity (Sheets)"
              : field.charAt(0).toUpperCase()+field.slice(1)
          }
          value={quote[field]}
          onChange={(e) => setQuote({...quote, [field]: e.target.value})}
          className="w-full border rounded-xl px-3 py-2 mb-3"
        />
      ))}

      <div className="flex gap-3 mt-4">
        <button
          className="flex-1 bg-gray-200 rounded-xl py-2"
          onClick={() => setQuoteOpen(false)}
        >
          Cancel
        </button>
        <button
          className="flex-1 bg-green-700 text-white rounded-xl py-2"
          onClick={sendQuoteToWhatsapp}
        >
          Send
        </button>
      </div>

    </div>
  </div>
)}

<ChatWidget />


      </div>
    </BrowserRouter>
  );
}

/*
Index bootstrap (client/src/main.jsx):
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
ReactDOM.createRoot(document.getElementById('root')).render(<App />)

Basic CSS (client/src/index.css):
html,body,#root{height:100%}
body{font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,Cantarell,Noto Sans,sans-serif}
*/
