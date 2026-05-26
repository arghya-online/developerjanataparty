import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Flame } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Countdown timer calculation (Target: May 12, 2029)
  useEffect(() => {
    const targetDate = new Date('2029-05-12T08:00:00');
    const updateCountdown = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { label: 'Home', path: '/', anchor: 'root' },
    { label: 'Manifesto', path: '/manifesto', anchor: 'manifesto-sec' },
    { label: 'Ministries', path: '/ministries', anchor: 'ministries-sec' },
    { label: 'AI Welfare', path: '/ai-welfare', anchor: 'welfare-sec' },
    { label: 'Census', path: '/census', anchor: 'census-sec' },
    { label: 'Join', path: '/join', anchor: 'join-sec' },
    { label: 'Elections', path: '/elections', anchor: 'elections-sec' },
    { label: 'Contact', path: '/contact', anchor: 'contact-sec' },
  ];

  const handleNavClick = (e, item) => {
    if (location.pathname === '/') {
      e.preventDefault();
      setMobileMenuOpen(false);
      const el = document.getElementById(item.anchor);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 border-b border-[#5E0006] ${
        isScrolled 
          ? 'py-2 bg-[#EED9B9]/90 backdrop-blur-md shadow-lg' 
          : 'py-5 bg-[#EED9B9]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="bg-[#5E0006] p-2 text-[#EED9B9] rounded transition-transform group-hover:rotate-12">
            <Flame className="w-6 h-6 fill-[#D53E0F] text-[#D53E0F]" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl md:text-2xl tracking-tighter leading-none text-[#5E0006]">
              DJP
            </span>
            <span className="font-mono text-[9px] uppercase tracking-wider text-[#9B0F06]">
              Developer Janata Party
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center space-x-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={(e) => handleNavClick(e, item)}
                className={`px-3 py-1.5 font-display text-sm font-semibold uppercase tracking-wider transition-all duration-200 border-b-2 hover:text-[#D53E0F] cursor-pointer ${
                  isActive 
                    ? 'border-[#9B0F06] text-[#9B0F06]' 
                    : 'border-transparent text-[#5E0006]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Live Mini Election Countdown */}
        <div className="hidden lg:flex items-center space-x-2 bg-[#5E0006] text-[#EED9B9] px-3 py-1.5 rounded border border-[#9B0F06] font-mono text-xs">
          <span className="animate-pulse w-2 h-2 rounded-full bg-[#D53E0F]" />
          <span className="font-semibold uppercase tracking-wider text-[10px]">LOK SABHA '29:</span>
          <span>{timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s</span>
        </div>

        {/* Mobile Toggle */}
        <div className="xl:hidden flex items-center space-x-4">
          {/* Mobile Ticker Mini Countdown */}
          <div className="flex items-center space-x-1.5 bg-[#5E0006] text-[#EED9B9] px-2 py-1 rounded border border-[#9B0F06] font-mono text-[10px]">
            <span>{timeLeft.days}D</span>
          </div>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[#5E0006] hover:text-[#9B0F06] p-1 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#EED9B9] border-t border-[#5E0006] mt-2 py-4 px-6 absolute top-full left-0 right-0 shadow-2xl transition-all duration-300">
          <nav className="flex flex-col space-y-3">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`py-2 font-display text-base font-bold uppercase tracking-wider transition-all duration-200 border-b cursor-pointer ${
                    isActive 
                      ? 'border-[#9B0F06] text-[#9B0F06] pl-2' 
                      : 'border-transparent text-[#5E0006]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
