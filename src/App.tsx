import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Products from "./components/Products";
import AboutAndStandards from "./components/AboutAndStandards";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div
      dir="rtl"
      className="min-h-screen bg-paper text-ink selection:bg-ink selection:text-dark-text"
    >
      <Header />
      <main>
        <Hero />
        <Services />
        <Products />
        <AboutAndStandards />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
