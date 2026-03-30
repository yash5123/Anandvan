import React from 'react';
import Hero from '../components/home/Hero';
import Pillars from '../components/home/Pillars';
import FeaturedProducts from '../components/home/FeaturedProducts';
import OurStory from '../components/home/OurStory';
import HistoryTimeline from '../components/home/HistoryTimeline';
import ImpactMarquee from '../components/home/ImpactMarquee';
import NewsletterSparkle from '../components/home/NewsletterSparkle';
import DonationBanner from '../components/home/DonationBanner';

const Home = () => {
  return (
    <div className="bg-earth-50 dark:bg-nature-900 w-full overflow-hidden transition-colors duration-300">
      <Hero />
      <Pillars />
      <ImpactMarquee />
      <OurStory />
      <HistoryTimeline />
      <FeaturedProducts />
      <NewsletterSparkle />
      <DonationBanner />
    </div>
  );
};

export default Home;
