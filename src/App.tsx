import Header from './components/common/Header';
import Footer from './components/common/Footer';
import CyberGrid from './components/common/CyberGrid';
import HeroSection from './components/home/HeroSection';
import FeaturedWork from './components/home/FeaturedWork';
import Timeline from './components/about/Timeline';
import Skills from './components/about/Skills';
import WorkGrid from './components/portfolio/WorkGrid';
import ContactSection from './components/contact/ContactSection';

export default function App() {
  return (
    <div className="min-h-screen bg-cyber-bg text-cyber-text">
      <CyberGrid />
      <Header />
      <main>
        <HeroSection />
        <FeaturedWork />
        <Timeline />
        <Skills />
        <WorkGrid />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
