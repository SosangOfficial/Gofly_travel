// src/components/Navbar.tsx
import React, { useState, useEffect } from 'react';
import logo from '../assets/i1.png';

/**
 * Quick types for the mega menu and country data
 */
interface Country {
  name: string;
  flag: string;
}

interface MenuItem {
  title: string;
  hasSub?: boolean;
  isMega?: boolean;
  items?: string[];
  data?: Record<string, Country[]>;
}

// Banner messages that cycle at the top
const promoMessages = [
  "Enjoy Family Holiday Packages with Flexible Payment Options",
  "One-Click Booking, Upto FLAT 30% Discount of Honeymoon Tours",
  "Explore Kathmandu with our expert local guides!"
];

const Navbar: React.FC = () => {
  const [msgIndex, setMsgIndex] = useState<number>(0);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Auto-rotate the promo banner every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((current) => (current + 1) % promoMessages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Configuration for all nav links and their sub-menus
  const menuItems: MenuItem[] = [
    { 
      title: 'Home', 
      hasSub: true, 
      items: ['Main Home', 'Travel Agency-01', 'Travel Agency-02', 'Travel Agency-03', 'Experience-01', 'City Tour', 'Hotel & Resort'] 
    },
    { 
      title: 'Destinations', 
      isMega: true,
      data: {
        'Africa': [
            { name: 'Senegal', flag: '🇸🇳' }, { name: 'Zimbabwe', flag: '🇿🇼' }, 
            { name: 'Ghana', flag: '🇬🇭' }, { name: 'Morocco', flag: '🇲🇦' }, 
            { name: 'South Africa', flag: '🇿🇦' }, { name: 'Madagascar', flag: '🇲🇬' }
        ],
        'Asia': [
            { name: 'Indonesia', flag: '🇮🇩' }, { name: 'Philippines', flag: '🇵🇭' }, 
            { name: 'Hanoi, Vietnam', flag: '🇻🇳' }, { name: 'Turkey', flag: '🇹🇷' }, 
            { name: 'Singapore', flag: '🇸🇬' }, { name: 'Malaysia', flag: '🇲🇾' }
        ],
        'Europe': [
            { name: 'Greece', flag: '🇬🇷' }, { name: 'United Kingdom', flag: '🇬🇧' }, 
            { name: 'Germany', flag: '🇩🇪' }, { name: 'Portugal', flag: '🇵🇹' }, 
            { name: 'Netherlands', flag: '🇳🇱' }, { name: 'Romania', flag: '🇷🇴' }
        ],
        'Middle East': [
            { name: 'Jordan', flag: '🇯🇴' }, { name: 'Qatar', flag: '🇶🇦' }, 
            { name: 'Oman', flag: '🇴🇲' }, { name: 'Saudi Arabia', flag: '🇸🇦' }, 
            { name: 'Arab Emirates', flag: '🇦🇪' }
        ],
        'North America': [
            { name: 'Mexico', flag: '🇲🇽' }, { name: 'Canada', flag: '🇨🇦' }, 
            { name: 'Jamaica', flag: '🇯🇲' }, { name: 'United States', flag: '🇺🇸' }
        ],
        'Oceania': [
            { name: 'P. New Guinea', flag: '🇵🇬' }, { name: 'Nauru', flag: '🇳🇷' }, 
            { name: 'New Zealand', flag: '🇳🇿' }, { name: 'Palau', flag: '🇵🇼' }, 
            { name: 'Australia', flag: '🇦🇺' }
        ]
      }
    },
    { title: 'Travel Package', hasSub: true, items: ['Travel Package Style 01', 'Travel Package Style 02', 'Travel Package Details'] },
    { title: 'Visa', hasSub: true, items: ['Visa Package', 'Visa Package Details'] },
    { title: 'Pages', hasSub: true, items: ['About GoFly', 'Destination', 'Experience', 'Hotel', 'Travel Inspiration', 'Guider', 'Shop', 'FAQ', '404'] },
    { title: 'Contact' }
  ];

  return (
    <header style={{ position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 1000, fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
      
      {/* Top Banner - Blue bar with cycling deals */}
      <div style={promoBarStyle}>
        <span style={arrowBtn}>‹</span> 
        <span>{promoMessages[msgIndex]}</span> 
        <span style={arrowBtn}>›</span>
      </div>

      {/* Main Navbar Area */}
      <nav style={mainNavStyle}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img src={logo} alt="GoFly Logo" style={{ width: '130px', cursor: 'pointer' }} />
        </div>

        {/* Center Links - Dropdowns trigger on hover */}
        <ul style={navLinksWrapper}>
          {menuItems.map((menu) => (
            <li 
              key={menu.title} 
              onMouseEnter={() => setActiveDropdown(menu.title)}
              onMouseLeave={() => setActiveDropdown(null)}
              style={{ position: 'relative', padding: '25px 0' }}
            >
              <a href={`#${menu.title.toLowerCase().replace(/\s+/g, '-')}`} style={navLinkStyle}>
                {menu.title} { (menu.hasSub || menu.isMega) && <span style={{fontSize:'10px', marginLeft:'4px'}}>▼</span> }
              </a>

              {/* Basic Single Column Dropdown */}
              {activeDropdown === menu.title && menu.hasSub && menu.items && (
                <ul style={dropdownStyle}>
                  {menu.items.map(sub => (
                    <li key={sub} style={dropdownItemStyle}>{sub}</li>
                  ))}
                </ul>
              )}

              {/* Large Mega Menu for Destinations */}
              {activeDropdown === menu.title && menu.isMega && menu.data && (
                <div style={megaMenuStyle}>
                  {Object.entries(menu.data).map(([region, countries]) => (
                    <div key={region} style={{ minWidth: '140px' }}>
                      <h4 style={megaTitleStyle}>{region}</h4>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {countries.map((c: Country) => (
                          <li key={c.name} style={megaItemStyle}>
                            <span style={{ marginRight: '10px', fontSize: '16px' }}>{c.flag}</span>
                            {c.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Right Actions - Support, Search, and Account */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '25px', marginLeft: 'auto' }}>
          
          {/* Support Phone Number */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={iconCircle}>📞</div>
            <div style={{ lineHeight: '1.2' }}>
              <p style={{ margin: 0, fontSize: '11px', color: '#777', fontWeight: 600 }}>Need Help?</p>
              <p style={{ margin: 0, fontWeight: 800, color: '#042d60', fontSize: '15px' }}>+91 345 533 865</p>
            </div>
          </div>

          <div style={iconCircle}>🔍</div>

          <button style={loginBtn}>
            <span style={{ fontSize: '16px' }}>👤</span> Login
          </button>
        </div>
      </nav>
    </header>
  );
};

// --- STYLES (Keep them at the bottom for better readability) ---

const promoBarStyle: React.CSSProperties = { backgroundColor: '#007bff', color: 'white', textAlign: 'center', padding: '10px 0', fontSize: '13px', fontWeight: '600', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px' };
const arrowBtn: React.CSSProperties = { cursor: 'pointer', background: 'rgba(255,255,255,0.2)', width: '24px', height: '24px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' };
const mainNavStyle: React.CSSProperties = { display: 'flex', alignItems: 'center', padding: '0 50px', backgroundColor: 'white', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', height: '80px' };
const navLinksWrapper: React.CSSProperties = { display: 'flex', listStyle: 'none', gap: '30px', margin: '0 0 0 50px', padding: 0 };
const navLinkStyle: React.CSSProperties = { textDecoration: 'none', color: '#042d60', fontWeight: '700', fontSize: '15px', display: 'flex', alignItems: 'center' };
const dropdownStyle: React.CSSProperties = { position: 'absolute', top: '100%', left: 0, backgroundColor: 'white', minWidth: '240px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', borderRadius: '0 0 12px 12px', padding: '15px 0', listStyle: 'none', borderTop: '3px solid #007bff' };
const dropdownItemStyle: React.CSSProperties = { padding: '10px 25px', fontSize: '14px', color: '#333', fontWeight: '600', cursor: 'pointer' };
const megaMenuStyle: React.CSSProperties = { position: 'absolute', top: '100%', left: '-150px', backgroundColor: 'white', width: '1000px', display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '20px', padding: '40px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', borderRadius: '0 0 20px 20px', borderTop: '3px solid #007bff' };
const megaTitleStyle: React.CSSProperties = { fontSize: '17px', color: '#042d60', marginBottom: '20px', fontWeight: '800', display: 'block' };
const megaItemStyle: React.CSSProperties = { padding: '8px 0', fontSize: '14px', color: '#555', cursor: 'pointer', display: 'flex', alignItems: 'center', fontWeight: '500' };
const iconCircle: React.CSSProperties = { width: '40px', height: '40px', borderRadius: '50%', border: '1px solid #eee', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', color: '#042d60' };
const loginBtn: React.CSSProperties = { backgroundColor: '#1a1a1a', color: 'white', padding: '12px 25px', borderRadius: '10px', border: 'none', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' };

export default Navbar;