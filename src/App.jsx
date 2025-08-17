import CategoryCards from "./components/CategoryCards";
import GoldSection from "./components/GoldSection";
import Header from "./components/Header";
import Hero from "./components/Hero";
import BrandsCards from "./components/BrandsCards";
import BrandsSection from "./components/BrandsSection";
import TrendzSection from "./components/TrendzSection";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";

const App = () => {
  return (
     <>
    <div>
      <Header/>
      <Hero/>
      <CategoryCards/>
      <GoldSection/>
      <BrandsCards/>
      <BrandsSection/>
      <TrendzSection/>
      <ProductList/>
    </div>
   
    <div>
      <Footer/>
        </div>
        </>
  )
}

export default App;
