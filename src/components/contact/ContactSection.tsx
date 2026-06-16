import { motion } from 'framer-motion';
import SocialLinks from './SocialLinks';
import ContactForm from './ContactForm';

export default function ContactSection() {
  return (
    <section id="contact" className="relative z-10 py-20 bg-cyber-bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-cyber-green text-sm tracking-widest">// 联系</span>
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-cyber-text mt-4">
            <span className="text-cyber-green text-shadow-neon-yellow">联系</span>{' '}
            <span className="text-cyber-pink text-shadow-neon-pink">合作</span>
          </h2>
          <p className="text-cyber-text-secondary mt-4 max-w-2xl mx-auto">
            有项目想法？让我们一起合作，创造非凡的作品。
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="font-orbitron text-xl font-bold text-cyber-cyan mb-6">连接</h3>
              <p className="text-cyber-text-secondary mb-8">
                在社交媒体上关注我，或直接发送消息。我始终开放接受新的机会和创意合作。
              </p>
              <SocialLinks />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-12 p-6 cyber-card cyber-glow-hover"
            >
              <div className="cyber-card-corner cyber-card-corner-tl" />
              <div className="cyber-card-corner cyber-card-corner-tr" />
              <div className="cyber-card-corner cyber-card-corner-bl" />
              <div className="cyber-card-corner cyber-card-corner-br" />
              <div className="cyber-scan-overlay" />
              <div className="flex items-center space-x-4 cyber-card-inner">
                <div className="w-12 h-12 flex items-center justify-center bg-cyber-cyan/10 border border-cyber-cyan/50">
                  <span className="font-orbitron text-cyber-cyan text-xl">@</span>
                </div>
                <div>
                  <p className="font-mono text-xs text-cyber-text-secondary">
                    <span className="text-cyber-green">//</span> 邮箱
                  </p>
                  <a href="mailto:hello@linda.design" className="font-rajdhani text-lg text-cyber-text hover:text-cyber-cyan transition-colors">
                    <span className="text-cyber-pink">mailto://</span>hello@linda.design
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
