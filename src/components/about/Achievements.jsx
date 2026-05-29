import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, CheckCircle } from 'lucide-react';

const achievements = [
  {
    heading: 'Increased Awareness & Knowledge of Diabetes',
    items: [
      'More than 123,000 community members sensitised on diabetes during various forums in different regions of Kenya (e.g. free community medical camps)',
      'Different cadres of healthcare professionals educated and trained on diabetes management; management of diabetes in children; diabetic foot, foot care and wound management.',
      'School pupils, students, teachers and parents sensitized on diabetes and healthy living',
      'Implementation of the National Diabetes Comprehensive Care programme in collaboration with the Ministry of Health – the National Diabetes Strategy one of the outputs of the programme',
      'Funding received: World Diabetes Foundation, Safaricom Foundation, Safaricom Ltd, Association of Kenya Insurers, Kenya Power Ltd, The Rockefeller Foundation',
    ],
  },
  {
    heading: 'Improved Blood Glucose Control & Quality of Life',
    items: [
      'Management of diabetes and quality of life of more than 300 children/young adults, from disadvantaged backgrounds, living with type 1 diabetes in Kenya improved.',
      'Children and parents/care-givers empowered to manage type 1 diabetes via education, counselling, provision of self-management tools, and participation in diabetes youth camps, parents forums, home and school visits.',
      'Adults and children living with diabetes and their care-givers educated on diabetes management, nutrition and physical activity',
      'DMI\'s Diabetes Children\'s project (funded by WDF) used as a model for rolling out diabetes care for children with type 1 diabetes in Kenya: 10 centres rolled out in various regions (Changing Diabetes in Children programme)',
      'Funding received: WDF, Novo Nordisk, Johnsons & Johnsons, Safaricom Foundation, Safaricom Ltd',
    ],
  },
  {
    heading: 'Diabetes Complications Education & Prevention',
    items: [
      'People living with diabetes educated on diabetes self-management and blood glucose control',
      'Foot care education provided to all persons living with diabetes as part of the diabetes education programme',
    ],
  },
  {
    heading: 'Psychosocial & Self-Care Support',
    items: [
      'Aspects of psychosocial aspects of diabetes in children discussed during parents forums and diabetes youth camps',
      'Individual counselling on psychological aspects of diabetes provided',
      'Formation of diabetes support groups',
    ],
  },
];

function AchievementCard({ item, index }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <div className="border rounded-xl overflow-hidden bg-white">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-3 px-6 py-5 text-left hover:bg-[#f0f7fb] transition-colors"
      >
        <div className="flex items-start gap-3">
          <div className="w-7 h-7 rounded-full bg-[#1a4e72] flex items-center justify-center shrink-0 mt-0.5">
            <span className="text-[#c9a84c] text-xs font-bold">{index + 1}</span>
          </div>
          <span className="font-semibold text-[#1a4e72] text-sm">{item.heading}</span>
        </div>
        <div className="shrink-0 p-1 rounded-full bg-[#1a4e72]/5">
          {open ? <Minus className="w-4 h-4 text-[#1a4e72]" /> : <Plus className="w-4 h-4 text-[#1a4e72]" />}
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-6 pb-5 border-t bg-[#f0f7fb]">
              <ul className="mt-4 space-y-3">
                {item.items.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[#c9a84c] shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-600 leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Achievements() {
  return (
    <section className="bg-[#f0f7fb] border-y">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-[#c9a84c] uppercase tracking-wider">Impact</span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1a4e72] mt-2">Key Achievements of DMI Centre</h2>
          <div className="w-12 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
        </div>
        <div className="max-w-4xl mx-auto space-y-3">
          {achievements.map((item, i) => (
            <AchievementCard key={item.heading} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}