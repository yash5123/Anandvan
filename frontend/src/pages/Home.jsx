import React from 'react';
import Hero from '../components/home/Hero';
import Pillars from '../components/home/Pillars';
import FeaturedProducts from '../components/home/FeaturedProducts';
import OurStory from '../components/home/OurStory';
import DonationBanner from '../components/home/DonationBanner';

const Home = () => {
  return (
    <div className="bg-earth-50 dark:bg-nature-900 w-full overflow-hidden transition-colors duration-300">
      <Hero />
      <Pillars />
      <OurStory />
      <FeaturedProducts />
      <DonationBanner />
    </div>
  );
};

export default Home;
