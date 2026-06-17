import Header from './components/common/Header';
import Footer from './components/common/Footer';
import CyberGrid from './components/common/CyberGrid';
import HeroSection from './components/home/HeroSection';
import Timeline from './components/about/Timeline';
import WorkGrid from './components/portfolio/WorkGrid';
import ContactSection from './components/contact/ContactSection';

export default function App() {
  return (
    <div className="min-h-screen bg-surreal-bg text-surreal-text">
      <CyberGrid />
      <Header />
      <main>
        <HeroSection />
        <Timeline />
        <WorkGrid />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}