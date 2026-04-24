import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import DataShowcase from "./components/DataShowcase";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-surface-page">
      <Navbar />
      <Hero />
      <Products />
      <DataShowcase />
      <Achievements />
      <Contact />
      <Footer />
    </main>
  );
}
