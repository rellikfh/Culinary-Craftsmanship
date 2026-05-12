import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, Check } from 'lucide-react';

export function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[#1C1C1A] text-[#EBEAE5] font-sans overflow-hidden selection:bg-[#A67C52] selection:text-[#1C1C1A]">
      <style dangerouslySetContent={{
        __html: `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&display=swap');
        
        .font-serif { font-family: 'Cormorant Garamond', serif; }
        .font-sans { font-family: 'DM Sans', sans-serif; }
        
        .reveal {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal.in-view {
          opacity: 1;
          transform: translateY(0);
        }
        .reveal-delay-1 { transition-delay: 100ms; }
        .reveal-delay-2 { transition-delay: 200ms; }
        .reveal-delay-3 { transition-delay: 300ms; }
        
        .hero-img {
          animation: slowZoom 20s ease-out forwards;
        }
        @keyframes slowZoom {
          from { transform: scale(1.05); }
          to { transform: scale(1); }
        }

        .clip-text {
          clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
        }
        .clip-text > * {
          transform: translateY(100%);
          opacity: 0;
          animation: slideUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .clip-text:nth-child(1) > * { animation-delay: 0.1s; }
        .clip-text:nth-child(2) > * { animation-delay: 0.2s; }
        .clip-text:nth-child(3) > * { animation-delay: 0.3s; }
        
        @keyframes slideUp {
          to { transform: translateY(0); opacity: 1; }
        }

        .nav-glass {
          background: rgba(28, 28, 26, 0.7);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(235, 234, 229, 0.05);
        }

        .btn-hover {
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .btn-hover:hover {
          background-color: #EBEAE5;
          color: #1C1C1A;
        }
        
        .image-parallax {
          background-attachment: fixed;
          background-position: center;
          background-repeat: no-repeat;
          background-size: cover;
        }
        `
      }} />

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'nav-glass py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="text-xs uppercase tracking-[0.2em] font-medium hidden md:block">
            Lyon, France
          </div>
          <div className="font-serif text-3xl font-medium tracking-wide">
            Lame & Co.
          </div>
          <div className="flex items-center gap-8 text-sm uppercase tracking-[0.1em]">
            <a href="#collection" className="hidden md:block hover:text-[#A67C52] transition-colors duration-300">Collection</a>
            <a href="#atelier" className="hidden md:block hover:text-[#A67C52] transition-colors duration-300">Atelier</a>
            <button className="border border-[#EBEAE5]/30 px-6 py-2 rounded-full hover:bg-[#EBEAE5] hover:text-[#1C1C1A] transition-all duration-300">
              Shop
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/cutlery-hero.png" 
            alt="Lame & Co. Chef Knife" 
            className="w-full h-full object-cover hero-img object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1A] via-[#1C1C1A]/20 to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <div className="mb-4 text-sm uppercase tracking-[0.3em] text-[#A67C52] opacity-0 animate-[slideUp_1s_forwards] delay-300">
            Heritage Forged in Steel
          </div>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl leading-[0.9] font-light mb-8">
            <div className="clip-text"><div>Precision.</div></div>
            <div className="clip-text"><div>Intention.</div></div>
            <div className="clip-text"><div className="italic text-[#A67C52]">Eternity.</div></div>
          </h1>
          <div className="clip-text">
            <p className="text-lg md:text-xl text-[#EBEAE5]/70 max-w-lg mx-auto font-light leading-relaxed">
              Single-billet high-carbon steel, hand-finished by master bladesmiths in Lyon. Made for those who cook with conviction.
            </p>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-0 animate-[slideUp_1s_forwards] delay-700">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#EBEAE5]/50">Scroll to explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#A67C52] to-transparent"></div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 md:py-48 px-6 bg-[#181816]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="reveal">
            <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-tight">
              The absence of clutter <br />
              <span className="italic text-[#A67C52]">is the message.</span>
            </h2>
            <p className="text-[#EBEAE5]/70 text-lg leading-relaxed mb-8 font-light max-w-md">
              We do not decorate. We distill. Every curve of the handle, every taper of the blade exists to serve a singular purpose: perfect balance. 
            </p>
            <p className="text-[#EBEAE5]/70 text-lg leading-relaxed mb-12 font-light max-w-md">
              When you hold a Lame & Co. knife, you feel the weight of centuries of metallurgical tradition, stripped of everything unnecessary. It is quiet luxury in its most elemental form.
            </p>
            <button className="flex items-center gap-4 group text-[#A67C52] uppercase tracking-[0.1em] text-sm font-medium">
              <span className="border-b border-transparent group-hover:border-[#A67C52] transition-colors pb-1">Read our manifesto</span>
              <ArrowRight size={16} className="transform group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
          <div className="relative aspect-[3/4] w-full max-w-md mx-auto reveal reveal-delay-1">
            <img 
              src="/__mockup/images/cutlery-paring.png" 
              alt="Paring Knife" 
              className="w-full h-full object-cover rounded-sm grayscale-[20%] contrast-125"
            />
            <div className="absolute inset-0 bg-[#1C1C1A]/10 mix-blend-overlay"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#A67C52]/10 rounded-full blur-2xl"></div>
          </div>
        </div>
      </section>

      {/* The Material / Macro Section */}
      <section className="relative py-32 overflow-hidden border-y border-[#EBEAE5]/5">
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/cutlery-steel.png" 
            alt="Steel Macro Texture" 
            className="w-full h-full object-cover opacity-30 image-parallax"
          />
          <div className="absolute inset-0 bg-[#1C1C1A]/60"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center reveal">
          <div className="text-xs uppercase tracking-[0.3em] text-[#A67C52] mb-6">High-Carbon Perfection</div>
          <h2 className="font-serif text-5xl md:text-7xl mb-12">Born in Fire, <br/>Refined in Silence.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left mt-24">
            <div className="reveal reveal-delay-1 border-l border-[#A67C52]/30 pl-6">
              <h3 className="text-xl font-serif mb-4 text-[#A67C52]">1095 Carbon Steel</h3>
              <p className="text-sm text-[#EBEAE5]/60 leading-relaxed font-light">Sourced from small-batch foundries, yielding an edge that remains brutally sharp through intense service.</p>
            </div>
            <div className="reveal reveal-delay-2 border-l border-[#A67C52]/30 pl-6">
              <h3 className="text-xl font-serif mb-4 text-[#A67C52]">Burl Walnut</h3>
              <p className="text-sm text-[#EBEAE5]/60 leading-relaxed font-light">Handles carved from fallen century-old walnut trees, offering warmth and a grip that remembers your hand.</p>
            </div>
            <div className="reveal reveal-delay-3 border-l border-[#A67C52]/30 pl-6">
              <h3 className="text-xl font-serif mb-4 text-[#A67C52]">Brass Rivets</h3>
              <p className="text-sm text-[#EBEAE5]/60 leading-relaxed font-light">Hand-peened solid brass pins that will develop a unique patina over decades of continuous use.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section id="collection" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 reveal">
            <div>
              <h2 className="font-serif text-5xl md:text-6xl mb-4">The Core Collection</h2>
              <p className="text-[#EBEAE5]/60 max-w-md font-light">The essential instruments for the uncompromising kitchen. No superfluous shapes, just mastery.</p>
            </div>
            <button className="hidden md:block border-b border-[#A67C52] text-[#A67C52] pb-1 uppercase tracking-[0.1em] text-xs hover:text-[#EBEAE5] hover:border-[#EBEAE5] transition-colors">
              View All Instruments
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "The 8\" Chef",
                desc: "The anchor of the kitchen. Relentless geometry for precise rocking and chopping.",
                price: "€345",
                img: "/__mockup/images/cutlery-collection.png"
              },
              {
                name: "The 3.5\" Paring",
                desc: "Nimble and exact. For work done off the board and detailed articulation.",
                price: "€185",
                img: "/__mockup/images/cutlery-paring.png"
              },
              {
                name: "The 6\" Utility",
                desc: "The agile intermediary. Perfect for boning, trimming, and intricate cuts.",
                price: "€260",
                img: "/__mockup/images/cutlery-hero.png"
              }
            ].map((item, i) => (
              <div key={i} className={`group cursor-pointer reveal reveal-delay-${i+1}`}>
                <div className="relative aspect-[4/5] bg-[#181816] mb-6 overflow-hidden flex items-center justify-center p-8">
                  <div className="absolute inset-0 bg-[#A67C52]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover mix-blend-luminosity opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  <div className="absolute top-4 right-4 bg-[#1C1C1A] text-[#EBEAE5] text-xs px-3 py-1 uppercase tracking-widest z-20">
                    {item.price}
                  </div>
                </div>
                <h3 className="font-serif text-2xl mb-2 group-hover:text-[#A67C52] transition-colors">{item.name}</h3>
                <p className="text-sm text-[#EBEAE5]/60 font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video / Lifestyle Section */}
      <section className="py-24 bg-[#181816]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="relative aspect-[21/9] w-full overflow-hidden reveal">
            <img 
              src="/__mockup/images/cutlery-lifestyle.png" 
              alt="Chef using knife" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#1C1C1A]/40 flex items-center justify-center">
              <button className="w-24 h-24 rounded-full border border-[#EBEAE5]/30 flex items-center justify-center bg-[#1C1C1A]/40 backdrop-blur-md hover:bg-[#EBEAE5] hover:text-[#1C1C1A] transition-all duration-500 group">
                <Play className="ml-1 fill-current w-8 h-8" />
              </button>
            </div>
            <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 max-w-sm">
              <p className="font-serif text-2xl md:text-3xl italic">"A knife should feel like an inevitable extension of the hand."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center reveal">
          <div className="w-12 h-12 border border-[#A67C52] rounded-full flex items-center justify-center mx-auto mb-8 text-[#A67C52]">
            <Check size={20} />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">The Century Guarantee</h2>
          <p className="text-lg text-[#EBEAE5]/70 font-light leading-relaxed mb-12">
            We forge our blades to outlive us. Every Lame & Co. knife is backed by a lifetime guarantee against material defects and includes complimentary sharpening at our Lyon atelier for as long as you own it.
          </p>
          <button className="px-8 py-4 bg-[#EBEAE5] text-[#1C1C1A] uppercase tracking-[0.15em] text-sm font-semibold hover:bg-[#A67C52] hover:text-white transition-colors duration-300">
            Explore Ownership
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-24 pb-12 px-6 border-t border-[#EBEAE5]/10 bg-[#141413]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
            <div className="md:col-span-2">
              <div className="font-serif text-4xl mb-6">Lame & Co.</div>
              <p className="text-[#EBEAE5]/50 font-light max-w-sm mb-8">
                Studio cutlery born in Lyon, France. Forged in fire, refined in silence, designed for eternity.
              </p>
              <div className="flex items-center gap-4">
                <input 
                  type="email" 
                  placeholder="Enter email for atelier updates" 
                  className="bg-transparent border-b border-[#EBEAE5]/30 pb-2 px-0 focus:outline-none focus:border-[#A67C52] text-sm font-light w-64 transition-colors"
                />
                <button className="uppercase text-xs tracking-widest text-[#A67C52] hover:text-[#EBEAE5] transition-colors">Subscribe</button>
              </div>
            </div>
            <div>
              <h4 className="uppercase text-xs tracking-[0.2em] mb-6 text-[#EBEAE5]/40">Shop</h4>
              <ul className="space-y-4 text-sm font-light text-[#EBEAE5]/70">
                <li><a href="#" className="hover:text-[#A67C52] transition-colors">Chef Knives</a></li>
                <li><a href="#" className="hover:text-[#A67C52] transition-colors">Paring Knives</a></li>
                <li><a href="#" className="hover:text-[#A67C52] transition-colors">Sets & Blocks</a></li>
                <li><a href="#" className="hover:text-[#A67C52] transition-colors">Maintenance</a></li>
              </ul>
            </div>
            <div>
              <h4 className="uppercase text-xs tracking-[0.2em] mb-6 text-[#EBEAE5]/40">Atelier</h4>
              <ul className="space-y-4 text-sm font-light text-[#EBEAE5]/70">
                <li><a href="#" className="hover:text-[#A67C52] transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-[#A67C52] transition-colors">The Forge</a></li>
                <li><a href="#" className="hover:text-[#A67C52] transition-colors">Sharpening Service</a></li>
                <li><a href="#" className="hover:text-[#A67C52] transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[#EBEAE5]/10 text-xs text-[#EBEAE5]/40 font-light">
            <p>&copy; {new Date().getFullYear()} Lame & Co. All rights reserved.</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-[#EBEAE5] transition-colors">Terms</a>
              <a href="#" className="hover:text-[#EBEAE5] transition-colors">Privacy</a>
              <a href="#" className="hover:text-[#EBEAE5] transition-colors">Instagram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
