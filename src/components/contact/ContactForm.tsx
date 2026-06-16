import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Check } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="cyber-card p-8 cyber-glow-hover">
        <div className="cyber-card-corner cyber-card-corner-tl" />
        <div className="cyber-card-corner cyber-card-corner-tr" />
        <div className="cyber-card-corner cyber-card-corner-bl" />
        <div className="cyber-card-corner cyber-card-corner-br" />
        <div className="cyber-scan-overlay" />
        
        <form onSubmit={handleSubmit} className="space-y-6 cyber-card-inner">
          <div className="flex items-center justify-center mb-6">
            <span className="font-mono text-cyber-cyan text-xs tracking-widest">
              <span className="text-cyber-green">{'>'}</span> INITIATE_CONTACT_PROTOCOL <span className="text-cyber-green">{'<'}</span>
            </span>
          </div>
          
          <div>
            <label className="block font-mono text-sm text-cyber-cyan mb-2 flex items-center">
              <span className="text-cyber-purple mr-2">[01]</span> 姓名
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-cyber-bg border border-cyber-cyan/30 text-cyber-text font-mono focus:border-cyber-cyan focus:shadow-neon-cyan outline-none transition-all duration-300 cyber-input"
              placeholder="请输入您的姓名"
            />
          </div>
          
          <div>
            <label className="block font-mono text-sm text-cyber-cyan mb-2 flex items-center">
              <span className="text-cyber-purple mr-2">[02]</span> 邮箱
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-cyber-bg border border-cyber-cyan/30 text-cyber-text font-mono focus:border-cyber-cyan focus:shadow-neon-cyan outline-none transition-all duration-300 cyber-input"
              placeholder="请输入您的邮箱"
            />
          </div>
          
          <div>
            <label className="block font-mono text-sm text-cyber-cyan mb-2 flex items-center">
              <span className="text-cyber-purple mr-2">[03]</span> 消息
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-3 bg-cyber-bg border border-cyber-cyan/30 text-cyber-text font-mono focus:border-cyber-cyan focus:shadow-neon-cyan outline-none transition-all duration-300 resize-none cyber-input"
              placeholder="请输入您的消息"
            />
          </div>
          
          <motion.button
            type="submit"
            className={`w-full py-4 font-rajdhani text-lg font-bold transition-all duration-300 flex items-center justify-center space-x-2 cyber-btn ${
              isSubmitted
                ? 'bg-cyber-green/20 border border-cyber-green text-cyber-green'
                : 'bg-cyber-pink/20 border border-cyber-pink text-cyber-pink hover:bg-cyber-pink hover:text-cyber-bg border-glow-pink'
            }`}
            whileHover={!isSubmitted ? { scale: 1.02 } : {}}
            whileTap={!isSubmitted ? { scale: 0.98 } : {}}
            disabled={isSubmitted}
          >
            {isSubmitted ? (
              <>
                <Check size={20} />
                <span className="text-cyber-green">消息已发送</span>
              </>
            ) : (
              <>
                <Send size={20} />
                <span>{'>'} 发送消息</span>
              </>
            )}
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
}
