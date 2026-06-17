import { motion } from 'framer-motion';
import { Mail, Sparkles, Heart, ArrowRight, Star } from 'lucide-react';
import SocialLinks from './SocialLinks';
import personalData from '../../data/personal.json';

export default function ContactSection() {
  return (
    <section id="contact" className="relative z-10 py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 rounded-full bg-surreal-accent-1/20 blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, 20, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-surreal-accent-2/20 blur-3xl"
          animate={{ x: [0, -30, 0], y: [0, 30, 0], scale: [1.3, 1, 1.3] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-1/2 left-1/4 w-24 h-24 rounded-full bg-surreal-accent-4/10 blur-2xl"
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      </div>

      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, Math.random() * 0.6, 0],
            scale: [0, 1, 0],
            rotate: [0, Math.random() * 360]
          }}
          transition={{ 
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 5
          }}
        >
          {i % 2 === 0 ? (
            <Sparkles className={`text-${['surreal-accent-1', 'surreal-accent-2', 'surreal-accent-3', 'surreal-accent-4'][Math.floor(Math.random() * 4)]}`} size={Math.random() * 12 + 6} />
          ) : (
            <Star className={`text-${['surreal-accent-1', 'surreal-accent-2', 'surreal-accent-3', 'surreal-accent-4'][Math.floor(Math.random() * 4)]}`} size={Math.random() * 10 + 4} />
          )}
        </motion.div>
      ))}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            className="inline-flex items-center space-x-2 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="w-4 h-4 rounded-full bg-surreal-accent-1"
              animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="font-mono text-surreal-accent-1 text-sm tracking-widest">// 连接梦境</span>
            <motion.div
              className="w-4 h-4 rounded-full bg-surreal-accent-2"
              animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
          </motion.div>
          <h2 className="font-cormorant text-5xl md:text-7xl font-bold">
            <span className="text-gradient-surreal">联系</span>{' '}
            <span className="text-surreal-text">我</span>
          </h2>
          <motion.p
            className="text-surreal-text-secondary mt-8 max-w-xl mx-auto text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            有项目想法？让我们一起在梦境与现实之间创造非凡的作品。
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.div
              className="inline-flex items-center space-x-2 mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <motion.div
                className="w-3 h-3 rounded-full bg-surreal-accent-1"
                animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="font-cormorant text-xl text-surreal-accent-2">社交连接</span>
              <motion.div
                className="w-3 h-3 rounded-full bg-surreal-accent-2"
                animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
              />
            </motion.div>

            <div className="relative mb-12">
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-surreal-accent-1/20 to-surreal-accent-2/20 blur-2xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <SocialLinks />
            </div>

            <motion.div
              className="inline-flex items-center space-x-2 text-surreal-text-secondary text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart className="text-surreal-accent-1" size={14} />
              </motion.div>
              <span>欢迎在这些平台关注我的最新动态</span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="glass-effect p-10 relative overflow-hidden rounded-2xl"
              initial={{ opacity: 0, y: 20, rotateX: 5 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 rounded-full bg-surreal-accent-1/10 blur-2xl"
                animate={{ x: [0, 20, 0], y: [0, -20, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 6, repeat: Infinity }}
              />
              <motion.div
                className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-surreal-accent-2/10 blur-2xl"
                animate={{ x: [0, -15, 0], y: [0, 15, 0], scale: [1.2, 1, 1.2] }}
                transition={{ duration: 5, repeat: Infinity }}
              />

              <div className="relative">
                <motion.div
                  className="flex items-center space-x-4 mb-8"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  <motion.div
                    className="w-14 h-14 rounded-full bg-gradient-to-br from-surreal-accent-1 via-surreal-accent-2 to-surreal-accent-3 flex items-center justify-center"
                    animate={{ 
                      scale: [1, 1.05, 1],
                      rotate: [0, 10, -10, 0],
                      boxShadow: [
                        '0 0 15px rgba(255, 107, 157, 0.4)',
                        '0 0 25px rgba(192, 132, 252, 0.5)',
                        '0 0 15px rgba(255, 107, 157, 0.4)'
                      ]
                    }}
                    transition={{ 
                      scale: { duration: 3, repeat: Infinity },
                      rotate: { duration: 4, repeat: Infinity },
                      boxShadow: { duration: 3, repeat: Infinity }
                    }}
                  >
                    <Mail className="text-white" size={24} />
                  </motion.div>
                  <div>
                    <motion.span 
                      className="font-mono text-xs text-surreal-accent-4 tracking-wider block"
                      initial={{ opacity: 0, y: 5 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.45 }}
                    >
                      // EMAIL ADDRESS
                    </motion.span>
                    <motion.h3 
                      className="font-cormorant text-xl text-surreal-text"
                      initial={{ opacity: 0, y: 5 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 }}
                    >
                      直接来信
                    </motion.h3>
                  </div>
                </motion.div>

                <motion.a
                  href={`mailto:${personalData.email}`}
                  className="group block p-6 rounded-xl bg-surreal-bg/50 border border-surreal-accent-2/30 hover:border-surreal-accent-2 transition-all duration-300"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.55 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <motion.span 
                        className="font-mono text-sm text-surreal-accent-1 block mb-1"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 }}
                      >
                        mailto://
                      </motion.span>
                      <motion.span 
                        className="font-space-grotesk text-2xl text-surreal-text group-hover:text-surreal-accent-2 transition-colors"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.65 }}
                      >
                        {personalData.email}
                      </motion.span>
                    </div>
                    <motion.div
                      className="w-10 h-10 rounded-full bg-surreal-accent-2/20 flex items-center justify-center"
                      whileHover={{ x: 5, rotate: 90, scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ArrowRight className="text-surreal-accent-2" size={20} />
                    </motion.div>
                  </div>
                </motion.a>

                <motion.div
                  className="mt-8 flex items-center justify-between text-sm"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 }}
                >
                  <span className="text-surreal-text-secondary flex items-center space-x-2">
                    <motion.div
                      className="w-2 h-2 rounded-full bg-surreal-accent-4"
                      animate={{ opacity: [1, 0.5, 1], scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span>通常在两个工作日内回复</span>
                  </span>
                  <div className="flex items-center space-x-1">
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <Heart className="text-surreal-accent-1" size={14} />
                    </motion.div>
                    <span className="text-surreal-accent-1">期待与你合作</span>
                  </div>
                </motion.div>

                <motion.div
                  className="mt-6 flex justify-center space-x-3"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                >
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        ['surreal-accent-1', 'surreal-accent-2', 'surreal-accent-3', 'surreal-accent-4', 'surreal-accent-1'][i]
                      }`}
                      animate={{ 
                        scale: [1, 1.5, 1], 
                        opacity: [0.5, 1, 0.5]
                      }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                    />
                  ))}
                </motion.div>
              </div>

              <motion.div
                className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-surreal-accent-1/30"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                className="absolute -bottom-2 -left-2 w-6 h-6 rounded-full bg-surreal-accent-2/30"
                animate={{ scale: [1.5, 1, 1.5], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}