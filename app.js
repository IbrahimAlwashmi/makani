// ==================== MAIN APP ====================
function App() {
  const [lang, setLang] = React.useState('en');
  const [page, setPage] = React.useState('home');
  const [selectedListing, setSelectedListing] = React.useState(null);
  const [showSuccess, setShowSuccess] = React.useState(false);

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage setPage={setPage} setSelectedListing={setSelectedListing} />;
      case 'explore':
        return <ExplorePage setPage={setPage} setSelectedListing={setSelectedListing} />;
      case 'detail':
        return <DetailPage listing={selectedListing} setPage={setPage} />;
      case 'payment':
        return <PaymentPage listing={selectedListing} setPage={setPage} setShowSuccess={setShowSuccess} />;
      case 'howItWorks':
        return <HowItWorksPage setPage={setPage} />;
      case 'listSpace':
        return <ListSpacePage setPage={setPage} />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage setPage={setPage} setSelectedListing={setSelectedListing} />;
    }
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <Navbar currentPage={page} setPage={setPage} />
      <main>{renderPage()}</main>
      <Footer setPage={setPage} />
      {showSuccess && (
        <SuccessModal onClose={() => { setShowSuccess(false); setPage('home'); window.scrollTo(0,0); }} />
      )}
    </LangContext.Provider>
  );
}

// ==================== MOUNT ====================
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
