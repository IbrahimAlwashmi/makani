// ==================== HOME PAGE ====================
function HomePage({ setPage, setSelectedListing }) {
  const { lang } = useLang();
  const tr = translations[lang];

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="container" style={{display:'flex', alignItems:'center', width:'100%'}}>
          <div className="hero-content">
            <div className="hero-badge">{tr.hero.badge}</div>
            <h1>{tr.hero.title}</h1>
            <p>{tr.hero.subtitle}</p>
            <SearchBar onSearch={() => { setPage('explore'); window.scrollTo(0,0); }} />
            <div className="hero-stats">
              <div className="hero-stat"><div className="hero-stat-value">{tr.hero.stat1}</div><div className="hero-stat-label">{tr.hero.stat1Label}</div></div>
              <div className="hero-stat"><div className="hero-stat-value">{tr.hero.stat2}</div><div className="hero-stat-label">{tr.hero.stat2Label}</div></div>
              <div className="hero-stat"><div className="hero-stat-value">{tr.hero.stat3}</div><div className="hero-stat-label">{tr.hero.stat3Label}</div></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-float-card"><div className="card-icon">🏢</div><div className="card-title">{lang === 'ar' ? 'برج كافد' : 'KAFD Tower'}</div><div className="card-sub">450 SAR/{lang === 'ar' ? 'ساعة' : 'hr'}</div></div>
            <div className="hero-float-card"><div className="card-icon">⭐</div><div className="card-title">4.9 {lang === 'ar' ? 'تقييم' : 'Rating'}</div><div className="card-sub">2,800+ {lang === 'ar' ? 'حجز' : 'bookings'}</div></div>
            <div className="hero-float-card"><div className="card-icon">🔒</div><div className="card-title">{lang === 'ar' ? 'دفع آمن' : 'Secure Pay'}</div><div className="card-sub">mada + VISA</div></div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="section-padding bg-light">
        <div className="container"><TrustBar /></div>
      </section>

      {/* How It Works */}
      <section className="section-padding" id="how-it-works">
        <div className="container">
          <div className="section-header">
            <div className="overline">{lang === 'ar' ? 'سهل وسريع' : 'Simple & Fast'}</div>
            <h2>{tr.howItWorks.title}</h2>
            <p>{tr.howItWorks.subtitle}</p>
          </div>
          <div className="steps-grid">
            <div className="step-card"><div className="step-number">1</div><h3>{tr.howItWorks.step1Title}</h3><p>{tr.howItWorks.step1Desc}</p></div>
            <div className="step-card"><div className="step-number">2</div><h3>{tr.howItWorks.step2Title}</h3><p>{tr.howItWorks.step2Desc}</p></div>
            <div className="step-card"><div className="step-number">3</div><h3>{tr.howItWorks.step3Title}</h3><p>{tr.howItWorks.step3Desc}</p></div>
          </div>
        </div>
      </section>

      {/* Featured Spaces */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="section-header">
            <div className="overline">{lang === 'ar' ? 'مختار لك' : 'Handpicked For You'}</div>
            <h2>{lang === 'ar' ? 'المساحات المميزة' : 'Featured Spaces'}</h2>
            <p>{lang === 'ar' ? 'أفضل المساحات التجارية المتاحة في الرياض' : 'Top-rated business spaces available in Riyadh right now'}</p>
          </div>
          <div className="featured-grid">
            {listings.filter(l => l.featured).slice(0, 3).map(listing => (
              <ListingCard key={listing.id} listing={listing} onClick={() => { setSelectedListing(listing); setPage('detail'); window.scrollTo(0,0); }} />
            ))}
          </div>
          <div style={{textAlign:'center', marginTop: 40}}>
            <button className="btn btn-outline btn-lg" onClick={() => { setPage('explore'); window.scrollTo(0,0); }}>
              <i className="fas fa-th-large"></i> {lang === 'ar' ? 'عرض جميع المساحات' : 'View All Spaces'}
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header">
            <div className="overline">{lang === 'ar' ? 'آراء العملاء' : 'Testimonials'}</div>
            <h2>{lang === 'ar' ? 'ماذا يقول عملاؤنا' : 'What Our Clients Say'}</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((test, i) => (
              <div key={i} className="testimonial-card">
                <div className="stars">{Array(test.rating).fill(null).map((_,j) => <i key={j} className="fas fa-star"></i>)}</div>
                <p>"{t(lang, test.text)}"</p>
                <div className="author">
                  <div className="avatar">{test.initials}</div>
                  <div className="author-info"><h4>{t(lang, test.name)}</h4><span>{t(lang, test.role)}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{padding: '0 24px 60px'}}>
        <div className="cta-section">
          <h2>{tr.cta.title}</h2>
          <p>{tr.cta.subtitle}</p>
          <div className="cta-buttons">
            <button className="btn btn-white btn-lg" onClick={() => { setPage('explore'); window.scrollTo(0,0); }}><i className="fas fa-search"></i> {tr.cta.explore}</button>
            <button className="btn btn-accent btn-lg" onClick={() => { setPage('listSpace'); window.scrollTo(0,0); }}><i className="fas fa-plus-circle"></i> {tr.cta.listSpace}</button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ==================== EXPLORE PAGE ====================
function ExplorePage({ setPage, setSelectedListing }) {
  const { lang } = useLang();
  const tr = translations[lang];
  const [category, setCategory] = React.useState('all');
  const [filters, setFilters] = React.useState({ amenities: [] });
  const [viewMode, setViewMode] = React.useState('grid');

  const filtered = listings.filter(l => category === 'all' || l.type === category);

  return (
    <div style={{paddingTop: 72}}>
      <div className="container">
        <div style={{padding: '24px 0'}}>
          <SearchBar compact onSearch={() => {}} />
        </div>
        <CategoriesBar activeCategory={category} setCategory={setCategory} />

        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding: '16px 0'}}>
          <span style={{fontSize: 14, color: '#888'}}>{filtered.length} {lang === 'ar' ? 'مساحة' : 'spaces found'}</span>
          <div style={{display:'flex', gap: 8}}>
            <button className={`btn btn-sm ${viewMode === 'grid' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setViewMode('grid')}><i className="fas fa-th-large"></i></button>
            <button className={`btn btn-sm ${viewMode === 'map' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setViewMode('map')}><i className="fas fa-map-marked-alt"></i></button>
          </div>
        </div>

        {viewMode === 'map' && (
          <div className="map-container" style={{marginBottom: 24}}>
            <i className="fas fa-map-marked-alt"></i>
            <span>{lang === 'ar' ? 'خريطة الرياض - قريباً' : 'Riyadh Map View - Coming Soon'}</span>
            <span style={{fontSize: 12, opacity: 0.5}}>{lang === 'ar' ? 'سيتم دمج خرائط جوجل هنا' : 'Google Maps integration will be here'}</span>
          </div>
        )}

        <div className="listings-layout">
          <FiltersSidebar filters={filters} setFilters={setFilters} />
          <div>
            <div className="listings-grid">
              {filtered.map(listing => (
                <ListingCard key={listing.id} listing={listing} onClick={() => { setSelectedListing(listing); setPage('detail'); window.scrollTo(0,0); }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== DETAIL PAGE ====================
function DetailPage({ listing, setPage }) {
  const { lang } = useLang();
  const tr = translations[lang];
  const [duration, setDuration] = React.useState(2);

  if (!listing) return null;

  const subtotal = listing.price * duration;
  const serviceFee = Math.round(subtotal * 0.05);
  const vat = Math.round((subtotal + serviceFee) * 0.15);
  const total = subtotal + serviceFee + vat;
  const formatSAR = (n) => n.toLocaleString() + ' ' + (lang === 'ar' ? 'ر.س' : 'SAR');
  const amenityLabels = tr.filters;

  return (
    <div className="detail-hero">
      <div className="container">
        {/* Back button */}
        <div style={{padding: '16px 0'}}>
          <button className="btn btn-outline btn-sm" onClick={() => { setPage('explore'); window.scrollTo(0,0); }}>
            <i className={`fas fa-arrow-${lang === 'ar' ? 'right' : 'left'}`}></i> {lang === 'ar' ? 'العودة' : 'Back'}
          </button>
        </div>

        {/* Gallery */}
        <div className="detail-gallery">
          <div className="gallery-main"><i className={`fas ${listing.icon}`}></i></div>
          <div className="gallery-side">
            <div><i className="fas fa-image"></i></div>
            <div><i className="fas fa-image"></i></div>
          </div>
        </div>

        {/* Content */}
        <div className="detail-content">
          <div className="detail-info">
            <h1>{t(lang, listing.title)}</h1>
            <div className="meta">
              <span><i className="fas fa-map-marker-alt"></i> {t(lang, listing.district)}</span>
              <span><i className="fas fa-star" style={{color:'var(--accent)'}}></i> {listing.rating} ({listing.reviewCount} {tr.listing.reviews})</span>
              <span><i className="fas fa-users"></i> {tr.listing.capacity}: {listing.capacity}</span>
              <span><i className="fas fa-building"></i> {t(lang, listing.company)}</span>
            </div>

            <div className="detail-section">
              <h2>{tr.detail.overview}</h2>
              <p>{t(lang, listing.description)}</p>
            </div>

            <div className="detail-section">
              <h2>{tr.detail.amenities}</h2>
              <div className="amenities-grid">
                {listing.amenities.map(a => (
                  <div key={a} className="amenity-item">
                    <i className={`fas ${amenityIcons[a]}`}></i>
                    <span>{amenityLabels[a]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-section">
              <h2>{tr.detail.location}</h2>
              <div className="map-container">
                <i className="fas fa-map-marked-alt"></i>
                <span>{t(lang, listing.district)}</span>
              </div>
            </div>

            <div className="detail-section">
              <h2>{tr.detail.host}</h2>
              <div style={{display:'flex', alignItems:'center', gap: 16}}>
                <div style={{width: 56, height: 56, borderRadius: '50%', background: 'var(--primary-light)', display:'flex', alignItems:'center', justifyContent:'center', fontSize: 20, color:'var(--primary)', fontWeight: 700}}>
                  {t(lang, listing.company).charAt(0)}
                </div>
                <div>
                  <h4 style={{fontWeight: 700}}>{t(lang, listing.company)}</h4>
                  <span style={{fontSize: 13, color: '#888'}}><i className="fas fa-check-circle" style={{color:'var(--primary)', marginRight: 4}}></i> {lang === 'ar' ? 'شركة موثقة' : 'Verified Company'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="booking-card">
            <div className="price-display">
              {formatSAR(listing.price)} <span>{listing.priceUnit === 'hour' ? tr.listing.perHour : listing.priceUnit === 'day' ? tr.listing.perDay : tr.listing.perMonth}</span>
            </div>

            <div className="booking-dates" style={{marginBottom: 16}}>
              <div className="booking-form-group">
                <label>{tr.detail.selectDate}</label>
                <input type="date" />
              </div>
              <div className="booking-form-group">
                <label>{tr.detail.selectTime}</label>
                <input type="time" defaultValue="09:00" />
              </div>
            </div>

            <div className="booking-form-group">
              <label>{tr.detail.duration} ({listing.priceUnit === 'hour' ? tr.detail.hours : listing.priceUnit === 'day' ? (lang==='ar'?'أيام':'days') : (lang==='ar'?'أشهر':'months')})</label>
              <select value={duration} onChange={e => setDuration(Number(e.target.value))}>
                {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>

            <div className="booking-form-group">
              <label>{tr.detail.companyName}</label>
              <input type="text" placeholder={lang === 'ar' ? 'اسم شركتك' : 'Your company name'} />
            </div>

            <div className="booking-form-group">
              <label>{tr.detail.companyEmail}</label>
              <input type="email" placeholder="name@company.com" />
            </div>

            <div className="booking-summary">
              <div className="line"><span>{formatSAR(listing.price)} x {duration} {listing.priceUnit === 'hour' ? tr.detail.hours : listing.priceUnit === 'day' ? (lang==='ar'?'أيام':'days') : (lang==='ar'?'أشهر':'months')}</span><span>{formatSAR(subtotal)}</span></div>
              <div className="line"><span>{tr.detail.serviceFee}</span><span>{formatSAR(serviceFee)}</span></div>
              <div className="line"><span>{tr.detail.vat}</span><span>{formatSAR(vat)}</span></div>
              <div className="line total"><span>{tr.detail.total}</span><span>{formatSAR(total)}</span></div>
            </div>

            <button className="btn btn-primary btn-lg" style={{width:'100%', marginBottom: 12}} onClick={() => { setPage('payment'); window.scrollTo(0,0); }}>
              {tr.detail.reserve}
            </button>
            <p style={{textAlign:'center', fontSize:12, color:'#888'}}><i className="fas fa-bolt" style={{color:'var(--accent)', marginRight: 4}}></i>{tr.detail.instantBook}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== PAYMENT PAGE ====================
function PaymentPage({ listing, setPage, setShowSuccess }) {
  const { lang } = useLang();
  const tr = translations[lang];

  if (!listing) return null;

  const total = listing.price * 2;
  const serviceFee = Math.round(total * 0.05);
  const vat = Math.round((total + serviceFee) * 0.15);
  const grandTotal = total + serviceFee + vat;
  const formatSAR = (n) => n.toLocaleString() + ' ' + (lang === 'ar' ? 'ر.س' : 'SAR');

  return (
    <div className="payment-page">
      <div className="payment-container">
        <div>
          {/* Company Info */}
          <div className="payment-form-card" style={{marginBottom: 24}}>
            <h2><i className="fas fa-building" style={{color:'var(--primary)', marginRight: 8}}></i>{tr.payment.companyInfo}</h2>
            <div className="booking-form-group">
              <label>{tr.payment.companyName}</label>
              <input type="text" placeholder={lang === 'ar' ? 'اسم الشركة' : 'Company Legal Name'} />
            </div>
            <div className="form-row">
              <div className="booking-form-group">
                <label>{tr.payment.crNumber}</label>
                <input type="text" placeholder="10XXXXXXXX" />
              </div>
              <div className="booking-form-group">
                <label>{tr.payment.companyEmail}</label>
                <input type="email" placeholder="finance@company.com" />
              </div>
            </div>
            <div className="booking-form-group">
              <label>{tr.payment.billingAddress}</label>
              <input type="text" placeholder={lang === 'ar' ? 'عنوان الفاتورة' : 'Billing Address, Riyadh'} />
            </div>
          </div>

          {/* Payment Method */}
          <div className="payment-form-card">
            <h2><i className="fas fa-credit-card" style={{color:'var(--primary)', marginRight: 8}}></i>{tr.payment.paymentMethod}</h2>
            <div className="card-brands">
              <div className="card-brand" style={{color:'#1a5276', fontWeight:800}}>mada</div>
              <div className="card-brand" style={{color:'#1a237e'}}>VISA</div>
              <div className="card-brand" style={{color:'#ff6f00'}}>MC</div>
              <div className="card-brand" style={{color:'#2196f3'}}>AMEX</div>
            </div>
            <div className="booking-form-group">
              <label>{tr.payment.cardNumber}</label>
              <div className="card-input-group">
                <input type="text" placeholder="XXXX XXXX XXXX XXXX" maxLength="19" />
                <i className="fas fa-credit-card"></i>
              </div>
            </div>
            <div className="form-row">
              <div className="booking-form-group">
                <label>{tr.payment.expiry}</label>
                <input type="text" placeholder="MM/YY" maxLength="5" />
              </div>
              <div className="booking-form-group">
                <label>{tr.payment.cvv}</label>
                <div className="card-input-group">
                  <input type="text" placeholder="XXX" maxLength="4" />
                  <i className="fas fa-lock"></i>
                </div>
              </div>
            </div>
            <div className="booking-form-group">
              <label>{tr.payment.cardName}</label>
              <input type="text" placeholder={lang === 'ar' ? 'الاسم كما يظهر على البطاقة' : 'Name as it appears on card'} />
            </div>

            <button className="btn btn-primary btn-lg" style={{width:'100%', marginTop: 16}} onClick={() => setShowSuccess(true)}>
              <i className="fas fa-lock"></i> {tr.payment.confirm} - {formatSAR(grandTotal)}
            </button>
            <p style={{textAlign:'center', fontSize: 12, color: '#888', marginTop: 12}}>
              <i className="fas fa-shield-alt" style={{color:'var(--primary)', marginRight: 4}}></i>
              {tr.payment.secure}
            </p>
          </div>
        </div>

        {/* Order Summary */}
        <div className="order-summary">
          <h3>{tr.payment.orderSummary}</h3>
          <div className="order-item">
            <div className="order-item-img"><i className={`fas ${listing.icon}`}></i></div>
            <div className="order-item-info">
              <h4>{t(lang, listing.title)}</h4>
              <p>{t(lang, listing.district)}</p>
              <p>{t(lang, listing.company)}</p>
            </div>
          </div>
          <div className="booking-summary" style={{background:'transparent', padding: '16px 0'}}>
            <div className="line"><span>{formatSAR(listing.price)} x 2</span><span>{formatSAR(total)}</span></div>
            <div className="line"><span>{tr.detail.serviceFee}</span><span>{formatSAR(serviceFee)}</span></div>
            <div className="line"><span>{tr.detail.vat}</span><span>{formatSAR(vat)}</span></div>
            <div className="line total"><span>{tr.detail.total}</span><span>{formatSAR(grandTotal)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== HOW IT WORKS PAGE ====================
function HowItWorksPage({ setPage }) {
  const { lang } = useLang();
  const tr = translations[lang];

  return (
    <div style={{paddingTop: 72}}>
      <section className="section-padding">
        <div className="container">
          <div className="section-header">
            <div className="overline">{lang === 'ar' ? 'كيف يعمل' : 'How It Works'}</div>
            <h2>{tr.howItWorks.title}</h2>
            <p>{tr.howItWorks.subtitle}</p>
          </div>
          <div className="steps-grid">
            <div className="step-card" style={{background:'var(--gray-100)', borderRadius:16, padding:40}}>
              <div className="step-number">1</div>
              <h3>{tr.howItWorks.step1Title}</h3>
              <p>{tr.howItWorks.step1Desc}</p>
              <div style={{marginTop:20}}><i className="fas fa-search" style={{fontSize:48, color:'var(--primary)', opacity:0.2}}></i></div>
            </div>
            <div className="step-card" style={{background:'var(--gray-100)', borderRadius:16, padding:40}}>
              <div className="step-number">2</div>
              <h3>{tr.howItWorks.step2Title}</h3>
              <p>{tr.howItWorks.step2Desc}</p>
              <div style={{marginTop:20}}><i className="fas fa-credit-card" style={{fontSize:48, color:'var(--primary)', opacity:0.2}}></i></div>
            </div>
            <div className="step-card" style={{background:'var(--gray-100)', borderRadius:16, padding:40}}>
              <div className="step-number">3</div>
              <h3>{tr.howItWorks.step3Title}</h3>
              <p>{tr.howItWorks.step3Desc}</p>
              <div style={{marginTop:20}}><i className="fas fa-handshake" style={{fontSize:48, color:'var(--primary)', opacity:0.2}}></i></div>
            </div>
          </div>
        </div>
      </section>

      {/* For Companies */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="section-header">
            <div className="overline">{lang === 'ar' ? 'للشركات' : 'For Companies'}</div>
            <h2>{lang === 'ar' ? 'حقق دخلاً من مساحتك الفارغة' : 'Monetize Your Empty Space'}</h2>
            <p>{lang === 'ar' ? 'شركتك لديها مساحات غير مستخدمة؟ حوّلها إلى مصدر دخل' : 'Does your company have unused space? Turn it into a revenue stream'}</p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number" style={{background:'#fff3e0', color:'var(--accent)'}}><i className="fas fa-camera"></i></div>
              <h3>{lang === 'ar' ? 'صوّر مساحتك' : 'Photograph Your Space'}</h3>
              <p>{lang === 'ar' ? 'التقط صوراً لمساحتك وأضف التفاصيل والمرافق المتاحة' : 'Take photos of your space and add details about amenities and availability'}</p>
            </div>
            <div className="step-card">
              <div className="step-number" style={{background:'#fff3e0', color:'var(--accent)'}}><i className="fas fa-tag"></i></div>
              <h3>{lang === 'ar' ? 'حدد سعرك' : 'Set Your Price'}</h3>
              <p>{lang === 'ar' ? 'اختر أسعارك حسب الساعة أو اليوم أو الشهر. تحكم كامل' : 'Choose your hourly, daily, or monthly rates. Full control over pricing'}</p>
            </div>
            <div className="step-card">
              <div className="step-number" style={{background:'#fff3e0', color:'var(--accent)'}}><i className="fas fa-money-bill-wave"></i></div>
              <h3>{lang === 'ar' ? 'ابدأ الربح' : 'Start Earning'}</h3>
              <p>{lang === 'ar' ? 'استقبل الحجوزات واحصل على أموالك مباشرة في حسابك' : 'Receive bookings and get paid directly to your bank account'}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{padding: '0 24px 60px'}}>
        <div className="cta-section">
          <h2>{tr.cta.title}</h2>
          <p>{tr.cta.subtitle}</p>
          <div className="cta-buttons">
            <button className="btn btn-white btn-lg" onClick={() => { setPage('explore'); window.scrollTo(0,0); }}><i className="fas fa-search"></i> {tr.cta.explore}</button>
            <button className="btn btn-accent btn-lg" onClick={() => { setPage('listSpace'); window.scrollTo(0,0); }}><i className="fas fa-plus-circle"></i> {tr.cta.listSpace}</button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ==================== LIST YOUR SPACE PAGE ====================
function ListSpacePage({ setPage }) {
  const { lang } = useLang();
  const tr = translations[lang].listSpacePage;

  return (
    <div>
      <section className="list-space-hero">
        <div className="container">
          <h1>{tr.title}</h1>
          <p>{tr.subtitle}</p>
          <div style={{marginTop: 32, display:'flex', gap:16, flexWrap:'wrap'}}>
            <button className="btn btn-lg" style={{background:'white', color:'var(--accent)', fontWeight:700}}><i className="fas fa-rocket"></i> {tr.getStarted}</button>
            <button className="btn btn-lg" style={{border:'2px solid white', color:'white'}}>{tr.learnMore}</button>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="section-header">
            <div className="overline">{lang === 'ar' ? 'لماذا مكاني' : 'Why Makani'}</div>
            <h2>{lang === 'ar' ? 'كل ما تحتاجه لتبدأ' : 'Everything You Need to Get Started'}</h2>
          </div>
          <div className="benefits-grid">
            {[
              { icon: 'fa-coins', title: tr.benefit1Title, desc: tr.benefit1Desc },
              { icon: 'fa-sliders-h', title: tr.benefit2Title, desc: tr.benefit2Desc },
              { icon: 'fa-user-check', title: tr.benefit3Title, desc: tr.benefit3Desc },
              { icon: 'fa-lock', title: tr.benefit4Title, desc: tr.benefit4Desc },
              { icon: 'fa-chart-bar', title: tr.benefit5Title, desc: tr.benefit5Desc },
              { icon: 'fa-headset', title: tr.benefit6Title, desc: tr.benefit6Desc },
            ].map((b, i) => (
              <div key={i} className="benefit-card">
                <i className={`fas ${b.icon}`}></i>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Earnings Calculator */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="section-header">
            <div className="overline">{lang === 'ar' ? 'احسب أرباحك' : 'Earnings Calculator'}</div>
            <h2>{lang === 'ar' ? 'كم يمكنك أن تربح؟' : 'How Much Could You Earn?'}</h2>
          </div>
          <div style={{maxWidth:500, margin:'0 auto', background:'white', borderRadius:16, padding:32, boxShadow:'0 4px 12px rgba(0,0,0,0.1)'}}>
            <div className="booking-form-group">
              <label>{lang === 'ar' ? 'عدد المساحات' : 'Number of Spaces'}</label>
              <input type="number" defaultValue="3" min="1" />
            </div>
            <div className="booking-form-group">
              <label>{lang === 'ar' ? 'متوسط السعر بالساعة (ريال)' : 'Avg Price per Hour (SAR)'}</label>
              <input type="number" defaultValue="200" min="50" />
            </div>
            <div className="booking-form-group">
              <label>{lang === 'ar' ? 'ساعات الحجز المتوقعة/الشهر' : 'Expected Booking Hours/Month'}</label>
              <input type="number" defaultValue="80" min="1" />
            </div>
            <div style={{background:'var(--primary-light)', padding:20, borderRadius:12, textAlign:'center', marginTop:16}}>
              <p style={{fontSize:14, color:'var(--gray-500)', marginBottom:4}}>{lang === 'ar' ? 'الأرباح الشهرية المتوقعة' : 'Estimated Monthly Earnings'}</p>
              <p style={{fontSize:36, fontWeight:800, color:'var(--primary)'}}>48,000 {lang === 'ar' ? 'ر.س' : 'SAR'}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ==================== ABOUT PAGE ====================
function AboutPage() {
  const { lang } = useLang();
  const tr = translations[lang].about;

  return (
    <div>
      <section className="about-hero">
        <div className="container">
          <div>
            <div className="overline" style={{color:'var(--primary)', fontWeight:700, fontSize:13, letterSpacing:2, marginBottom:12}}>{lang === 'ar' ? 'عن مكاني' : 'About Makani'}</div>
            <h1>{tr.title}</h1>
            <p style={{marginTop:16}}>{tr.subtitle}</p>
          </div>
          <div className="about-visual"><i className="fas fa-city"></i></div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:48}}>
            <div>
              <h2 style={{fontSize:24, fontWeight:800, marginBottom:12, color:'var(--primary)'}}>{tr.mission}</h2>
              <p style={{color:'var(--gray-700)', lineHeight:1.8}}>{tr.missionText}</p>
            </div>
            <div>
              <h2 style={{fontSize:24, fontWeight:800, marginBottom:12, color:'var(--accent)'}}>{tr.vision}</h2>
              <p style={{color:'var(--gray-700)', lineHeight:1.8}}>{tr.visionText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-light">
        <div className="container">
          <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:32, textAlign:'center'}}>
            {[
              {val: '500+', label: lang === 'ar' ? 'مساحة مدرجة' : 'Spaces Listed'},
              {val: '120+', label: lang === 'ar' ? 'شركة شريكة' : 'Partner Companies'},
              {val: '2,800+', label: lang === 'ar' ? 'حجز مكتمل' : 'Bookings Completed'},
              {val: '98%', label: lang === 'ar' ? 'رضا العملاء' : 'Client Satisfaction'},
            ].map((s,i) => (
              <div key={i}>
                <div style={{fontSize:40, fontWeight:800, color:'var(--primary)'}}>{s.val}</div>
                <div style={{fontSize:14, color:'var(--gray-500)', marginTop:4}}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header">
            <div className="overline">{lang === 'ar' ? 'الفريق' : 'Our Team'}</div>
            <h2>{lang === 'ar' ? 'تعرف على فريق مكاني' : 'Meet the Makani Team'}</h2>
          </div>
          <div className="team-grid">
            {teamMembers.map((m, i) => (
              <div key={i} className="team-card">
                <div className="team-avatar">{m.initials}</div>
                <h3>{t(lang, m.name)}</h3>
                <p>{t(lang, m.role)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ==================== CONTACT PAGE ====================
function ContactPage() {
  const { lang } = useLang();
  const tr = translations[lang].contact;

  return (
    <div className="contact-page">
      <div className="container section-padding">
        <div className="contact-grid">
          <div className="contact-info">
            <h1>{tr.title}</h1>
            <p>{tr.subtitle}</p>

            <div className="contact-detail">
              <div className="icon"><i className="fas fa-map-marker-alt"></i></div>
              <div><h4>{lang === 'ar' ? 'العنوان' : 'Address'}</h4><p>{tr.address}</p></div>
            </div>
            <div className="contact-detail">
              <div className="icon"><i className="fas fa-phone"></i></div>
              <div><h4>{lang === 'ar' ? 'الهاتف' : 'Phone'}</h4><p>{tr.phone}</p></div>
            </div>
            <div className="contact-detail">
              <div className="icon"><i className="fas fa-envelope"></i></div>
              <div><h4>{lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}</h4><p>{tr.email}</p></div>
            </div>
            <div className="contact-detail">
              <div className="icon"><i className="fas fa-clock"></i></div>
              <div><h4>{tr.officeHours}</h4><p>{tr.officeHoursText}</p></div>
            </div>

            {/* Map placeholder */}
            <div className="map-container" style={{marginTop: 24}}>
              <i className="fas fa-map-marked-alt"></i>
              <span>{lang === 'ar' ? 'حي العليا، الرياض' : 'Olaya District, Riyadh'}</span>
            </div>
          </div>

          <div className="contact-form-card">
            <h2>{tr.formTitle}</h2>
            <div className="booking-form-group">
              <label>{tr.name}</label>
              <input type="text" placeholder={lang === 'ar' ? 'اسمك الكامل' : 'Your full name'} />
            </div>
            <div className="booking-form-group">
              <label>{tr.emailField}</label>
              <input type="email" placeholder="name@company.com" />
            </div>
            <div className="booking-form-group">
              <label>{tr.subject}</label>
              <input type="text" placeholder={lang === 'ar' ? 'موضوع رسالتك' : 'What is this about?'} />
            </div>
            <div className="booking-form-group">
              <label>{tr.message}</label>
              <textarea rows="5" placeholder={lang === 'ar' ? 'اكتب رسالتك هنا...' : 'Type your message here...'} style={{resize:'vertical'}}></textarea>
            </div>
            <button className="btn btn-primary btn-lg" style={{width:'100%'}}>
              <i className="fas fa-paper-plane"></i> {tr.send}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
