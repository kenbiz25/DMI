import { motion } from 'framer-motion';

const stats = [
  { value: '39', label: 'Counties', sub: 'Under CDiC Programme' },
  { value: '51', label: 'Facilities', sub: '39 Being County Referral' },
  { value: '6,000+', label: 'Beneficiaries', sub: 'Enrolled & Linked to Care' },
  { value: '1,235', label: 'Professionals', sub: 'Healthcare Workers Trained' },
];

export default function StatsRow() {
  return (
    <div>
      {/* Diagonal slice in — light blue → navy */}
      <div style={{ background: '#f0f7fb', lineHeight: 0 }}>
        <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '40px' }}>
          <polygon points="0,40 1440,0 1440,40" fill="#1a4e72" />
        </svg>
      </div>

      <div className="bg-[#1a4e72]">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-white">Key Achievements</h2>
            <div className="w-12 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm"
              >
                <div className="text-3xl md:text-4xl font-bold text-[#c9a84c]">{stat.value}</div>
                <div className="text-white font-semibold mt-2 text-sm">{stat.label}</div>
                <div className="text-white/50 text-xs mt-1">{stat.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Diagonal slice out — navy → light blue */}
      <div style={{ background: '#1a4e72', lineHeight: 0 }}>
        <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '40px' }}>
          <polygon points="0,0 1440,40 0,40" fill="#f0f7fb" />
        </svg>
      </div>
    </div>
  );
}
