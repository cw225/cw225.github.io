import { motion } from 'framer-motion';
import { ChevronDown, Sparkles, Star } from 'lucide-react';
import TypedText from './TypedText';
import personalData from '../../data/personal.json';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 rounded-full bg-surreal-accent-2/20 blur-3xl"
          animate={{ 
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-40 right-20 w-48 h-48 rounded-full bg-surreal-accent-1/20 blur-3xl"
          animate={{ 
            x: [0, -40, 0],
            y: [0, 50, 0],
            scale: [1.2, 1, 1.2]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-32 left-1/4 w-40 h-40 rounded-full bg-surreal-accent-3/20 blur-3xl"
          animate={{ 
            x: [0, 60, 0],
            y: [0, -40, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 7, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-1/4 w-24 h-24 rounded-full bg-surreal-accent-4/20 blur-2xl"
          animate={{ 
            x: [0, -30, 0],
            y: [0, 60, 0],
            scale: [1.1, 0.9, 1.1]
          }}
          transition={{ duration: 9, repeat: Infinity }}
        />
      </div>

      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, Math.random() * 0.8, 0],
            scale: [0, 1, 0],
            rotate: [0, Math.random() * 360]
          }}
          transition={{ 
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5
          }}
        >
          <Star 
            className={`text-${['surreal-accent-1', 'surreal-accent-2', 'surreal-accent-3', 'surreal-accent-4'][Math.floor(Math.random() * 4)]}`} 
            size={Math.random() * 8 + 4} 
          />
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-center space-x-2 mb-8"
        >
          <motion.div
            animate={{ rotate: [0, 180, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="text-surreal-accent-4" size={20} />
          </motion.div>
          <span className="font-mono text-sm text-surreal-text-secondary tracking-widest">
            欢迎来到我的梦境世界
          </span>
          <motion.div
            animate={{ rotate: [0, -180, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="text-surreal-accent-4" size={20} />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="relative mb-8"
        >
          <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto">
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-br from-surreal-accent-1 via-surreal-accent-2 to-surreal-accent-3 opacity-40"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-2 rounded-full overflow-hidden border-2 border-surreal-accent-2/30"
              animate={{ 
                rotate: [0, 360],
                boxShadow: [
                  '0 0 20px rgba(192, 132, 252, 0.3)',
                  '0 0 40px rgba(255, 107, 157, 0.4)',
                  '0 0 20px rgba(192, 132, 252, 0.3)'
                ]
              }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                boxShadow: { duration: 3, repeat: Infinity }
              }}
            >
              <img
                src={personalData.avatar}
                alt={personalData.name}
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div
              className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-surreal-accent-1 flex items-center justify-center"
              animate={{ 
                y: [0, -5, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="text-white" size={20} />
            </motion.div>
          </div>
        </motion.div>

        <motion.h1
          className="font-cormorant text-5xl md:text-7xl lg:text-8xl font-bold mb-4"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <span className="text-gradient-surreal">{personalData.name}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mb-8"
        >
          <h2 className="font-audiowide text-2xl md:text-4xl font-bold text-surreal-accent-4 tracking-wider">
            {personalData.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mb-12"
        >
          <p className="font-space-grotesk text-lg md:text-xl text-surreal-text-secondary max-w-2xl mx-auto leading-relaxed">
            <TypedText 
              text={personalData.bio} 
              speed={60} 
              className="text-surreal-text" 
            />
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <motion.a
            href="#portfolio"
            className="surreal-btn px-10 py-4 text-surreal-text font-space-grotesk text-lg font-semibold rounded-full"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            探索作品
          </motion.a>
          <motion.a
            href="#contact"
            className="surreal-btn px-10 py-4 text-surreal-text font-space-grotesk text-lg font-semibold rounded-full liquid-border"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            联系我
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#about"
            className="flex flex-col items-center text-surreal-text-secondary hover:text-surreal-accent-2 transition-colors"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="font-mono text-xs mb-2 tracking-widest">进入梦境</span>
            <ChevronDown size={28} className="text-surreal-accent-2" />
          </motion.a>
        </motion.div>
      </motion.div>

      <div className="absolute top-1/4 left-10 w-px h-40 bg-gradient-to-b from-transparent via-surreal-accent-2 to-transparent opacity-30" />
      <div className="absolute top-1/3 right-10 w-px h-32 bg-gradient-to-b from-transparent via-surreal-accent-1 to-transparent opacity-30" />
      <div className="absolute bottom-1/4 left-1/4 w-20 h-px bg-gradient-to-r from-transparent via-surreal-accent-4 to-transparent opacity-30" />
      <div className="absolute top-1/2 right-1/4 w-32 h-px bg-gradient-to-r from-transparent via-surreal-accent-3 to-transparent opacity-30" />
    </section>
  );
}