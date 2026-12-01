import React from "react";
import { Route, Routes } from "react-router-dom";
import Navigation from "./components/Navigation";
import Header from "./components/Header";
import Card from "./components/Card";
import FinalPart from "./components/FinalPart";
import Footer from "./components/Footer";
import Cloths from "./Pages/Cloths";
import ProductDetails from "./Pages/ProductDetails";
import BeautyPages from "./Pages/BeautyPages";
import Threecard from "./components/Threecard";
import Rating from "./Pages/Rating";
import Cart from "./Pages/Cart";
import Glass from "./components/glass";

import GlassCard from "./components/GlassCard"
import DealsForHer from "./components/GlassCard";
function HomePage() {
  return (
    <>
      <Navigation />
      <Header />
      <Card />
      <FinalPart />
      <Footer />
    </>
  );
}

function App() {
  return (
    
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/cloths" element={<Cloths />} />
      <Route path="/product/:id" element={<ProductDetails/>} />
      <Route path="/beauty" element={<BeautyPages/>}/>
      <Route path="/threecard" element={<Threecard/>} />
      <Route path="/rating" element={<Rating/>}  />
      <Route path="/cart" element={<Cart/>}    />
     <Route  path="/glasscard" element={<GlassCard/>}/>
     <Route  path="/deals" element={<DealsForHer/>} />
    </Routes>
   
  );
}

export default App;