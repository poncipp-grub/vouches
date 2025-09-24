import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import HeroSection from "./HeroSection";
import TierCards from "./TierCards";
import ComparisonSection from "./ComparisonSection";
import { Shield, Star, Users, Clock, Zap, CheckCircle } from "lucide-react";

const Home = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen ultra-dark-bg text-white overflow-x-hidden">
      {/* Fixed background with enhanced parallax */}
      <div className="fixed inset-0 ultra-dark-bg z-0">
        {/* Enhanced grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,255,194,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,45,156,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            transform: `translateY(${scrollY * 0.1}px)`,
          }}
        />
        
        {/* Enhanced floating geometric shapes */}
        <div 
          className="absolute top-1/4 left-1/6 w-40 h-40 border border-[#00FFC2]/20 rotate-45"
          style={{ transform: `rotate(${45 + scrollY * 0.05}deg)` }}
        />
        <div 
          className="absolute top-3/4 right-1/6 w-32 h-32 border border-[#FF2D9C]/15 rotate-12"
          style={{ transform: `rotate(${12 - scrollY * 0.03}deg)` }}
        />
        <div 
          className="absolute top-1/2 left-3/4 w-24 h-24 bg-[#FF7A00]/10 rounded-full blur-xl"
          style={{ transform: `translateY(${scrollY * 0.2}px)` }}
        />
        <div 
          className="absolute bottom-1/4 left-1/3 w-16 h-16 border-2 border-[#00FFC2]/25 rounded-full"
          style={{ transform: `scale(${1 + Math.sin(scrollY * 0.01) * 0.1})` }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10">
        <HeroSection />
        
        {/* Enhanced parallax section divider */}
        <div 
          className="relative h-40 overflow-hidden"
          style={{ transform: `translateY(${scrollY * 0.4}px)` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black via-[#00FFC2]/5 to-black"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="flex items-center space-x-4">
              <div className="w-1 h-20 bg-gradient-to-b from-transparent via-[#00FFC2] to-transparent"></div>
              <div className="text-center">
                <div className="w-3 h-3 bg-[#00FFC2] rounded-full mb-2 animate-pulse"></div>
                <div className="w-2 h-2 bg-[#FF2D9C] rounded-full mb-2 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                <div className="w-1 h-1 bg-[#FF7A00] rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
              </div>
              <div className="w-1 h-20 bg-gradient-to-b from-transparent via-[#FF2D9C] to-transparent"></div>
            </div>
          </div>
        </div>
        
        <TierCards />
        
        {/* Enhanced parallax divider */}
        <div 
          className="relative h-32 overflow-hidden"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black via-[#FF2D9C]/8 to-black"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="flex space-x-3">
              <div className="w-3 h-3 bg-[#00FFC2]/60 rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-[#FF2D9C]/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-3 h-3 bg-[#FF7A00]/60 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        </div>
        
        <ComparisonSection />

        {/* Enhanced Stats Section */}
        <section className="py-32 relative overflow-hidden">
          <div 
            className="absolute inset-0"
            style={{ transform: `translateY(${scrollY * 0.2}px)` }}
          >
            <div className="absolute top-1/4 left-1/4 w-96 h-2 bg-gradient-to-r from-transparent via-[#00FFC2]/10 to-transparent blur-sm rotate-45"></div>
            <div className="absolute bottom-1/4 right-1/4 w-64 h-2 bg-gradient-to-l from-transparent via-[#FF2D9C]/15 to-transparent blur-sm -rotate-45"></div>
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              className="text-center mb-20"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 glass-card border border-[#00FFC2]/40 rounded-full mb-8"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Star className="w-4 h-4 text-[#00FFC2]" />
                <span className="text-sm font-mono text-white/90 tracking-wider">PROVEN RESULTS</span>
              </motion.div>

              <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">
                TRUSTED BY
                <br />
                <span className="text-gray-400">THOUSANDS</span>
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-[#00FFC2] to-[#FF2D9C] mx-auto"></div>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {[
                { value: "15,000+", label: "VOUCHES DELIVERED", icon: CheckCircle, color: "#00FFC2" },
                { value: "99.9%", label: "SUCCESS RATE", icon: Shield, color: "#FF2D9C" },
                { value: "8,500+", label: "VERIFIED CLIENTS", icon: Users, color: "#FF7A00" },
                { value: "24/7", label: "SUPPORT UPTIME", icon: Clock, color: "#00FFC2" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center p-8 glass-card hover:glass-card-hover transition-all duration-500 group cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -8,
                  }}
                  style={{
                    borderColor: `${stat.color}40`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 0 30px ${stat.color}30`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div className="mb-4 flex justify-center">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center border-2 group-hover:scale-110 transition-all duration-300"
                      style={{ 
                        borderColor: stat.color,
                        backgroundColor: `${stat.color}20`,
                      }}
                    >
                      <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
                    </div>
                  </div>
                  <p className="text-4xl md:text-5xl font-black text-white mb-3 group-hover:scale-105 transition-all duration-300">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-400 font-bold tracking-wider font-mono">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Enhanced Testimonials */}
        <section className="py-32 relative">
          <div className="container mx-auto px-4">
            <motion.div
              className="text-center mb-20"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 glass-card border border-[#FF2D9C]/40 rounded-full mb-8"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Users className="w-4 h-4 text-[#FF2D9C]" />
                <span className="text-sm font-mono text-white/90 tracking-wider">CLIENT FEEDBACK</span>
              </motion.div>

              <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">
                SUCCESS
                <br />
                <span className="text-gray-400">STORIES</span>
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-[#FF2D9C] to-[#FF7A00] mx-auto"></div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {[
                {
                  quote: "Elite tier completely transformed my server's reputation overnight. The verification process was seamless and professional.",
                  author: "DISCORD SERVER OWNER",
                  tier: "ELITE CLIENT",
                  rating: 5,
                  color: "#00FFC2"
                },
                {
                  quote: "Premium vouches gave my community the credibility boost it needed. Support team was incredibly responsive throughout.",
                  author: "COMMUNITY MANAGER",
                  tier: "PREMIUM CLIENT",
                  rating: 5,
                  color: "#FF2D9C"
                },
                {
                  quote: "Standard tier provided excellent value. Fast delivery and authentic-looking vouches that actually improved my standing.",
                  author: "DISCORD MODERATOR",
                  tier: "STANDARD CLIENT",
                  rating: 5,
                  color: "#FF7A00"
                },
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  className="relative p-8 glass-card hover:glass-card-hover transition-all duration-500 group cursor-pointer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    y: -8, 
                    scale: 1.02,
                  }}
                  style={{
                    borderColor: `${testimonial.color}40`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 0 30px ${testimonial.color}20`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {/* Quote mark */}
                  <div 
                    className="absolute top-4 left-4 text-6xl font-black opacity-30 group-hover:opacity-50 transition-opacity duration-300"
                    style={{ color: testimonial.color }}
                  >
                    "
                  </div>
                  
                  <div className="relative z-10 pt-8">
                    {/* Star rating */}
                    <div className="flex justify-center mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star 
                          key={i} 
                          className="w-5 h-5 fill-current" 
                          style={{ color: testimonial.color }}
                        />
                      ))}
                    </div>

                    <p className="text-gray-300 mb-8 leading-relaxed italic text-lg">
                      {testimonial.quote}
                    </p>
                    
                    <div className="border-t border-gray-700 pt-6">
                      <p className="text-white font-bold text-sm tracking-wider mb-1">
                        {testimonial.author}
                      </p>
                      <p 
                        className="text-xs font-mono tracking-wider"
                        style={{ color: testimonial.color }}
                      >
                        {testimonial.tier}
                      </p>
                    </div>
                  </div>

                  {/* Hover particles */}
                  <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute top-4 right-4 w-1 h-1 rounded-full animate-ping" style={{ backgroundColor: testimonial.color }}></div>
                    <div className="absolute bottom-4 left-4 w-1 h-1 rounded-full animate-ping" style={{ backgroundColor: testimonial.color, animationDelay: '0.5s' }}></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Enhanced Footer */}
        <footer className="py-20 border-t border-gray-800 relative">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
              <div className="md:col-span-2">
                <h3 className="text-3xl font-black text-white mb-6 tracking-wider">
                  DISCORD VOUCHES
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6 text-lg">
                  Premium verification services for Discord communities. 
                  Building trust through authentic credibility and manual verification processes.
                </p>
                <div className="flex items-center gap-4">
                  {[
                    { icon: Shield, color: "#00FFC2", label: "VERIFIED" },
                    { icon: Zap, color: "#FF2D9C", label: "INSTANT" },
                    { icon: CheckCircle, color: "#FF7A00", label: "TRUSTED" },
                  ].map((badge, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-2 px-3 py-2 glass-card rounded-full hover:scale-105 transition-all duration-300"
                      style={{ borderColor: `${badge.color}40` }}
                    >
                      <badge.icon className="w-4 h-4" style={{ color: badge.color }} />
                      <span className="text-xs font-mono text-gray-400">{badge.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-black text-white mb-6 tracking-wider">
                  LEGAL & COMPLIANCE
                </h4>
                <ul className="text-gray-400 space-y-3 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-[#00FFC2] rounded-full"></div>
                    No impersonation permitted
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-[#FF2D9C] rounded-full"></div>
                    Discord TOS compliant
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-[#FF7A00] rounded-full"></div>
                    Buyer usage responsibility
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-[#00FFC2] rounded-full"></div>
                    48-hour dispute resolution
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-black text-white mb-6 tracking-wider">
                  SUPPORT & GUARANTEES
                </h4>
                <ul className="text-gray-400 space-y-3 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-[#00FFC2] rounded-full"></div>
                    24/7 Customer Support
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-[#FF2D9C] rounded-full"></div>
                    Instant Delivery Tracking
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-[#FF7A00] rounded-full"></div>
                    Refund Protection
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-[#00FFC2] rounded-full"></div>
                    Manual Verification
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="text-center border-t border-gray-800 pt-12">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-0.5 bg-gradient-to-r from-[#00FFC2] via-[#FF2D9C] to-[#FF7A00]"></div>
              </div>
              <p className="text-gray-500 text-sm font-mono mb-2">
                © {new Date().getFullYear()} DISCORD VOUCHES. ALL RIGHTS RESERVED.
              </p>
              <p className="text-gray-600 text-xs font-mono">
                NOT AFFILIATED WITH DISCORD, INC. | MANUAL VERIFICATION SERVICES
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Home;