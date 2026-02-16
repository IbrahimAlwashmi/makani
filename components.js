// ==================== SHARED CONTEXT ====================
const LangContext = React.createContext();
const useLang = () => React.useContext(LangContext);
const t = (lang, obj) => (typeof obj === 'object' && obj !== null && (obj.en || obj.ar)) ? (obj[lang] || obj.en) : obj;

// ==================== NAVBAR ====================
function Navbar({ currentPage, setPage }) {
  const { lang, setLang } = useLang();
  const tr = translations[lang].nav;
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const navLinks = [
    { key: 'home', label: tr.home },
    { key: 'explore', label: tr.explore },
    { key: 'howItWorks', label: tr.howItWorks },
    { key: 'listSpace', label: tr.listSpace },
    { key: 'about', label: tr.about },
    { key: 'contact', label: tr.contact },
  ];

  const toggleLang = () => {
    const newLang = lang === 'en' ? 'ar' : 'en';
    setLang(newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
    document.body.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <a className="navbar-logo" onClick={() => { setPage('home'); setMenuOpen(false); }} style={{cursor:'pointer'}}>
          <div className="logo-icon"><i className="fas fa-building"></i></div>
          <span>{lang === 'ar' ? 'مكاني' : 'Makani'}</span>
        </a>

        <div className="navbar-links">
          {navLinks.map(link => (
            <a key={link.key} className={currentPage === link.key ? 'active' : ''} onClick={() => { setPage(link.key); window.scrollTo(0,0); }} style={{cursor:'pointer'}}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="navbar-actions">
          <button className="lang-toggle" onClick={toggleLang}>
            <i className="fas fa-globe"></i>
            {lang === 'en' ? 'العربية' : 'English'}
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => { setPage('listSpace'); window.scrollTo(0,0); }}>
            {tr.listSpace}
          </button>
          <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {navLinks.map(link => (
          <a key={link.key} className={currentPage === link.key ? 'active' : ''} onClick={() => { setPage(link.key); setMenuOpen(false); window.scrollTo(0,0); }} style={{cursor:'pointer'}}>
            {link.label}
          </a>
        ))}
        <div style={{padding: '16px', borderTop: '1px solid #e5e5e5', marginTop: '8px'}}>
          <button className="btn btn-primary" style={{width: '100%'}} onClick={() => { setPage('listSpace'); setMenuOpen(false); window.scrollTo(0,0); }}>
            {tr.listSpace}
          </button>
        </div>
      </div>
    </nav>
  );
}

// ==================== SEARCH BAR ====================
function SearchBar({ onSearch, compact }) {
  const { lang } = useLang();
  const tr = translations[lang].searchBar;
  const trBtn = translations[lang].hero;
  const [location, setLocation] = React.useState('');
  const [spaceType, setSpaceType] = React.useState('');
  const [date, setDate] = React.useState('');
  const [guests, setGuests] = React.useState('');

  return (
    <div className="search-bar" style={compact ? {maxWidth: '100%'} : {}}>
      <div className="search-field">
        <label>{tr.location}</label>
        <input type="text" placeholder={tr.locPlaceholder} value={location} onChange={e => setLocation(e.target.value)} />
      </div>
      <div className="search-field">
        <label>{tr.type}</label>
        <select value={spaceType} onChange={e => setSpaceType(e.target.value)}>
          <option value="">{tr.typePlaceholder}</option>
          <option value="meeting">{translations[lang].categories.meeting}</option>
          <option value="office">{translations[lang].categories.office}</option>
          <option value="floor">{translations[lang].categories.floor}</option>
          <option value="coworking">{translations[lang].categories.coworking}</option>
          <option value="event">{translations[lang].categories.event}</option>
          <option value="training">{translations[lang].categories.training}</option>
          <option value="studio">{translations[lang].categories.studio}</option>
        </select>
      </div>
      <div className="search-field">
        <label>{tr.date}</label>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      </div>
      <div className="search-field">
        <label>{tr.guests}</label>
        <input type="number" placeholder={tr.guestsPlaceholder} min="1" value={guests} onChange={e => setGuests(e.target.value)} />
      </div>
      <button className="search-btn" onClick={() => onSearch && onSearch({ location, spaceType, date, guests })}>
        <i className="fas fa-search"></i>
        {trBtn.searchBtn}
      </button>
    </div>
  );
}

// ==================== LISTING CARD ====================
function ListingCard({ listing, onClick }) {
  const { lang } = useLang();
  const tr = translations[lang].listing;
  const [liked, setLiked] = React.useState(false);

  const formatPrice = (price) => {
    return price.toLocaleString() + ' ' + (lang === 'ar' ? 'ر.س' : 'SAR');
  };

  const priceLabels = { hour: tr.perHour, day: tr.perDay, month: tr.perMonth };

  const amenityLabels = translations[lang].filters;

  return (
    <div className="listing-card" onClick={() => onClick && onClick(listing)}>
      <div className="listing-card-img">
        <div className="img-placeholder"><i className={`fas ${listing.icon}`}></i></div>
        {listing.featured && <div className="badge" style={{color: '#F5A623', fontWeight: 700}}>
          <i className="fas fa-star" style={{marginRight: 4}}></i>
          {lang === 'ar' ? 'مميز' : 'Featured'}
        </div>}
        <button className={`wishlist ${liked ? 'liked' : ''}`} onClick={e => { e.stopPropagation(); setLiked(!liked); }}>
          <i className={`${liked ? 'fas' : 'far'} fa-heart`}></i>
        </button>
      </div>
      <div className="listing-card-body">
        <div className="location"><i className="fas fa-map-marker-alt"></i> {t(lang, listing.district)}</div>
        <h3>{t(lang, listing.title)}</h3>
        <div className="rating">
          <i className="fas fa-star"></i>
          <strong>{listing.rating}</strong>
          <span style={{color: '#888'}}>({listing.reviewCount} {tr.reviews})</span>
        </div>
        <div className="amenities">
          {listing.amenities.slice(0, 4).map(a => (
            <span key={a}><i className={`fas ${amenityIcons[a]}`}></i> {amenityLabels[a]}</span>
          ))}
        </div>
        <div className="price">
          {formatPrice(listing.price)} <span>{priceLabels[listing.priceUnit]}</span>
        </div>
      </div>
    </div>
  );
}

// ==================== CATEGORIES BAR ====================
function CategoriesBar({ activeCategory, setCategory }) {
  const { lang } = useLang();
  const tr = translations[lang].categories;
  const cats = [
    { key: 'all', icon: 'fa-th-large', label: tr.all },
    { key: 'meeting', icon: 'fa-door-open', label: tr.meeting },
    { key: 'office', icon: 'fa-briefcase', label: tr.office },
    { key: 'floor', icon: 'fa-building', label: tr.floor },
    { key: 'coworking', icon: 'fa-laptop-house', label: tr.coworking },
    { key: 'event', icon: 'fa-calendar-alt', label: tr.event },
    { key: 'training', icon: 'fa-chalkboard-teacher', label: tr.training },
    { key: 'studio', icon: 'fa-microphone', label: tr.studio },
  ];

  return (
    <div className="categories-bar">
      {cats.map(c => (
        <div key={c.key} className={`category-item ${activeCategory === c.key ? 'active' : ''}`} onClick={() => setCategory(c.key)}>
          <i className={`fas ${c.icon}`}></i>
          <span>{c.label}</span>
        </div>
      ))}
    </div>
  );
}

// ==================== FILTERS SIDEBAR ====================
function FiltersSidebar({ filters, setFilters }) {
  const { lang } = useLang();
  const tr = translations[lang].filters;

  const toggleAmenity = (amenity) => {
    const current = filters.amenities || [];
    setFilters({
      ...filters,
      amenities: current.includes(amenity) ? current.filter(a => a !== amenity) : [...current, amenity]
    });
  };

  return (
    <div className="filters-sidebar">
      <h3 style={{fontSize: 18, fontWeight: 700, marginBottom: 24}}>{tr.title}</h3>

      <div className="filter-group">
        <h4>{tr.spaceType}</h4>
        <div className="filter-chips">
          {['room', 'section', 'floor', 'hall'].map(type => (
            <button key={type} className={`filter-chip ${filters.spaceType === type ? 'active' : ''}`}
              onClick={() => setFilters({...filters, spaceType: filters.spaceType === type ? '' : type})}>
              {tr[type]}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h4>{tr.priceRange}</h4>
        <div className="price-range">
          <input type="number" placeholder={tr.minPrice} value={filters.minPrice || ''} onChange={e => setFilters({...filters, minPrice: e.target.value})} />
          <span>-</span>
          <input type="number" placeholder={tr.maxPrice} value={filters.maxPrice || ''} onChange={e => setFilters({...filters, maxPrice: e.target.value})} />
        </div>
      </div>

      <div className="filter-group">
        <h4>{tr.capacity}</h4>
        <div className="filter-chips">
          {[{k:'any',l:tr.any},{k:'small',l:tr.small},{k:'medium',l:tr.medium},{k:'large',l:tr.large},{k:'xlarge',l:tr.xlarge}].map(c => (
            <button key={c.k} className={`filter-chip ${filters.capacity === c.k ? 'active' : ''}`}
              onClick={() => setFilters({...filters, capacity: filters.capacity === c.k ? '' : c.k})}>
              {c.l}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h4>{tr.district}</h4>
        <div className="filter-chips">
          {['olaya','kafd','malqa','mohammadiya','rabwa','sulaimaniya'].map(d => (
            <button key={d} className={`filter-chip ${filters.district === d ? 'active' : ''}`}
              onClick={() => setFilters({...filters, district: filters.district === d ? '' : d})}>
              {tr[d]}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h4>{tr.amenities}</h4>
        {['wifi','av','parking','coffee','catering','whiteboard','receptionist','prayer'].map(a => (
          <label key={a} className="filter-checkbox">
            <input type="checkbox" checked={(filters.amenities || []).includes(a)} onChange={() => toggleAmenity(a)} />
            <i className={`fas ${amenityIcons[a]}`} style={{color: 'var(--primary)', width: 20}}></i>
            {tr[a]}
          </label>
        ))}
      </div>

      <div style={{display: 'flex', gap: 8}}>
        <button className="btn btn-primary" style={{flex: 1}} onClick={() => {}}>{tr.applyFilters}</button>
        <button className="btn btn-outline" onClick={() => setFilters({amenities:[]})}>{tr.clearAll}</button>
      </div>
    </div>
  );
}

// ==================== FOOTER ====================
function Footer({ setPage }) {
  const { lang } = useLang();
  const tr = translations[lang].footer;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>{lang === 'ar' ? 'مكاني' : 'Makani'}</h3>
            <p>{tr.desc}</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>{tr.company}</h4>
            <a onClick={() => { setPage('about'); window.scrollTo(0,0); }} style={{cursor:'pointer'}}>{tr.aboutUs}</a>
            <a href="#">{tr.careers}</a>
            <a href="#">{tr.press}</a>
            <a href="#">{tr.blog}</a>
          </div>
          <div className="footer-col">
            <h4>{tr.platform}</h4>
            <a onClick={() => { setPage('explore'); window.scrollTo(0,0); }} style={{cursor:'pointer'}}>{tr.searchSpaces}</a>
            <a onClick={() => { setPage('listSpace'); window.scrollTo(0,0); }} style={{cursor:'pointer'}}>{tr.listYourSpace}</a>
            <a href="#">{tr.pricing}</a>
            <a href="#">{tr.enterprise}</a>
          </div>
          <div className="footer-col">
            <h4>{tr.support}</h4>
            <a href="#">{tr.helpCenter}</a>
            <a onClick={() => { setPage('contact'); window.scrollTo(0,0); }} style={{cursor:'pointer'}}>{tr.contactUs}</a>
            <a href="#">{tr.terms}</a>
            <a href="#">{tr.privacy}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{tr.copyright}</span>
          <div style={{display:'flex', gap:16, alignItems:'center'}}>
            <span style={{padding: '4px 10px', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 4, fontSize: 12}}>mada</span>
            <span style={{padding: '4px 10px', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 4, fontSize: 12}}>VISA</span>
            <span style={{padding: '4px 10px', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 4, fontSize: 12}}>MC</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ==================== SUCCESS MODAL ====================
function SuccessModal({ onClose }) {
  const { lang } = useLang();
  const tr = translations[lang].success;
  const ref = 'MKN-' + Math.random().toString(36).substr(2, 8).toUpperCase();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="success-icon"><i className="fas fa-check"></i></div>
        <h2>{tr.title}</h2>
        <p>{tr.message}</p>
        <div style={{background: 'var(--gray-100)', padding: '12px 20px', borderRadius: 8, marginBottom: 24, fontSize: 14}}>
          <strong>{tr.bookingRef}:</strong> {ref}
        </div>
        <button className="btn btn-primary btn-lg" style={{width: '100%'}} onClick={onClose}>
          {tr.close}
        </button>
      </div>
    </div>
  );
}

// ==================== TRUST BAR ====================
function TrustBar() {
  const { lang } = useLang();
  const tr = translations[lang].trust;
  const items = [
    { icon: 'fa-shield-alt', title: tr.verified, desc: tr.verifiedDesc },
    { icon: 'fa-lock', title: tr.secure, desc: tr.secureDesc },
    { icon: 'fa-headset', title: tr.support, desc: tr.supportDesc },
    { icon: 'fa-file-invoice', title: tr.corporate, desc: tr.corporateDesc },
  ];
  return (
    <div className="trust-bar">
      {items.map((item, i) => (
        <div key={i} className="trust-item">
          <i className={`fas ${item.icon}`}></i>
          <div className="trust-text">
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
