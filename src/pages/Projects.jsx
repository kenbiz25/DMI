import { motion } from 'framer-motion';
import { Folder, FolderOpen } from 'lucide-react';
import PageHero from '../components/shared/PageHero';
import StatsRow from '../components/shared/StatsRow';
import CTABanner from '../components/shared/CTABanner';

const currentProjects = [
  {
    title: 'Changing Diabetes in Children (CDiC)',
    partner: 'Novo Nordisk',
    desc: 'Establishing specialized clinics for children with Type 1 diabetes following a hub and spoke concept, providing free insulin, equipment, diabetes registry, and education for children and families.',
  },
  {
    title: 'Fundraising Children Project',
    partner: 'World Diabetes Foundation (WDF)',
    desc: 'Training of children, parents/guardians, printing of IEC materials, patient education manuals and posters for improved diabetes management.',
  },
  {
    title: 'CISU-NCDAK Project',
    partner: 'NCDAK',
    desc: 'Enhancing the capacity of NCDAK and groups of PLWNCDs (including youth) based on democratic and inclusive principles in priority counties.',
  },
  {
    title: 'NCDI - COVID 19 Response',
    partner: 'AIHD',
    desc: 'Responding to Adolescents and Young Persons living with Type 1 Diabetes during the COVID-19 outbreak — ensuring continuity of care and support.',
  },
];

const pastProjects = [
  {
    title: 'National Diabetes Comprehensive Care Programme',
    period: '2004 – 2019',
    partner: 'World Diabetes Foundation',
    desc: 'National Diabetes Strategy, clinical guidelines, training healthcare providers, setting up diabetes care centres in County Referral, County and Sub-county Hospitals in all counties.',
  },
  {
    title: 'National Diabetes Footcare Project',
    period: '2008 – 2017',
    partner: 'World Diabetes Foundation',
    desc: 'Comprehensive foot care programme addressing diabetic foot complications across the country.',
  },
  {
    title: 'Promoting Healthy Living through Schools',
    period: '2014 – 2018',
    partner: 'World Diabetes Foundation',
    desc: 'Educated school pupils on healthy living for prevention of diabetes and related non-communicable diseases (NCDs).',
  },
  {
    title: 'Community Diabetes Awareness – Central Province',
    period: '2011 – 2013',
    partner: 'Rockefeller Foundation',
    desc: 'More than 6,000 persons were screened and educated on diabetes in the Central Province.',
  },
];

export default function Projects() {
  return (
    <div>
      <PageHero title="Our Projects" subtitle="Current and past initiatives driving diabetes care across Kenya" />

      {/* Current Projects */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-[#1a4e72] rounded-xl">
              <FolderOpen className="w-5 h-5 text-[#c9a84c]" />
            </div>
            <h2 className="text-2xl font-bold text-[#1a4e72]">Current Projects</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {currentProjects.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-[#f0f7fb] rounded-xl p-6 border hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-bold text-[#1a4e72] text-sm">{p.title}</h3>
                  <span className="text-[10px] font-semibold bg-[#1a4e72] text-[#c9a84c] px-2.5 py-1 rounded-full shrink-0">Active</span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed">{p.desc}</p>
                <div className="mt-4 pt-3 border-t text-xs text-gray-400">
                  Partner: <span className="text-[#1a4e72] font-medium">{p.partner}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Projects */}
      <section className="bg-[#f0f7fb] border-y">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-gray-200 rounded-xl">
              <Folder className="w-5 h-5 text-gray-500" />
            </div>
            <h2 className="text-2xl font-bold text-[#1a4e72]">Past Projects</h2>
          </div>
          <div className="space-y-4">
            {pastProjects.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-xl p-6 border"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <h3 className="font-bold text-[#1a4e72] text-sm">{p.title}</h3>
                  <span className="text-xs text-gray-400 font-medium">{p.period}</span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed">{p.desc}</p>
                <div className="mt-3 text-xs text-gray-400">
                  Partner: <span className="text-gray-600 font-medium">{p.partner}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <StatsRow />
      <CTABanner />
    </div>
  );
}
