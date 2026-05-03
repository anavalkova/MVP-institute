import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import NewsletterSection from '../components/NewsletterSection';
import BranchNavigator from '../components/BranchNavigator';
import ContentFeed from '../components/ContentFeed';
import LiveSessions from '../components/LiveSessions';

export default function Home() {
  const location = useLocation();

  // Handle scroll-to requests from other pages (e.g. "Join Free" on a branch page)
  useEffect(() => {
    const target = location.state?.scrollTo;
    if (!target) return;
    // Small delay to allow the page to render before scrolling
    const timer = setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Hero />
      <NewsletterSection />
      <BranchNavigator />
      <ContentFeed />
      <LiveSessions />
    </>
  );
}
