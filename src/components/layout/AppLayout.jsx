import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import MobileWrapper from './MobileWrapper';
import Header from './Header';
import BottomNavigation from './BottomNavigation';
import SplashScreen from '../common/SplashScreen';
import { useAuth } from '../../hooks/useAuth';

export default function AppLayout() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const mainRef = useRef(null);
  const [showSplash, setShowSplash] = useState(true);

  const isAuthScreen = pathname === '/login' || pathname === '/signup';
  const showChrome = Boolean(user) && !isAuthScreen;

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <MobileWrapper>
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      {showChrome && <Header />}
      <main
        ref={mainRef}
        className={`flex-1 overflow-x-clip md:overflow-y-auto no-scrollbar scroll-smooth ${
          showChrome ? 'pb-safe-nav md:pb-6' : ''
        }`}
      >
        <div key={pathname} className="animate-page-in">
          <Outlet />
        </div>
      </main>
      {showChrome && <BottomNavigation />}
    </MobileWrapper>
  );
}
