import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Heart, Clock, Calendar, ArrowRight, Users, Stethoscope, BookOpen } from 'lucide-react';
import StatsRow from '../components/shared/StatsRow';
import CTABanner from '../components/shared/CTABanner';

const heroImages = ['/field3.jpg', '/field1.jpeg'];

const services = [
  { icon: Stethoscope, title: 'Diabetes Clinics', desc: 'Specialized Type 1 and Type 2 diabetes clinics with experienced diabetologists.' },
  { icon: Users, title: 'Community Outreach', desc: 'Diabetes screening, education, and awareness across 39 counties in Kenya.' },
  { icon: BookOpen, title: 'Patient Education', desc: 'Training for patients, caregivers, and healthcare professionals on diabetes management.' },
  { icon: Heart, title: "Children's Programme", desc: 'Changing Diabetes in Children (CDiC) — free insulin and care for children with Type 1.' },
];

function WorkHoursBar() {
  const [timeLeft, setTimeLeft] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const day = now.getDay();
      const totalSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
      const openSec = 8 * 3600;
      const closeSec = 16 * 3600;

      if (day === 0 || day === 6) {
        setStatus('closed'); setTimeLeft('');
      } else if (totalSec >= openSec && totalSec < closeSec) {
        setStatus('open');
        const diff = closeSec - totalSec;
        setTimeLeft(`${Math.floor(diff / 3600)}h ${Math.floor((diff % 3600) / 60)}m ${diff % 60}s`);
      } else {
        setStatus('closed'); setTimeLeft('');
      }
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-4 flex-wrap py-8 px-4">
      <div className="flex items-center gap-3 text-white">
        <div className="p-2.5 bg-[#071f2e]/70 rounded-xl border border-white/10">
          <Clock className="w-5 h-5 text-[#c9a84c]" />
        </div>
        <div>
          <h3 className="font-bold text-base leading-tight">Work Hours</h3>
          <p className="text-white/55 text-xs">Jadala Place, Ngong Lane</p>
        </div>
      </div>

      <div className="hidden md:block w-px h-10 bg-white/20" />

      <div className="bg-[#071f2e]/80 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-3 text-center">
        <div className="text-white/55 text-xs uppercase tracking-wider">Mon – Fri</div>
        <div className="text-white font-bold text-sm mt-0.5">8:00 AM – 4:00 PM</div>
      </div>

      <div className="bg-[#071f2e]/80 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-3 text-center">
        <div className="text-white/55 text-xs uppercase tracking-wider">Sat – Sun</div>
        <div className="text-white/45 font-bold text-sm mt-0.5">Closed</div>
      </div>

      <div className={`rounded-xl px-5 py-3 text-center border backdrop-blur-sm ${
        status === 'open'
          ? 'bg-emerald-900/70 border-emerald-500/30'
          : 'bg-rose-900/70 border-rose-500/30'
      }`}>
        <div className="text-white/55 text-xs uppercase tracking-wider">
          {status === 'open' ? 'Closes in' : 'Today'}
        </div>
        <div className={`font-bold text-sm mt-0.5 font-mono ${status === 'open' ? 'text-emerald-300' : 'text-rose-300'}`}>
          {status === 'open' ? timeLeft : 'Closed Now'}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setImgIndex(i => (i + 1) % heroImages.length), 20000);
    return () => clearInterval(t);
  }, []);

  return (
    <div>
      {/* ── HERO + WORK HOURS — single continuous section ── */}
      <section className="relative overflow-hidden min-h-screen flex flex-col">
        {/* Rotating background images with crossfade */}
        {heroImages.map((src, i) => (
          <div
            key={src}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${src}')`,
              opacity: i === imgIndex ? 1 : 0,
              transition: 'opacity 1.4s ease-in-out',
            }}
          />
        ))}
        {/* Layer 1 — solid base dim */}
        <div className="absolute inset-0 bg-[#040f1a]/45" />
        {/* Layer 2 — vertical gradient, darkest at top where heading is */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#040f1a]/50 via-[#040f1a]/20 to-[#040f1a]/40" />
        {/* Layer 3 — radial vignette centred on text block */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 85% 65% at 50% 44%, rgba(4,15,26,0.40) 0%, rgba(4,15,26,0.15) 60%, transparent 100%)',
          }}
        />

        {/* Hero text — flex-1, centred */}
        <div className="relative flex-1 max-w-7xl mx-auto px-4 pt-8 md:pt-10 pb-4 w-full flex items-center justify-center">
          <div className="max-w-2xl w-full text-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center gap-4 mb-6"
            >
              <img src="/dmi_logo.png" alt="DMI Centre" className="h-16 w-16 object-contain bg-white rounded-full p-1 shadow-xl" />
              <div>
                <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">DMI CENTRE</h1>
                <p className="text-[#c9a84c] text-sm md:text-base font-medium mt-1">Kenya Diabetes Management & Information Centre</p>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="text-white/90 text-base md:text-lg leading-relaxed"
            >
              DMI Centre provides services to people and children with diabetes, their caregivers,
              healthcare providers, and other stakeholders involved in diabetes care in Kenya.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.6 }}
              className="flex flex-wrap gap-4 mt-8 justify-center"
            >
              <Link
                to="/Contact"
                className="inline-flex items-center gap-2 bg-[#2596be] text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-[#1a7a9e] transition-colors shadow-lg"
              >
                Get Support <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/AboutDiabetes"
                className="inline-flex items-center gap-2 bg-[#2596be] text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-[#1a7a9e] transition-colors shadow-lg"
              >
                #Help Us Fight Diabetes
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-6 mt-10 text-white/45 text-xs justify-center"
            >
              <span>Est. 1999</span><span>•</span>
              <span>World Diabetes Foundation Partner</span><span>•</span>
              <span>Novo Nordisk Supported</span>
            </motion.div>
          </div>
        </div>

        {/* Work Hours — lifted slightly from the bottom */}
        <div className="relative mb-10">
          <div className="max-w-7xl mx-auto px-4">
            <div className="border-t border-[#c9a84c]/30" />
          </div>
          <WorkHoursBar />
        </div>

        {/* Concave bottom into light section */}
        <div className="relative" style={{ lineHeight: 0 }}>
          <svg viewBox="0 0 1440 56" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '56px' }}>
            <path d="M0,56 Q720,0 1440,56 L1440,56 L0,56 Z" fill="#f0f7fb" />
          </svg>
        </div>
      </section>

      {/* ── SERVICES / WHAT WE DO ── */}
      <section className="bg-[#f0f7fb] pt-10 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1a4e72]">What We Do</h2>
            <p className="text-gray-500 text-sm mt-2 max-w-lg mx-auto">Comprehensive diabetes care, education, and advocacy across Kenya</p>
            <div className="w-12 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-lg hover:border-[#2596be]/30 transition-all group"
              >
                <div className="p-3 bg-[#2596be]/10 rounded-xl w-fit group-hover:bg-[#2596be] transition-colors">
                  <s.icon className="w-5 h-5 text-[#2596be] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-[#1a4e72] mt-4 text-sm">{s.title}</h3>
                <p className="text-gray-500 text-xs mt-2 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHOTO GALLERY STRIP — diagonal slice ── */}
      <div>
        <div style={{ background: '#f0f7fb', lineHeight: 0 }}>
          <svg viewBox="0 0 1440 32" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '32px' }}>
            <polygon points="0,32 1440,0 1440,32" fill="#ffffff" />
          </svg>
        </div>
        <section className="bg-white py-4 overflow-x-auto">
          <div className="flex gap-3 px-4 min-w-max">
            {['/field.jpeg','/field2.jpg','/field4.jpg','/field5.jpg','/field6.jpg'].map((src, i) => (
              <div key={i} className="w-48 h-32 md:w-64 md:h-44 rounded-xl overflow-hidden shadow-md">
                <img src={src} alt="DMI Centre activity" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </section>
        <div style={{ background: '#ffffff', lineHeight: 0 }}>
          <svg viewBox="0 0 1440 32" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '32px' }}>
            <polygon points="0,0 1440,32 0,32" fill="#f0f7fb" />
          </svg>
        </div>
      </div>

      {/* ── CTA BANNER ── */}
      <CTABanner />

      {/* ── FEATURED EVENT ── */}
      <section className="bg-[#f0f7fb] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-xs font-semibold text-[#2596be] uppercase tracking-wider">Featured</span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a4e72] mt-2">Type 1 Diabetes Awareness</h2>
              <p className="text-gray-600 mt-4 leading-relaxed text-sm">
                Dr. Eric Njenga, Consultant Diabetologist and Endocrinologist at Aga Khan University
                and one of our Board Directors, shared compelling insights into life with Type 1 Diabetes.
                With early diagnosis, proper care, and education, both children and adults with Type 1 Diabetes can thrive.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="px-3 py-1 bg-[#2596be]/10 text-[#1a4e72] text-xs font-medium rounded-full">#UlizaSukari</span>
                <span className="px-3 py-1 bg-[#2596be]/10 text-[#1a4e72] text-xs font-medium rounded-full">#Type1Diabetes</span>
              </div>
              <Link to="/AboutDiabetes" className="inline-flex items-center gap-2 mt-6 text-[#2596be] text-sm font-semibold hover:underline">
                Learn About Diabetes <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="bg-[#1a4e72] rounded-2xl p-8 text-white shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-5 h-5 text-[#c9a84c]" />
                <span className="text-[#c9a84c] font-semibold text-sm">Upcoming Event</span>
              </div>
              <h3 className="text-xl font-bold">Annual Diabetes Walk</h3>
              <p className="text-white/60 text-sm mt-2">Saturday 12th July • Carnivore Gardens</p>
              <p className="text-white/70 text-sm mt-4 leading-relaxed">
                Step out for children living with diabetes! Join thousands of Kenyans in our annual charity walk.
              </p>
              <Link to="/Activities" className="inline-flex items-center gap-2 mt-6 text-[#c9a84c] text-sm font-semibold hover:underline">
                View All Events <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <StatsRow />

      {/* ── TYPE 2 CLINIC ── */}
      <section className="bg-[#f0f7fb] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-xs font-semibold text-[#2596be] uppercase tracking-wider">Clinic</span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a4e72] mt-2">Type 2 Diabetes Clinic</h2>
              <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                A holistic approach to managing Type 2 Diabetes. Our experienced team provides comprehensive care,
                education, and ongoing support for all patients at our Jadala Place clinic.
              </p>
              <a
                href="tel:+254722755828"
                className="inline-flex items-center gap-2 mt-6 bg-[#2596be] text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-[#1a7a9e] transition-colors"
              >
                <Phone className="w-4 h-4" /> Book Appointment
              </a>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img src="/field4.jpg" alt="DMI Clinic" className="w-full h-64 object-cover" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
