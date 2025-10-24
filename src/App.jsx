import React, { useState, useEffect, useRef } from 'react';
import { Leaf, Database, Smartphone, Sparkles, X } from 'lucide-react';

// Import images from public folder
const farmerImage = '/farmer.jpg';
const mapherbImage = '/mapherb.png';
const ashwagandhaImage = '/images.jpg';
const indiaHerbsImage = '/indiaherbs.jpg';
const qrCodeImage = '/qr.png';

function QRModal({ isOpen, onClose }) {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center animate-fade-in">
      <div className="bg-[#3a345b]/95 backdrop-blur-xl rounded-3xl p-12 max-w-xl w-[90%] relative animate-scale-in">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-3xl hover:rotate-90 transition-transform"
        >
          <X />
        </button>
        <h2 className="text-2xl font-serif text-center mb-4">Herb Details</h2>
        <div className="bg-white rounded-lg w-48 h-48 mx-auto my-8">
          <img 
            src={qrUrl}
            alt="QR Code"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="text-left">
          <h3 className="font-serif text-[#f3c8dd] mb-4">Ashwagandha Root (Withania somnifera)</h3>
          <div className="space-y-2 divide-y divide-white/10">
            <DetailRow label="Batch ID" value="ASH-2025-0142" />
            <DetailRow label="Farm Location" value="Rajasthan, India" />
            <DetailRow label="Harvest Date" value="15 Sept 2025" />
            <DetailRow label="Certification" value="Organic, FSSAI" />
            <DetailRow label="Blockchain TX" value="0x7a9f...3e2b" />
            <DetailRow label="Quality Score" value="98/100 ⭐" valueClass="text-[#89a377]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value, valueClass = "" }) {
  return (
    <div className="flex justify-between py-2">
      <span>{label}:</span>
      <strong className={valueClass}>{value}</strong>
    </div>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [modalOpen, setModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 80;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.fillStyle = `rgba(243, 200, 221, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });
      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navigateTo = (section) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#3a345b] to-[#4b1535] text-white overflow-x-hidden">
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-0" />
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#3a345b]/95 shadow-lg' : 'bg-[#3a345b]/70'} backdrop-blur-xl p-4`}>
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="text-2xl font-bold bg-gradient-to-r from-[#f3c8dd] to-[#d183a9] bg-clip-text text-transparent">
            🌿 HerbChain
          </div>
          <ul className="flex gap-8">
            <li><button onClick={() => navigateTo('home')} className="hover:text-[#d183a9] transition-colors">Home</button></li>
            <li><button onClick={() => navigateTo('about')} className="hover:text-[#d183a9] transition-colors">About</button></li>
            <li><button onClick={() => navigateTo('journey')} className="hover:text-[#d183a9] transition-colors">Herb Journey</button></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      {activeSection === 'home' && (
        <section className="min-h-screen flex items-center justify-center text-center px-4 pt-20 relative z-10">
          <div className="animate-fade-in">
            <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-[#f3c8dd] via-[#d183a9] to-[#89a377] bg-clip-text text-transparent">
              Ayurvedic Herb Traceability
            </h1>
            <p className="text-2xl mb-4 text-[#f3c8dd]">Powered by Blockchain Technology</p>
            <p className="text-lg mb-8 text-white/70">Track your herbs from farm to pharmacy with complete transparency</p>
            <button 
              onClick={() => navigateTo('journey')}
              className="px-10 py-4 bg-gradient-to-r from-[#d183a9] to-[#71557a] rounded-2xl font-semibold shadow-lg hover:scale-105 transition-transform"
            >
              Explore Journey
            </button>
          </div>
        </section>
      )}

      {/* About Section */}
      {activeSection === 'about' && (
        <section className="min-h-screen flex items-center justify-center px-4 pt-20 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl">
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:transform hover:-translate-y-2 transition-all">
              <Database className="w-12 h-12 mb-4 text-[#d183a9]" />
              <h3 className="text-2xl font-bold mb-4 text-[#d183a9]">Blockchain Security</h3>
              <p>Immutable records ensure authenticity and prevent tampering throughout the supply chain.</p>
            </div>
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:transform hover:-translate-y-2 transition-all">
              <Smartphone className="w-12 h-12 mb-4 text-[#d183a9]" />
              <h3 className="text-2xl font-bold mb-4 text-[#d183a9]">QR Code Tracking</h3>
              <p>Scan any product to instantly access its complete journey from cultivation to consumer.</p>
            </div>
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:transform hover:-translate-y-2 transition-all">
              <Sparkles className="w-12 h-12 mb-4 text-[#d183a9]" />
              <h3 className="text-2xl font-bold mb-4 text-[#d183a9]">Quality Assurance</h3>
              <p>Verify authenticity, purity, and quality standards at every step of the herb's journey.</p>
            </div>
          </div>
        </section>
      )}

      {/* Journey Section */}
      {activeSection === 'journey' && (
        <section className="min-h-screen flex flex-col items-center justify-center px-4 pt-20 relative z-10">
          <h2 className="text-5xl font-bold mb-8">Herb Journey Demo</h2>
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 max-w-4xl w-full">
            <h3 className="text-3xl font-serif mb-8 text-[#f3c8dd]">Ashwagandha Root</h3>
            <div className="flex justify-between mb-8 relative">
              <div className="absolute top-8 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-[#89a377] to-[#d183a9]" />
              {[
                { num: 1, label: 'Cultivation', sub: 'Organic Farm', action: () => navigateTo('cultivation') },
                { num: 2, label: 'Harvesting', sub: 'Quality Check', action: () => navigateTo('harvest') },
                { num: 3, label: 'Processing', sub: 'Certified Lab', action: () => navigateTo('processing') },
                { num: 4, label: 'Distribution', sub: 'Your Pharmacy', action: () => navigateTo('consumer') }
              ].map(step => (
                <div key={step.num} className="flex flex-col items-center text-center flex-1 relative z-10">
                  <button
                    onClick={step.action}
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-[#89a377] to-[#d183a9] flex items-center justify-center text-2xl font-bold mb-4 shadow-lg hover:scale-110 transition-transform"
                  >
                    {step.num}
                  </button>
                  <h4 className="font-semibold">{step.label}</h4>
                  <p className="text-sm mt-2 text-white/70">{step.sub}</p>
                </div>
              ))}
            </div>
            <button 
              onClick={() => setModalOpen(true)}
              className="w-full mt-8 px-10 py-4 bg-gradient-to-r from-[#d183a9] to-[#71557a] rounded-2xl font-semibold shadow-lg hover:scale-105 transition-transform"
            >
              Scan QR Code
            </button>
          </div>
          
          {/* Ending Quote */}
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-10 border border-white/10 max-w-4xl w-full mt-12 text-center">
            <div className="h-0.5 bg-gradient-to-r from-[#89a377] to-[#d183a9] rounded mb-6" />
            <blockquote className="text-2xl font-serif text-[#f3c8dd] mb-4">
              "When technology meets tradition, Ayurveda finds its true roots."
            </blockquote>
            <cite className="text-white/80 font-semibold">— HerbChain Traceability Network</cite>
          </div>
        </section>
      )}

      {/* Cultivation Detail */}
      {activeSection === 'cultivation' && (
        <section className="min-h-screen flex flex-col items-center justify-center px-4 pt-20 relative z-10">
          <h2 className="text-4xl font-bold mb-6">Ashwagandha Cultivation</h2>
          <div className="rounded-3xl w-full max-w-2xl h-64 mb-8 overflow-hidden">
            <img 
              src={ashwagandhaImage}
              alt="Ashwagandha Farm"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 max-w-4xl mb-8">
            <p className="text-lg leading-relaxed mb-4 text-[#f3c8dd]">
              Known as Indian Ginseng, <span className="text-[#e3b7d2] font-medium">Ashwagandha (Withania somnifera)</span> has been a cornerstone of Ayurvedic medicine for over 3,000 years.
            </p>
            <p className="text-lg leading-relaxed mb-4 text-[#f3c8dd]">
              Cultivated across India's dry regions, this herb strengthens immunity, relieves stress, and boosts vitality — making it one of the most in-demand medicinal plants worldwide.
            </p>
            <p className="text-lg leading-relaxed text-[#f3c8dd]">
              Our blockchain-powered traceability system ensures every Ashwagandha root can be traced from its soil of origin to your final Ayurvedic product, ensuring authenticity, purity, and sustainability.
            </p>
          </div>

          <h3 className="text-3xl font-bold mb-8 text-[#f3c8dd]">Cultivation Journey</h3>
          <div className="max-w-4xl w-full space-y-6 mb-8">
            {[
              { emoji: '1️⃣', title: 'Land Preparation', desc: 'Sandy loam soil, well-drained, rich in organic matter.' },
              { emoji: '2️⃣', title: 'Sowing Season', desc: 'June to July (with the onset of monsoon).' },
              { emoji: '3️⃣', title: 'Irrigation & Growth', desc: 'Light watering during dry spells; plant height reaches 30–75 cm in 100–120 days.' },
              { emoji: '4️⃣', title: 'Harvesting', desc: 'Roots are harvested in January–March when berries turn red.' },
              { emoji: '5️⃣', title: 'Drying & Grading', desc: 'Roots are cleaned, sun-dried, and sorted by thickness & color.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all">
                <h4 className="text-xl font-bold text-[#f3c8dd] mb-2">{item.emoji} {item.title}</h4>
                <p className="text-[#f3c8dd]/80">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 max-w-4xl w-full mb-8 text-center">
            <p className="text-lg text-[#f3c8dd]">
              🪩 Each of these stages is recorded on our blockchain ledger using GPS-tagged entries — creating a transparent, immutable history.
            </p>
          </div>

          <button onClick={() => navigateTo('journey')} className="px-8 py-3 bg-gradient-to-r from-[#d183a9] to-[#71557a] rounded-xl font-semibold hover:scale-105 transition-transform">
            Back to Journey
          </button>
        </section>
      )}

      {/* Harvest Data */}
      {activeSection === 'harvest' && (
        <section className="min-h-screen flex flex-col items-center justify-center px-4 pt-20 relative z-10">
          <h2 className="text-4xl font-bold mb-8 text-[#f3c8dd]">Live Blockchain Record 🔗</h2>
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 max-w-4xl w-full mb-8">
            <h3 className="text-2xl font-bold text-[#f3c8dd] mb-6">Collection Event</h3>
            <div className="space-y-4">
              {[
                ['Species', 'Withania somnifera'],
                ['Location', '21.356° N, 75.438° E (Nagpur District)'],
                ['Collector', 'Rajesh Patil'],
                ['Harvest Date', '18-Feb-2025'],
                ['Soil pH', '7.1'],
                ['Moisture', '12%'],
                ['Sustainability Certificate', '✅ Verified']
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                  <span className="text-[#f3c8dd]/80">{label}</span>
                  <strong className="text-[#f3c8dd]">{value}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 max-w-4xl w-full mb-8">
            <h3 className="text-2xl font-bold text-[#f3c8dd] mb-6">Quality Test Results</h3>
            <div className="space-y-4">
              {[
                ['Pesticide Level', 'Safe'],
                ['DNA Barcode', 'Match'],
                ['Lab Report ID', 'QA-ASH-22025']
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                  <span className="text-[#f3c8dd]/80">{label}</span>
                  <strong className="text-[#f3c8dd]">{value}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 max-w-md w-full mb-8 text-center">
            <h3 className="text-xl font-bold text-[#f3c8dd] mb-4">Scan for More Details</h3>
            <div className="bg-white rounded-xl w-48 h-48 mx-auto mb-4 flex items-center justify-center p-2">
              <img 
                src={qrCodeImage}
                alt="Scan for traceability details"
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-sm text-[#f3c8dd]/80">Scan to verify complete traceability record</p>
          </div>

          <button onClick={() => navigateTo('journey')} className="px-8 py-3 bg-gradient-to-r from-[#d183a9] to-[#71557a] rounded-xl font-semibold hover:scale-105 transition-transform">
            Back to Journey
          </button>
        </section>
      )}

      {/* Processing */}
      {activeSection === 'processing' && (
        <section className="min-h-screen flex flex-col items-center justify-center px-4 pt-20 relative z-10">
          <h2 className="text-4xl font-bold mb-8 text-[#f3c8dd]">Harvest Geo-Map 🗺️</h2>
          
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 max-w-4xl w-full mb-8">
            <div className="relative w-full h-96 mb-6 rounded-2xl overflow-hidden">
              <img 
                src={mapherbImage}
                alt="Interactive Harvest Map"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white/5 p-4 rounded-xl">
                <strong className="text-[#f3c8dd]">Madhya Pradesh</strong>
                <p className="text-white/70 mt-1">GPS: 22.8° N, 75.9° E</p>
                <p className="text-white/70">Collector: Rani Bai</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl">
                <strong className="text-[#f3c8dd]">Rajasthan</strong>
                <p className="text-white/70 mt-1">GPS: 26.5° N, 73.8° E</p>
                <p className="text-white/70">Collector: Vikram Singh</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl">
                <strong className="text-[#f3c8dd]">Nagpur</strong>
                <p className="text-white/70 mt-1">GPS: 21.1° N, 79.0° E</p>
                <p className="text-white/70">Collector: Anita Deshmukh</p>
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-bold mb-6 text-[#f3c8dd]">🧪 From Farm to Formulation</h2>
          
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 max-w-4xl w-full mb-8">
            <h3 className="text-2xl font-bold text-[#f3c8dd] mb-6">Testing Laboratory</h3>
            <p className="mb-4">HerbChain Labs Pvt. Ltd.</p>
            <h4 className="text-lg font-bold text-[#f3c8dd] mb-3">Tests Conducted</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><span className="text-[#89a377]">✓</span> Moisture (≤ 10%)</li>
              <li className="flex items-center gap-2"><span className="text-[#89a377]">✓</span> Pesticide residue</li>
              <li className="flex items-center gap-2"><span className="text-[#89a377]">✓</span> DNA authentication</li>
            </ul>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 max-w-4xl w-full mb-8">
            <h3 className="text-2xl font-bold text-[#f3c8dd] mb-6">Processing Steps</h3>
            <div className="flex flex-col items-center gap-4">
              {['Root cleaning', 'Drying (40°C)', 'Powder milling', 'Packaging'].map((step, i) => (
                <React.Fragment key={step}>
                  <div className="w-full p-4 bg-white/5 rounded-xl text-center hover:bg-white/10 transition-colors">
                    {step}
                  </div>
                  {i < 3 && <div className="text-2xl text-[#f3c8dd]">↓</div>}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 max-w-4xl w-full mb-8 text-center">
            <p className="text-[#f3c8dd]">
              🔍 Every test report is digitally signed and linked via smart contract before packaging approval.
            </p>
          </div>

          <button onClick={() => navigateTo('journey')} className="px-8 py-3 bg-gradient-to-r from-[#d183a9] to-[#71557a] rounded-xl font-semibold hover:scale-105 transition-transform">
            Back to Journey
          </button>
        </section>
      )}

      {/* Consumer Story */}
      {activeSection === 'consumer' && (
        <section className="min-h-screen flex flex-col items-center justify-center px-4 pt-20 relative z-10">
          <h2 className="text-4xl font-bold mb-8 text-[#f3c8dd]">Interactive Consumer Story 🌿</h2>
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 max-w-5xl w-full mb-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="rounded-2xl h-64 mb-4 overflow-hidden">
                  <img 
                    src={farmerImage}
                    alt="Farmer Portrait"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="text-xl font-bold text-[#f3c8dd] text-center">Rajesh Patil</h4>
                <p className="text-center text-[#f3c8dd]/80">Akola, Maharashtra</p>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-lg leading-relaxed text-[#f3c8dd] mb-6">
                  "The blockchain system has transformed how we farm. It's not just about growing herbs anymore – it's about creating a transparent story that connects us directly with those who benefit from our harvest."
                </p>
                <div className="text-center">
                  <div className="bg-white rounded-xl w-40 h-40 mx-auto mb-4 p-2">
                    <img 
                      src={qrCodeImage}
                      alt="Verified harvest details QR code"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-[#f3c8dd] text-sm">Scan to view verified harvest details</p>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-5xl w-full mb-8">
            <h3 className="text-3xl font-bold text-[#f3c8dd] mb-6 text-center">Traceability Insights 📊</h3>
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <h4 className="text-4xl font-bold text-[#f3c8dd] mb-2">2,100</h4>
                  <p className="text-[#f3c8dd]/80">Verified Harvests</p>
                </div>
                <div className="text-center">
                  <h4 className="text-4xl font-bold text-[#f3c8dd] mb-2">98%</h4>
                  <p className="text-[#f3c8dd]/80">Blockchain-Logged Batches</p>
                </div>
                <div className="text-center">
                  <h4 className="text-4xl font-bold text-[#f3c8dd] mb-2">6.5s</h4>
                  <p className="text-[#f3c8dd]/80">Validation Time</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 rounded-2xl p-6 h-64 flex items-center justify-center">
                  <p className="text-[#f3c8dd]">Monthly Harvest Timeline Chart</p>
                </div>
                <div className="bg-white/5 rounded-2xl p-6 h-64 flex items-center justify-center">
                  <p className="text-[#f3c8dd]">Quality Distribution Chart</p>
                </div>
              </div>
            </div>
          </div>

          <button onClick={() => navigateTo('journey')} className="px-8 py-3 bg-gradient-to-r from-[#d183a9] to-[#71557a] rounded-xl font-semibold hover:scale-105 transition-transform">
            Back to Journey
          </button>
        </section>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4">
          <div className="bg-[#3a345b]/95 backdrop-blur-xl rounded-3xl p-8 max-w-2xl w-full relative">
            <button onClick={() => setModalOpen(false)} className="absolute top-4 right-4 text-3xl hover:rotate-90 transition-transform">
              <X />
            </button>
            <h2 className="text-3xl font-bold text-center mb-6">Herb Details</h2>
            <div className="bg-white rounded-2xl w-48 h-48 mx-auto mb-6 p-2">
              <img 
                src={qrCodeImage}
                alt="Scan for herb traceability details" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-[#f3c8dd] mb-4">Ashwagandha Root (Withania somnifera)</h3>
              {[
                ['Batch ID:', 'ASH-2025-0142'],
                ['Farm Location:', 'Rajasthan, India'],
                ['Harvest Date:', '15 Sept 2025'],
                ['Certification:', 'Organic, FSSAI'],
                ['Blockchain TX:', '0x7a9f...3e2b'],
                ['Quality Score:', '98/100 ⭐']
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between p-3 border-b border-white/10">
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#3a345b]/90 text-center py-8 relative z-10">
        <p className="text-[#f3c8dd]">Built for SIH 2025 – Made with ❤️ and Blockchain</p>
        <p className="text-sm opacity-70 mt-2">Empowering Ayurvedic Heritage with Modern Technology</p>
      </footer>
    </div>
  );
}

export default App;