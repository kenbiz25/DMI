import React from 'react';
import { motion } from 'framer-motion';

const directors = [
  { name: 'Dr. Nancy Ngugi', role: 'Consultant Physician/Endocrinologist', title: 'Chairperson, DMI Board' },
  { name: 'Mr. Wanjuki Muchemi CBS, FCIArb.', role: 'Legal Advisor', title: 'Director, DMI Board' },
  { name: 'Dr. Eva W. Njenga', role: 'Consultant Physician | Endocrinologist', title: 'Director, DMI Board' },
  { name: 'Dr. Paul Ngugi', role: 'Consultant Physician Diabetologist', title: 'Director, DMI Board' },
  { name: 'Dr. Eric Njenga', role: 'Consultant | Diabetologist and Endocrinologist', title: 'Director, DMI Board' },
  { name: 'Dr. Catherine Karekezi', role: 'Technical Advisor & Medical Director, NCD Alliance Kenya', title: 'Medical Director, DMI Board' },
  { name: 'Dr. Rosemary Wanjiru', role: 'Physician Endocrinologist', title: 'Medical Director, DMI Board' },
  { name: 'JaneAlice Mutuota', role: '', title: 'Director, DMI Board' },
];

function avatar(name) {
  const initials = name.split(' ').slice(0, 2).map(n => n[0]).join('');
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=1a4e72&color=c9a84c&size=200&bold=true`;
}

export default function Directors() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-[#c9a84c] uppercase tracking-wider">Leadership</span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1a4e72] mt-2">Our Board of Directors</h2>
          <div className="w-12 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {directors.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="bg-[#f0f7fb] rounded-xl border p-5 text-center hover:shadow-md transition-shadow"
            >
              <img
                src={avatar(d.name)}
                alt={d.name}
                className="w-20 h-20 rounded-full mx-auto object-cover border-4 border-white shadow"
              />
              <h3 className="font-bold text-[#1a4e72] text-sm mt-4 leading-snug">{d.name}</h3>
              {d.role && <p className="text-gray-500 text-xs mt-1 leading-snug">{d.role}</p>}
              <span className="inline-block mt-2 text-[10px] font-semibold text-[#c9a84c] bg-[#1a4e72]/5 px-2.5 py-0.5 rounded-full">
                {d.title}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}