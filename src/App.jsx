import TopBanner from './components/TopBanner';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import WhyUsSection from './components/WhyUsSection';
import TeamSection from './components/TeamSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';

// Componente Principal App
function App() {
  return (
    <div className="bg-white min-h-screen">
      <TopBanner />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhyUsSection />
        <TeamSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;