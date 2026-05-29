import React from 'react';
import { motion } from 'framer-motion';

const staff = [
  { name: 'Joan Kimetto', role: 'Chief Executive Officer / Programmes Manager' },
  { name: 'Eric Omondi', role: 'CDiC Project Officer / Diabetes Educator' },
  { name: 'Sheila Wanjiku', role: 'Finance and Administration Officer' },
  { name: 'Cornelius Lagat', role: 'Monitoring and Evaluation Officer' },
  { name: 'Beatrice Muchoki', role: 'Fundraising & Outreach Lead' },
  { name: 'Lawrence Mbogo', role: 'Logistics Officer' },
  { name: 'Esther Chumburi', role: 'Receptionist' },
  { name: 'Joseph Kanyeki', role: 'Project Driver' },
  { name: 'Joy Kemunto', role: 'PA to CEO / Programmes Manager & IT Admin' },
  { name: 'Hildah Wanjiku', role: 'Nutritionist & Data Officer' },
  { name: 'Eunice Munyiri', role: 'Clinical Officer & Clinic Lead' },
  { name: 'Christine Zindoli', role: 'Social Worker & Support Staff' },
  { name: 'Elvirah Riungu', role: 'Project Coordinator' },
];

function avatar(name) {
  const initials = name.split(' ').slice(0, 2).map(n => n[0]).join('');
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=2596be&color=ffffff&size=200&bold=true`;
}

export default function StaffTeam() {
  return (
    <section className="bg-[#f0f7fb] border-y">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-[#c9a84c] uppercase tracking-wider">The Team</span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1a4e72] mt-2">Our Staff</h2>
          <div className="w-12 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {staff.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-xl border p-5 text-center hover:shadow-md transition-shadow"
            >
              <img
                src={avatar(s.name)}
                alt={s.name}
                className="w-16 h-16 rounded-full mx-auto object-cover border-4 border-white shadow"
              />
              <h3 className="font-semibold text-[#1a4e72] text-xs mt-3 leading-snug">{s.name}</h3>
              <p className="text-gray-400 text-[10px] mt-1 leading-snug">{s.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}