import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy, Footprints, MessageSquare, UtensilsCrossed, BarChart2, Search, Tent, Home, Stethoscope, Brain, GraduationCap, Users, Globe, BookOpen } from 'lucide-react';
import PageHero from '../components/shared/PageHero';
import CTABanner from '../components/shared/CTABanner';

export const departments = [
  { slug: 'annual-dmi-diabetes-golf', title: 'Annual DMI Diabetes Golf', icon: Trophy, desc: 'Our flagship fundraising golf tournament bringing together corporate Kenya to support diabetes care. Sponsors, participants, and donors unite to raise funds for DMI programmes.' },
  { slug: 'annual-dmi-diabetes-walk', title: 'Annual DMI Diabetes Walk', icon: Footprints, desc: 'The Annual Diabetes Walk at Carnivore Gardens raises awareness and funds. Thousands of Kenyans step out for children and adults living with diabetes.' },
  { slug: 'beneficiaries-forums', title: 'Beneficiaries Forums', icon: MessageSquare, desc: 'Forums bringing together people living with diabetes, caregivers, and healthcare providers to share experiences, provide education, and strengthen peer support networks.' },
  { slug: 'carb-counting', title: 'Carb Counting', icon: UtensilsCrossed, desc: 'Practical nutrition education sessions teaching people living with diabetes how to count carbohydrates effectively to manage blood glucose levels and improve quality of life.' },
  { slug: 'continuous-monitoring-evaluation', title: 'Continuous Monitoring and Evaluation', icon: BarChart2, desc: 'Systematic data collection, tracking and analysis of all DMI programmes to measure impact, ensure quality, and inform evidence-based decision making.' },
  { slug: 'data-quality-audit', title: 'Data Quality Audit', icon: Search, desc: 'Regular audits of data collected across all DMI facilities and programmes to ensure accuracy, completeness, and reliability of information for reporting and planning.' },
  { slug: 'diabetes-youth-camps', title: 'Diabetes Youth Camps', icon: Tent, desc: 'Annual residential camps for children and young adults living with Type 1 diabetes — building peer support, life skills, self-management confidence, and lasting friendships.' },
  { slug: 'home-visits', title: 'Home Visits', icon: Home, desc: 'Community health workers and volunteers conduct home visits to support persons living with diabetes who have challenges accessing clinic-based care and follow-up.' },
  { slug: 'medical-camps', title: 'Medical Camps', icon: Stethoscope, desc: 'Free medical camps held in churches, schools, and community spaces providing diabetes screening, blood pressure checks, BMI measurements, and health education.' },
  { slug: 'psychosocial-support', title: 'Psychosocial Support', icon: Brain, desc: 'Counselling, support groups, and psychosocial education addressing the mental health, emotional, and social challenges faced by people living with diabetes and their families.' },
  { slug: 'school-awareness-screening', title: 'School Awareness & Screening', icon: GraduationCap, desc: 'Diabetes awareness campaigns and blood glucose screening in schools, educating students, teachers, and parents on diabetes prevention and healthy living.' },
  { slug: 'teachers-training', title: 'Teachers Training', icon: Users, desc: 'Training sessions equipping teachers with knowledge and skills to support students living with diabetes in school settings and to promote healthy lifestyles.' },
  { slug: 'trainings', title: 'Trainings', icon: BookOpen, desc: 'Comprehensive training programmes for healthcare professionals, peer educators, and community health workers on diabetes management, foot care, nutrition, and patient education.' },
  { slug: 'world-diabetes-day', title: 'World Diabetes Day', icon: Globe, desc: 'Annual commemoration of World Diabetes Day on November 14th with public events, media campaigns, community awareness drives, and partnership activations across Kenya.' },
];

export default function Activities() {
  return (
    <div>
      <PageHero title="Activities & Events" subtitle="Driving diabetes awareness, care, fundraising, and community engagement across Kenya" />

      {/* Highlight — Diabetes Walk */}
      <section className="bg-[#f0f7fb] pt-10 pb-4">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden"
            style={{ backgroundImage: "url('/field5.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
          >
            <div className="absolute inset-0 bg-[#1a4e72]/82" />
            <div className="relative z-10 p-8 md:p-12 text-white">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 bg-[#c9a84c] rounded-full animate-pulse" />
                <span className="text-[#c9a84c] text-xs font-semibold uppercase tracking-wider">Upcoming Event</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">Annual Diabetes Walk 2025</h2>
              <p className="text-white/70 mt-3 max-w-2xl text-sm leading-relaxed">
                Step out for children living with diabetes! Join thousands of Kenyans at Carnivore Gardens.
                A heartfelt thank you to all previous sponsors, participants, and donors.
              </p>
              <Link
                to="/Activities/annual-dmi-diabetes-walk"
                className="inline-flex items-center gap-2 mt-6 bg-[#2596be] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#1a7a9e] transition-colors"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Golf Tournament Highlight — uses golf images */}
      <section className="py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-4">
            {/* Golf photo strip */}
            {['/golf1.jpg', '/golf2.jpg', '/golf3.jpg'].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`rounded-2xl overflow-hidden ${i === 0 ? 'md:row-span-2' : ''}`}
                style={{ height: i === 0 ? '320px' : '152px' }}
              >
                <img src={src} alt="Annual DMI Golf Tournament" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-4 relative rounded-2xl overflow-hidden"
            style={{ backgroundImage: "url('/golf.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
          >
            <div className="absolute inset-0 bg-[#0a2d45]/85" />
            <div className="relative z-10 p-8 md:flex md:items-center md:justify-between gap-8 text-white">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="w-5 h-5 text-[#c9a84c]" />
                  <span className="text-[#c9a84c] text-xs font-semibold uppercase tracking-wider">Annual Fundraiser</span>
                </div>
                <h3 className="text-xl font-bold">Annual DMI Diabetes Golf Tournament</h3>
                <p className="text-white/70 text-sm mt-2 max-w-lg leading-relaxed">
                  Our flagship golf tournament brings together corporate Kenya to raise funds for diabetes care programmes.
                  Join us on the fairways — every swing counts.
                </p>
              </div>
              <Link
                to="/Activities/annual-dmi-diabetes-golf"
                className="mt-4 md:mt-0 inline-flex items-center gap-2 bg-[#c9a84c] text-[#0a2d45] px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-[#b89a40] transition-colors shrink-0"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Wave into grid */}
      <div style={{ background: '#ffffff', lineHeight: 0 }}>
        <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '40px' }}>
          <path d="M0,10 C360,40 1080,0 1440,20 L1440,40 L0,40 Z" fill="#f0f7fb" />
        </svg>
      </div>

      {/* All Programmes */}
      <section className="bg-[#f0f7fb] py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1a4e72]">All Programmes & Activities</h2>
            <p className="text-gray-500 text-sm mt-2">Click any activity to learn more</p>
            <div className="w-12 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {departments.map((dept, i) => (
              <motion.div
                key={dept.slug}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <Link
                  to={`/Activities/${dept.slug}`}
                  className="group flex items-start gap-3 bg-white rounded-xl border p-5 hover:shadow-lg hover:border-[#1a4e72]/30 transition-all h-full"
                >
                  <div className="p-2.5 bg-[#2596be]/10 rounded-xl shrink-0 group-hover:bg-[#1a4e72] transition-colors">
                    <dept.icon className="w-5 h-5 text-[#1a4e72] group-hover:text-[#c9a84c] transition-colors" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#1a4e72] text-sm leading-snug">{dept.title}</h3>
                    <p className="text-gray-400 text-xs mt-1 line-clamp-2 leading-relaxed">{dept.desc}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#c9a84c] shrink-0 mt-0.5 transition-colors" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
