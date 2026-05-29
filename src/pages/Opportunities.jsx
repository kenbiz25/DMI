import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Clock, ChevronRight, Search, Building2, GraduationCap, Heart } from 'lucide-react';
import PageHero from '../components/shared/PageHero';

const opportunities = [
  {
    id: 1,
    title: 'Programme Officer – Changing Diabetes in Children',
    type: 'Full-time',
    location: 'Nairobi, Kenya',
    department: 'Programmes',
    posted: '10 Mar 2026',
    deadline: '31 Mar 2026',
    icon: Heart,
    description: 'DMI Centre seeks a dynamic Programme Officer to support implementation of the CDiC programme across 39 counties. The role involves coordination of county clinics, data management, and stakeholder engagement.',
    requirements: ['Degree in Public Health or related field', 'Minimum 3 years experience in health programming', 'Strong project management skills', 'Proficiency in MS Office and data tools'],
    tag: 'Health',
  },
  {
    id: 2,
    title: 'Monitoring & Evaluation Officer',
    type: 'Full-time',
    location: 'Nairobi, Kenya',
    department: 'M&E',
    posted: '8 Mar 2026',
    deadline: '28 Mar 2026',
    icon: GraduationCap,
    description: 'Responsible for designing and implementing robust M&E systems, collecting and analysing programme data, and preparing reports for donors and internal management.',
    requirements: ['Degree in Statistics, Public Health, or Social Sciences', 'Proficiency in SPSS, STATA, or R', 'Experience with donor reporting (WDF, Novo Nordisk preferred)', 'Knowledge of diabetes or NCD programmes'],
    tag: 'M&E',
  },
  {
    id: 3,
    title: 'Finance & Administration Officer',
    type: 'Full-time',
    location: 'Nairobi, Kenya',
    department: 'Finance',
    posted: '5 Mar 2026',
    deadline: '25 Mar 2026',
    icon: Briefcase,
    description: 'Manage day-to-day financial operations, maintain accurate financial records, support budget monitoring, and ensure compliance with donor and statutory regulations.',
    requirements: ['CPA (K) or equivalent', 'Minimum 2 years NGO finance experience', 'Proficiency in QuickBooks or similar', 'Understanding of Kenya tax regulations'],
    tag: 'Finance',
  },
  {
    id: 4,
    title: 'Communications & Social Media Officer',
    type: 'Full-time',
    location: 'Nairobi, Kenya',
    department: 'Communications',
    posted: '1 Mar 2026',
    deadline: '20 Mar 2026',
    icon: Building2,
    description: 'Lead DMI Centre\'s communications strategy, manage social media channels, produce content for awareness campaigns, and coordinate media relations.',
    requirements: ['Degree in Communications, Journalism, or Marketing', 'Proven social media management experience', 'Excellent writing and editing skills', 'Experience in health communications is an asset'],
    tag: 'Comms',
  },
  {
    id: 5,
    title: 'Volunteer – Diabetes Outreach Programme',
    type: 'Volunteer',
    location: 'Multiple Counties, Kenya',
    department: 'Outreach',
    posted: '28 Feb 2026',
    deadline: 'Rolling',
    icon: Heart,
    description: 'DMI Centre is recruiting passionate volunteers to support community diabetes screening, education sessions, and awareness events across Kenya.',
    requirements: ['Interest in public health or diabetes management', 'Good communication and interpersonal skills', 'Availability to travel to assigned counties', 'Self-driven and able to work independently'],
    tag: 'Volunteer',
  },
  {
    id: 6,
    title: 'Internship – Research & Data Analysis',
    type: 'Internship',
    location: 'Nairobi, Kenya',
    department: 'Research',
    posted: '25 Feb 2026',
    deadline: '15 Mar 2026',
    icon: GraduationCap,
    description: 'A 3-month paid internship for graduates interested in health research. Support the research team with data collection, cleaning, analysis, and report writing.',
    requirements: ['Pursuing or completed a degree in Public Health, Statistics, or related', 'Basic knowledge of data analysis tools', 'Eagerness to learn and contribute', 'Attention to detail'],
    tag: 'Internship',
  },
];

const typeColor = {
  'Full-time': 'bg-[#1a4e72] text-white',
  'Volunteer': 'bg-[#c9a84c]/20 text-[#0d3d5c]',
  'Internship': 'bg-blue-50 text-blue-700',
};

export default function Opportunities() {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const typeFilters = ['All', 'Full-time', 'Volunteer', 'Internship'];

  const filtered = opportunities.filter((o) => {
    const matchSearch = o.title.toLowerCase().includes(search.toLowerCase()) || o.department.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || o.type === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div>
      <PageHero title="Opportunities" subtitle="Join our mission — career openings, volunteer roles, and internships at DMI Centre" />

      <section className="bg-[#f0f7fb] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-12">
          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search opportunities..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2596be]"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {typeFilters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                    filter === f
                      ? 'bg-[#1a4e72] text-white border-[#1a4e72]'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-[#1a4e72]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-5 gap-6">
            {/* Left: Job list */}
            <div className="lg:col-span-2 space-y-3">
              {filtered.length === 0 && (
                <p className="text-sm text-gray-400 text-center py-10">No opportunities found.</p>
              )}
              {filtered.map((opp, i) => (
                <motion.div
                  key={opp.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelected(opp)}
                  className={`cursor-pointer bg-white rounded-xl border p-5 hover:shadow-md transition-all ${
                    selected?.id === opp.id ? 'border-[#1a4e72] shadow-md' : 'border-gray-100'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 bg-[#2596be]/10 rounded-xl shrink-0">
                      <opp.icon className="w-5 h-5 text-[#1a4e72]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[#1a4e72] text-sm leading-snug">{opp.title}</h3>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${typeColor[opp.type]}`}>
                          {opp.type}
                        </span>
                        <span className="text-[10px] text-gray-400 flex items-center gap-0.5">
                          <MapPin className="w-3 h-3" /> {opp.location.split(',')[0]}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-2 text-xs text-gray-400">
                        <Clock className="w-3 h-3" /> Deadline: {opp.deadline}
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 shrink-0 mt-1 transition-colors ${selected?.id === opp.id ? 'text-[#1a4e72]' : 'text-gray-300'}`} />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right: Detail panel */}
            <div className="lg:col-span-3">
              {selected ? (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl border p-8 sticky top-24"
                >
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 bg-[#2596be]/10 rounded-xl">
                      <selected.icon className="w-7 h-7 text-[#1a4e72]" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-[#1a4e72]">{selected.title}</h2>
                      <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><Building2 className="w-3 h-3" /> DMI Centre – {selected.department}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {selected.location}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Posted {selected.posted}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${typeColor[selected.type]}`}>{selected.type}</span>
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#c9a84c]/10 text-[#0d3d5c]">
                      Deadline: {selected.deadline}
                    </span>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="font-semibold text-[#1a4e72] text-sm mb-3">About the Role</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{selected.description}</p>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-semibold text-[#1a4e72] text-sm mb-3">Requirements</h3>
                    <ul className="space-y-2">
                      {selected.requirements.map((r) => (
                        <li key={r} className="flex items-start gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-[#c9a84c] rounded-full mt-2 shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t pt-6">
                    <h3 className="font-semibold text-[#1a4e72] text-sm mb-2">How to Apply</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      Send your CV and cover letter to <a href="mailto:info@dmi.or.ke" className="text-[#1a4e72] font-medium hover:underline">info@dmi.or.ke</a> with the subject line: <em>"{selected.title}"</em>. Applications close on <strong>{selected.deadline}</strong>.
                    </p>
                    <a
                      href="mailto:info@dmi.or.ke"
                      className="inline-flex items-center gap-2 mt-4 bg-[#2596be] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#1a7a9e] transition-colors"
                    >
                      Apply Now <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-white rounded-xl border border-dashed border-gray-200 p-12 text-center text-gray-400">
                  <Briefcase className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Select an opportunity to view details</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
