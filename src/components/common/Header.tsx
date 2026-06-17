import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';

const navItems = [
  { name: '首页', href: '#home' },
  { name: '关于', href: '#about' },
  { name: '作品', href: '#portfolio' },
  { name: '联系', href: '#contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: isScrolled ? -100 : 0 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        className="fixed top-0 left-0 right-0 z-50 bg-transparent"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <motion.a
              href="#home"
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                className="w-10 h-10 rounded-full bg-gradient-to-br from-surreal-accent-1 to-surreal-accent-2 flex items-center justify-center"
                animate={{ 
                  rotate: [0, 180, 0],
                  boxShadow: [
                    '0 0 10px rgba(255, 107, 157, 0.3)',
                    '0 0 20px rgba(192, 132, 252, 0.4)',
                    '0 0 10px rgba(255, 107, 157, 0.3)'
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Sparkles className="text-white" size={18} />
              </motion.div>
              <span className="font-cormorant text-2xl font-bold text-gradient-surreal">
                梦境之门
              </span>
            </motion.a>

            <nav className="hidden md:flex items-center space-x-10">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="font-space-grotesk text-lg font-medium text-surreal-text-secondary hover:text-surreal-accent-2 transition-colors relative group"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -3 }}
                >
                  {item.name}
                  <motion.span
                    className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-surreal-accent-1 to-surreal-accent-2"
                    initial={{ width: 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </nav>

            <button
              className="md:hidden text-surreal-accent-2 p-2 rounded-lg border border-surreal-accent-2/30 hover:bg-surreal-accent-2/10 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </motion.header>

      <motion.div
        initial={{ opacity: 0, x: '-100%' }}
        animate={{ opacity: isMobileMenuOpen ? 1 : 0, x: isMobileMenuOpen ? 0 : '-100%' }}
        transition={{ duration: 0.3 }}
        className={`fixed inset-0 top-20 z-40 bg-surreal-bg/95 backdrop-blur-md md:hidden ${
          isMobileMenuOpen ? 'block' : 'hidden'
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full space-y-10">
          {navItems.map((item, index) => (
            <motion.a
              key={item.name}
              href={item.href}
              className="font-cormorant text-4xl font-bold text-surreal-text hover:text-surreal-accent-2 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.name}
            </motion.a>
          ))}
        </nav>
      </motion.div>
    </>
  );
}