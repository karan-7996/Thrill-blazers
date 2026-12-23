import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { SearchOverlay } from './components/SearchOverlay';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { WildPreloader } from './components/WildPreloader';
import { HomePage } from './pages/HomePage';
import { ListingPage } from './pages/ListingPage';
import { TripDetailPage } from './pages/TripDetailPage';
import {
  AboutUsPage,
  MediaCoveragePage,
  TbhClubPage,
  ThrillDiariesPage,
  TravelAgentPage,
  WhyThrillblazersPage,
} from './pages/CompanyPages';
import {
  ContactPage,
  ContestFormPage,
  ContestGalleryPage,
  CustomizeThrillPage,
} from './pages/FormPages';
import {
  AccountPage,
  AuthPage,
  FaqsPage,
  LegalPage,
} from './pages/PolicyAndAccountPages';

interface RouteViewProps {
  onDetailStateChange: (open: boolean) => void;
  closeSignal: number;
}

const RouteView: React.FC<RouteViewProps> = ({ onDetailStateChange, closeSignal }) => {
  const { path, navigate } = useApp();
  const clean = path.split('?')[0].replace(/\/+$/, '') || '/';

  if (clean === '/') {
    return (
      <HomePage
        onDetailStateChange={onDetailStateChange}
        closeSignal={closeSignal}
      />
    );
  }
  if (clean === '/treks-tours') return <ListingPage mode="treks" />;
  if (clean === '/tours') return <ListingPage mode="tours" />;
  if (clean === '/activities') return <ListingPage mode="activities" />;
  if (clean === '/customize-thrill') return <CustomizeThrillPage />;
  if (clean === '/why-thrillblazers') return <WhyThrillblazersPage />;
  if (clean === '/tbh-club') return <TbhClubPage />;
  if (clean === '/about-us') return <AboutUsPage />;
  if (clean === '/thrill-diaries') return <ThrillDiariesPage />;
  if (clean === '/contact') return <ContactPage />;
  if (clean === '/travel-agent') return <TravelAgentPage />;
  if (clean === '/faqs') return <FaqsPage />;
  if (clean === '/contest-gallery') return <ContestGalleryPage />;
  if (clean === '/photo-contest-form') return <ContestFormPage mode="photo" />;
  if (clean === '/video-contest-form') return <ContestFormPage mode="video" />;
  if (clean === '/media-coverage') return <MediaCoveragePage />;
  if (clean === '/refund-cancellation-policy') return <LegalPage type="refund" />;
  if (clean === '/general-terms-conditions') return <LegalPage type="general-terms" />;
  if (clean === '/terms-of-service') return <LegalPage type="terms-of-service" />;
  if (clean === '/privacy-and-cookies') return <LegalPage type="privacy" />;
  if (clean === '/login') return <AuthPage mode="login" />;
  if (clean === '/register') return <AuthPage mode="register" />;
  if (clean === '/account') return <AccountPage />;

  const catMatch = clean.match(/^\/category\/([^/]+)\/trips$/);
  if (catMatch) {
    return <ListingPage mode="category" categorySlug={catMatch[1]} />;
  }

  const tripMatch = clean.match(/^\/tour-detail\/([^/]+)$/);
  if (tripMatch) {
    return <TripDetailPage slug={tripMatch[1]} />;
  }

  return (
    <div className="pt-[110px] min-h-[70vh] flex flex-col items-center justify-center px-4 text-center space-y-4">
      <p className="text-sm font-semibold text-[#f39419]">404</p>
      <h1 className="font-serif-gilda text-5xl text-[#1d1a1c]">Page Not Found</h1>
      <p className="text-sm text-[#5c5156] max-w-md">
        The trail you&apos;re looking for doesn&apos;t exist. Return to base camp and explore our
        verified treks and tours.
      </p>
      <button
        type="button"
        onClick={() => navigate('/')}
        className="px-6 py-3 rounded-full bg-[#f39419] text-white text-sm font-semibold hover:bg-[#dc8210]"
      >
        Go Home
      </button>
    </div>
  );
};

const AppShell: React.FC = () => {
  const { toast } = useApp();
  const [detailOpen, setDetailOpen] = useState(false);
  const [closeSignal, setCloseSignal] = useState(0);
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <div className="min-h-screen flex flex-col text-[#1d1a1c]">
      <CustomCursor />
      {showPreloader && (
        <WildPreloader onComplete={() => setShowPreloader(false)} />
      )}
      <Navbar
        forceSolid={detailOpen}
        onLogoClick={() => setCloseSignal((s) => s + 1)}
      />
      <main className="flex-1">
        <RouteView
          onDetailStateChange={setDetailOpen}
          closeSignal={closeSignal}
        />
      </main>
      <Footer />
      <SearchOverlay />

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-[80] max-w-sm bg-[#1d1a1c] text-white px-5 py-3.5 rounded-[14px] shadow-2xl border border-[#f7d9c6]/30 text-xs sm:text-sm font-medium"
        >
          {toast}
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
