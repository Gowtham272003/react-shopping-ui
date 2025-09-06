import React, { useState } from 'react';
import Header from '../components/Header';
import Banner from '../components/Banner';
import Collections from '../components/Collections';
import Footer from '../components/Footer';
import { Gents, Ladies } from '../data'; // ✅ import both
import WomanCollections from '../components/WomanCollections'; // ✅ singular + correct file

const Mainpage = () => {
  const [gentsFashion, setGentsFashion] = useState(Gents);
  const [ladiesFashion, setLadiesFashion] = useState(Ladies);

  return (
    <div>
      <Header />
      <Banner />
      <Collections gentsFashion={gentsFashion} />
      <WomanCollections ladiesFashion={ladiesFashion} /> {/* ✅ fixed name & prop */}
      <Footer />
    </div>
  );
};

export default Mainpage;
