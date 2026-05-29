import { motion } from 'framer-motion';
import { FileText, Download, Calendar, AlertCircle, Clock } from 'lucide-react';
import PageHero from '../components/shared/PageHero';
import CTABanner from '../components/shared/CTABanner';

const tenders = [
  {
    ref: 'DMI/PROC/001/2025',
    title: 'Supply and Delivery of Medical Supplies and Diabetes Equipment',
    deadline: '28 February 2025',
    category: 'Supplies',
    status: 'Open',
  },
  {
    ref: 'DMI/PROC/002/2025',
    title: 'Provision of Printing Services for IEC Materials and Patient Education Resources',
    deadline: '14 March 2025',
    category: 'Services',
    status: 'Open',
  },
  {
    ref: 'DMI/PROC/003/2025',
    title: 'Consultancy Services for Monitoring & Evaluation of CDiC Programme',
    deadline: '31 March 2025',
    category: 'Consultancy',
    status: 'Open',
  },
  {
    ref: 'DMI/PROC/004/2024',
    title: 'Supply of IT Equipment and Software Licences',
    deadline: '30 November 2024',
    category: 'ICT',
    status: 'Closed',
  },
  {
    ref: 'DMI/PROC/005/2024',
    title: 'Event Management Services – Annual Diabetes Walk 2024',
    deadline: '30 June 2024',
    category: 'Services',
    status: 'Closed',
  },
];

const statusColor = {
  Open: 'bg-green-50 text-green-700 border-green-200',
  Closed: 'bg-gray-100 text-gray-500 border-gray-200',
};

export default function Tender() {
  return (
    <div>
      <PageHero title="Tender Notices" subtitle="Procurement opportunities at DMI Centre — transparent, fair, and competitive" />

      <section className="bg-[#f0f7fb]">
        <div className="max-w-7xl mx-auto px-4 py-20">

          {/* Notice */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-start gap-3 bg-[#c9a84c]/10 border border-[#c9a84c]/30 rounded-xl p-5 mb-12"
          >
            <AlertCircle className="w-5 h-5 text-[#c9a84c] shrink-0 mt-0.5" />
            <div className="text-sm">
              <strong className="text-[#1a4e72]">Procurement Notice:</strong>
              <span className="text-gray-600 ml-1">
                All procurement at DMI Centre follows the Public Procurement and Asset Disposal Act, 2015.
                Canvassing of any form will lead to automatic disqualification. For queries, contact
                procurement@dmi.or.ke
              </span>
            </div>
          </motion.div>

          {/* Open Tenders */}
          <h2 className="text-xl font-bold text-[#1a4e72] mb-6">Current Tender Notices</h2>
          <div className="space-y-4">
            {tenders.map((t, i) => (
              <motion.div
                key={t.ref}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-white rounded-xl border p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-xs font-mono text-gray-400">{t.ref}</span>
                      <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${statusColor[t.status]}`}>
                        {t.status}
                      </span>
                      <span className="text-[10px] font-medium text-[#1a4e72]/60 bg-[#2596be]/10 px-2.5 py-0.5 rounded-full">
                        {t.category}
                      </span>
                    </div>
                    <h3 className="font-semibold text-[#1a4e72] text-sm">{t.title}</h3>
                    <div className="flex items-center gap-1.5 mt-2 text-xs text-gray-400">
                      <Clock className="w-3.5 h-3.5" />
                      Closing Date: <span className="font-medium text-gray-600">{t.deadline}</span>
                    </div>
                  </div>
                  {t.status === 'Open' && (
                    <button className="flex items-center gap-2 text-xs font-semibold text-[#1a4e72] border border-[#1a4e72] px-4 py-2 rounded-lg hover:bg-[#1a4e72] hover:text-white transition-colors shrink-0">
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* How to Apply */}
          <div className="mt-16 bg-[#1a4e72] rounded-2xl p-8 md:p-10 text-white">
            <h3 className="text-xl font-bold mb-4">How to Apply</h3>
            <ol className="space-y-3 text-sm text-white/70">
              <li className="flex gap-3"><span className="text-[#c9a84c] font-bold shrink-0">1.</span> Download the tender document from this page or collect from our offices.</li>
              <li className="flex gap-3"><span className="text-[#c9a84c] font-bold shrink-0">2.</span> Read all instructions carefully and prepare your bid as specified.</li>
              <li className="flex gap-3"><span className="text-[#c9a84c] font-bold shrink-0">3.</span> Submit sealed bids to: DMI Centre, Jadala Place, 2nd Floor, Ngong Lane, Nairobi before the closing date and time.</li>
              <li className="flex gap-3"><span className="text-[#c9a84c] font-bold shrink-0">4.</span> Late submissions will NOT be accepted.</li>
            </ol>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
