// src/pages/Home.tsx
import React, { useState, useRef, useEffect } from 'react';
import Navbar from '../components/Navbar';

// Grab the video files for the hero slider
import v1 from '../assets/videoes/v1.mp4';
import v2 from '../assets/videoes/v2.mp4';
import v3 from '../assets/videoes/v3.mp4';

const videoList = [v1, v2, v3];

// Temporary static data for the UI
const packages = [
  { title: 'Culture & Cuisine Discovery', location: 'Saudi Arabia', price: '$65.00', tag: 'Solo Tour', img: 'https://images.unsplash.com/photo-1548013146-72479768bada' },
  { title: 'Art, Music & Heritage Tour', location: 'Arab Emirates', price: '$69.00', tag: 'Family Tour', img: 'https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba' },
  { title: 'Eco-Friendly City Ride', location: 'Tokyo, Japan', price: '$120.00', tag: 'Adventure', img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee' },
  { title: 'Swiss Alps Hiking', location: 'Switzerland', price: '$250.00', tag: 'Adventure', img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99' },
  { title: 'Pyramid History Tour', location: 'Cairo, Egypt', price: '$99.00', tag: 'Group Tour', img: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368' },
  { title: 'Santorini Sunset Cruise', location: 'Greece', price: '$150.00', tag: 'Honeymoon', img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff' },
];

const destinations = [
  { name: 'Rome, Italy', tours: '05', img: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5' },
  { name: 'Bangkok, Thailand', tours: '03', img: 'https://images.unsplash.com/photo-1504214208698-ea1919a243c8' },
  { name: 'New York, USA', tours: '01', img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9' },
  { name: 'Budapest, Hungary', tours: '08', img: 'https://images.unsplash.com/photo-1517713982677-4b66332f98de' },
  { name: 'Paris, France', tours: '12', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34' },
];

export default function Home() {
  const [currentVid, setCurrentVid] = useState(0);
  const [activeIdx, setActiveIdx] = useState(2); // Middle card selected by default
  const videoRef = useRef<HTMLVideoElement>(null);

  // Speed up video playback to 2x for a snappier background feel
  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = 2.0;
  }, [currentVid]);

  return (
    <div style={{ backgroundColor: '#fff', width: '100vw', overflowX: 'hidden', fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
      
      {/* Navbar sits fixed on top with a slight blur */}
      <div style={navOverlayStyle}>
        <Navbar />
      </div>

      {/* Hero: Autoplay video background with search overlay */}
      <section style={heroWrapper}>
        <video 
          ref={videoRef} 
          key={videoList[currentVid]} 
          src={videoList[currentVid]} 
          autoPlay muted playsInline 
          onEnded={() => setCurrentVid((p) => (p + 1) % videoList.length)} 
          style={backgroundVideo} 
        />
        <div style={overlay} />
        <div style={contentBox}>
          <p style={miniTitle}>PREMIUM GLOBAL GATEWAYS</p>
          <h1 style={bigHeadline}>Travel Beyond <br /> <span style={{ color: '#00d4ff' }}>Boundaries.</span></h1>
          <div style={searchCard}>
            <div style={searchGrid}>
              <div style={inputContainer}><label style={labelMini}>Location</label><input placeholder="📍 Where to?" style={inputClean} /></div>
              <div style={inputContainer}><label style={labelMini}>Date</label><input type="date" style={inputClean} /></div>
              <div style={inputContainer}><label style={labelMini}>Type</label><select style={inputClean}><option>Solo Tour</option><option>Family</option><option>Adventure</option></select></div>
              <button style={ctaBtn}>SEARCH</button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick brand trust points */}
      <section style={infoSectionWrapper}>
        <div style={infoBarInner}>
          <InfoItem icon="⭐" title="Tripadvisor" text="4.5-star rating" />
          <InfoItem icon="🚫" title="Cancellation" text="Free and easy" />
          <InfoItem icon="🛡️" title="Secure & Safe" text="Trusted payments" />
        </div>
      </section>

      {/* Tour package list */}
      <section style={packageSection}>
        <h2 style={sectionTitle}>Popular Travel Packages</h2>
        <p style={sectionSubText}>A curated list of the most popular travel packages based on different destinations.</p>
        <div style={packageGrid}>
          {packages.map((p, i) => (
            <div key={i} style={card}>
              <div style={{ ...cardImage, backgroundImage: `url(${p.img})` }}><span style={tag}>{p.tag}</span></div>
              <div style={cardBody}>
                <p style={locationText}>📍 {p.location}</p>
                <h3 style={cardTitle}>{p.title}</h3>
                <div style={priceRow}><h4>{p.price}</h4><button style={mapBtn}>🗺️</button></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Booking guide cards */}
      <section style={howItWorksSection}>
        <h2 style={sectionTitle}>How it Works</h2>
        <div style={stepGrid}>
          <StepCard num="01" icon="🌍" title="Select Your Tour" desc="Send us your photos through our secure upload system or email." />
          <StepCard num="02" icon="💳" title="Pay Securely" desc="Fill in your information and complete booking using secure payment gateway." />
          <StepCard num="03" icon="✈️" title="Confirm & Enjoy" desc="Our team will contact you with final tour details and guide information." />
        </div>
      </section>

      {/* Destination Carousel with 3D Y-axis rotation */}
      <section style={destSection}>
        <h2 style={destTitle}>Popular Destinations</h2>
        <div style={carouselContainer}>
          <div style={carouselTrack}>
            {destinations.map((dest, i) => {
              const offset = i - activeIdx;
              return (
                <div key={i} onClick={() => setActiveIdx(i)}
                  style={{
                    ...destCardBase,
                    transform: `translateX(${offset * 110}px) scale(${i === activeIdx ? 1.1 : 0.85}) rotateY(${offset * -30}deg)`,
                    zIndex: 10 - Math.abs(offset),
                    backgroundImage: `url(${dest.img})`,
                    opacity: Math.abs(offset) > 2 ? 0 : 1,
                  }}
                >
                  <div style={destOverlay}><h3>{dest.name}</h3><p>Tours ({dest.tours})</p></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Parallax banner with fixed background attachment */}
      <section style={parallaxSection}>
        <div style={parallaxOverlay} />
        <div style={parallaxContent}>
          <div style={awardBadge}>
            <p style={{ margin: 0, fontSize: '12px' }}>CONDE NAST</p>
            <h3 style={{ margin: '5px 0' }}>Traveler</h3>
            <p style={{ margin: 0, fontSize: '10px' }}>BEST CITY TOUR AWARD</p>
            <h2 style={{ margin: 0 }}>2025</h2>
          </div>
          <h2 style={parallaxTitle}>Best Tour Operator</h2>
          <p style={parallaxSub}>We are proud to have achieved an impressive 4.5-star rating on Tripadvisor, based on hundreds of real traveler reviews.</p>
          <button style={viewAllBtn}>View All Package ↗</button>
        </div>
      </section>

      {/* Animated stats counters triggered on scroll entry */}
      <section style={statsSection}>
        <div style={statsGrid}>
          <StatCounter end={10} suffix="K+" label="Tour Completed" />
          <StatCounter end={4} suffix="+" label="Travel Experience" />
          <StatCounter end={7} suffix="+" label="Happy Traveler" />
          <StatCounter end={43} suffix="%" label="Retention Rate" />
        </div>
      </section>

      {/* Main Footer: Inquiry bar + multi-column links */}
      <footer style={footerStyle}>
        <div style={footerInquiryBar}>
            <div style={inquiryItem}><span>💬</span> <div><strong>To More Inquiry</strong><br/>Don't hesitate Call to GoFly.</div></div>
            <div style={inquiryItem}><span>📞</span> <div><strong>WhatsApp</strong><br/>+91 345 533 865</div></div>
            <div style={inquiryItem}><span>✉️</span> <div><strong>Mail Us</strong><br/>info@example.com</div></div>
            <div style={inquiryItem}><span>☎️</span> <div><strong>Call Us</strong><br/>+91 456 453 345</div></div>
        </div>

        <div style={footerMainContent}>
           <div style={footerCol}>
              <h3 style={{color:'#fff', fontSize: '24px'}}>GoFly <span style={{fontSize:'12px', fontWeight:300}}>Travel.co</span></h3>
              <p style={{fontSize:'14px', lineHeight:'1.6', color:'#aaa', marginTop: '10px'}}>GoFly Travel Agency<br/>Skyline Plaza, 5th Floor, 123 Main Street<br/>Los Angeles, CA 90001, USA</p>
              <div style={{display:'flex', gap:'10px', marginTop:'20px'}}>
                <span style={socialIcon}>f</span><span style={socialIcon}>𝕏</span><span style={socialIcon}>▶</span><span style={socialIcon}>in</span>
              </div>
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Play Store" style={{width:'140px', marginTop:'20px', cursor:'pointer'}} />
           </div>

           <div style={footerCol}>
              <h4 style={footerHeading}>Top Destination</h4>
              <ul style={footerList}>
                <li>Maldives Tour</li><li>Bali, Indonesia Tour</li><li>Thailand Tour</li><li>Philippines Tour</li><li>Switzerland Tour</li>
              </ul>
           </div>

           <div style={footerCol}>
              <h4 style={footerHeading}>Popular Search</h4>
              <ul style={footerList}>
                <li>Adventure</li><li>Hiking & Stiking</li><li>Holiday Packages</li><li>Last-Minute Deals</li><li>Desert Safari</li>
              </ul>
           </div>

           <div style={footerCol}>
              <h4 style={footerHeading}>Resources</h4>
              <ul style={footerList}>
                <li>About GoFly</li><li>Health & Safety</li><li>Visa Processing</li><li>Travel Inspirations</li><li>Terms & Condition</li>
              </ul>
           </div>
        </div>

        <div style={footerCopyright}>
          <p>Copyright 2025 <strong>Sosang Tamang</strong> | All Right Reserved.</p>
          <div style={{display:'flex', gap:'15px', alignItems:'center'}}>
            <span style={{fontSize:'12px'}}>Accepted Payment Methods :</span>
            <div style={{display:'flex', gap:'8px'}}>
               <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" height="20" alt="MC"/>
               <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" height="15" alt="Visa"/>
               <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" height="20" alt="Paypal"/>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- HELPER COMPONENTS ---

function StepCard({ num, icon, title, desc }: { num: string; icon: string; title: string; desc: string }) {
  return (
    <div style={stepCardStyle}>
      <div style={stepIconCircle}>
        <div style={stepNumberBadge}>{num}</div>
        <span style={{fontSize:'35px'}}>{icon}</span>
      </div>
      <h3 style={{fontSize:'22px', margin:'15px 0', color: '#042d60'}}>{title}</h3>
      <p style={{color:'#666', fontSize:'14px', lineHeight:'1.7'}}>{desc}</p>
    </div>
  );
}

// Stat counter with IntersectionObserver to only run when visible
function StatCounter({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        let start = 0;
        const timer = setInterval(() => {
          start += end / 60;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else { setCount(Math.floor(start)); }
        }, 30);
      }
    }, { threshold: 0.1 });
    if (countRef.current) observer.observe(countRef.current);
    return () => observer.disconnect();
  }, [end]);
  return (
    <div ref={countRef} style={{ textAlign: 'center' }}>
      <h2 style={{ fontSize: '3.5rem', margin: 0, color: '#042d60', fontWeight: 800 }}>{count}{suffix}</h2>
      <p style={{ color: '#666', fontWeight: 600, marginTop: '5px' }}>{label}</p>
    </div>
  );
}

function InfoItem({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
      <div style={{ fontSize: '35px' }}>{icon}</div>
      <div style={{ textAlign: 'left' }}>
        <h4 style={{ margin: 0 }}>{title}</h4>
        <p style={{ margin: 0, opacity: 0.8, fontSize: '14px' }}>{text}</p>
      </div>
    </div>
  );
}

// --- STYLES ---
const navOverlayStyle: React.CSSProperties = { position: 'fixed', top: 0, width: '100%', zIndex: 1000, backdropFilter: 'blur(10px)', background: 'rgba(255,255,255,0.1)' };
const heroWrapper: React.CSSProperties = { height: '100vh', width: '100vw', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' };
const backgroundVideo: React.CSSProperties = { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' };
const overlay: React.CSSProperties = { position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)' };
const contentBox: React.CSSProperties = { position: 'relative', zIndex: 2, textAlign: 'center', color: '#fff', width: '100%', maxWidth: '1000px' };
const miniTitle: React.CSSProperties = { letterSpacing: '5px', fontSize: '13px', fontWeight: 600 };
const bigHeadline: React.CSSProperties = { fontSize: 'clamp(3rem, 7vw, 5.5rem)', fontWeight: 900, margin: '20px 0', lineHeight: 1.1 };
const searchCard: React.CSSProperties = { background: '#fff', padding: '30px', borderRadius: '24px', color: '#333', boxShadow: '0 20px 50px rgba(0,0,0,0.15)' };
const searchGrid: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px' };
const inputContainer: React.CSSProperties = { textAlign: 'left', borderRight: '1px solid #eee', paddingRight: '10px' };
const labelMini: React.CSSProperties = { fontSize: '10px', fontWeight: 800, color: '#999', textTransform: 'uppercase' };
const inputClean: React.CSSProperties = { border: 'none', width: '100%', outline: 'none', padding: '8px 0', fontWeight: 600 };
const ctaBtn: React.CSSProperties = { background: '#007bff', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: 800, padding: '15px', cursor: 'pointer' };
const infoSectionWrapper: React.CSSProperties = { padding: '80px 0', display: 'flex', justifyContent: 'center' };
const infoBarInner: React.CSSProperties = { background: '#007bff', padding: '45px 60px', borderRadius: '30px', width: '90%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', color: '#fff' };
const packageSection: React.CSSProperties = { padding: '40px 20px', textAlign: 'center' };
const sectionTitle: React.CSSProperties = { fontSize: '3rem', fontWeight: 800, color: '#042d60' };
const sectionSubText: React.CSSProperties = { color: '#666', marginBottom: '60px' };
const packageGrid: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px', maxWidth: '1400px', margin: 'auto' };
const card: React.CSSProperties = { background: '#fff', borderRadius: '30px', overflow: 'hidden', boxShadow: '0 15px 35px rgba(0,0,0,0.06)' };
const cardImage: React.CSSProperties = { height: '280px', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' };
const tag: React.CSSProperties = { position: 'absolute', top: '20px', right: '20px', background: '#ff9f00', color: '#fff', padding: '6px 16px', borderRadius: '20px', fontSize: '11px', fontWeight: 700 };
const cardBody: React.CSSProperties = { padding: '30px', textAlign: 'left' };
const locationText: React.CSSProperties = { color: '#007bff', fontSize: '14px', fontWeight: 600 };
const cardTitle: React.CSSProperties = { fontSize: '22px', fontWeight: 800, margin: '12px 0', color: '#042d60' };
const priceRow: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #f0f0f0', marginTop: '20px', paddingTop: '20px' };
const mapBtn: React.CSSProperties = { background: '#f0f7ff', borderRadius: '50%', border: 'none', padding: '12px', cursor: 'pointer' };
const howItWorksSection: React.CSSProperties = { padding: '120px 20px', textAlign: 'center', background: '#f8faff' };
const stepGrid: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', maxWidth: '1200px', margin: 'auto' };
const stepCardStyle: React.CSSProperties = { padding: '50px 30px', borderRadius: '30px', background: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' };
const stepIconCircle: React.CSSProperties = { width: '90px', height: '90px', borderRadius: '50%', background: '#f0f7ff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', position: 'relative' };
const stepNumberBadge: React.CSSProperties = { position: 'absolute', top: -5, right: -5, background: '#007bff', color: '#fff', width: '30px', height: '30px', borderRadius: '50%', fontSize: '12px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' };
const destSection: React.CSSProperties = { padding: '100px 0', textAlign: 'center', perspective: '1200px' };
const destTitle: React.CSSProperties = { fontSize: '3rem', fontWeight: 800, marginBottom: '60px', color: '#042d60' };
const carouselContainer: React.CSSProperties = { position: 'relative', height: '450px', display: 'flex', justifyContent: 'center' };
const carouselTrack: React.CSSProperties = { position: 'relative', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' };
const destCardBase: React.CSSProperties = { position: 'absolute', width: '300px', height: '420px', borderRadius: '30px', backgroundSize: 'cover', backgroundPosition: 'center', transition: 'all 0.8s cubic-bezier(0.2, 1, 0.3, 1)', display: 'flex', alignItems: 'flex-end', overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.2)' };
const destOverlay: React.CSSProperties = { width: '100%', padding: '50px 25px 25px', background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)', color: '#fff', textAlign: 'left' };
const parallaxSection: React.CSSProperties = { position: 'relative', height: '650px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: '#fff', backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')`, backgroundAttachment: 'fixed', backgroundSize: 'cover', backgroundPosition: 'center' };
const parallaxOverlay: React.CSSProperties = { position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)' };
const parallaxContent: React.CSSProperties = { position: 'relative', zIndex: 2, maxWidth: '850px' };
const parallaxTitle: React.CSSProperties = { fontSize: '4.5rem', fontWeight: 900 };
const parallaxSub: React.CSSProperties = { fontSize: '1.3rem', marginBottom: '40px' };
const awardBadge: React.CSSProperties = { background: '#ffd700', color: '#000', width: '180px', height: '180px', borderRadius: '50%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', margin: '0 auto 30px', fontWeight: 800 };
const viewAllBtn: React.CSSProperties = { background: '#007bff', color: '#fff', padding: '18px 45px', borderRadius: '40px', border: 'none', fontWeight: 800, cursor: 'pointer' };
const statsSection: React.CSSProperties = { padding: '120px 20px', background: '#fff9f0' };
const statsGrid: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '40px', maxWidth: '1200px', margin: 'auto' };
const footerStyle: React.CSSProperties = { background: '#0a0a0a', color: '#fff' };
const footerInquiryBar: React.CSSProperties = { background: '#007bff', padding: '30px 50px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '20px' };
const inquiryItem: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '15px', fontSize: '14px' };
const footerMainContent: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '50px', padding: '80px 60px', borderBottom: '1px solid #222' };
const footerCol: React.CSSProperties = { textAlign: 'left' };
const footerHeading: React.CSSProperties = { fontSize: '18px', marginBottom: '25px', fontWeight: 700 };
const footerList: React.CSSProperties = { listStyle: 'none', padding: 0, color: '#aaa', lineHeight: '2.4', fontSize: '14px' };
const socialIcon: React.CSSProperties = { width: '35px', height: '35px', borderRadius: '50%', border: '1px solid #333', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginRight: '10px' };
const footerCopyright: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', padding: '30px 60px', color: '#777', fontSize: '13px', flexWrap: 'wrap', gap: '20px' };