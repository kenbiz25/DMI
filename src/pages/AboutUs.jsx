import { motion } from 'framer-motion';
import { Target, Eye, CheckCircle } from 'lucide-react';
import PageHero from '../components/shared/PageHero';
import StatsRow from '../components/shared/StatsRow';
import Achievements from '../components/about/Achievements';
import Directors from '../components/about/Directors';
import StaffTeam from '../components/about/StaffTeam';
import Volunteers from '../components/about/Volunteers';

const objectives = [
  'Increase awareness, knowledge and management of diabetes among the public and healthcare personnel',
  'To encourage people living with diabetes recognize the importance of good blood glucose control in order to avoid complications associated with diabetes',
  'To provide information about diabetes complications and enable people living with diabetes live quality lives',
  'To enhance self care by addressing the social, cultural and psychological aspects of diabetes',
];

const epicc = [
  { letter: 'E', value: 'Excellence' },
  { letter: 'P', value: 'Integrity' },
  { letter: 'I', value: 'Professionalism' },
  { letter: 'C', value: 'Compassion' },
  { letter: 'C', value: 'Commitment' },
];

const centt = [
  { letter: 'C', value: 'Confidentiality' },
  { letter: 'E', value: 'Ethical' },
  { letter: 'N', value: 'Non-discrimination' },
  { letter: 'T', value: 'Team work' },
  { letter: 'T', value: 'Transparency' },
];

const partners = [
  'Ministry of Health, Kenya',
  'World Diabetes Foundation (WDF)',
  'Novo Nordisk',
  'Safaricom Foundation',
  'Safaricom Ltd',
  'Association of Kenya Insurers',
  'Kenya Power Ltd',
  'The Rockefeller Foundation',
  'Johnsons & Johnsons',
  'NCD Alliance Kenya',
];

export default function AboutUs() {
  return (
    <div>
      <PageHero title="About DMI Centre" subtitle="Get to know who we are — dedicated to diabetes management since 1999" />

      {/* Who We Are */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="text-xs font-semibold text-[#c9a84c] uppercase tracking-wider">Our Story</span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a4e72] mt-2 mb-6">Who We Are</h2>
              <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                <p>
                  DMI Centre was established in <strong>1999</strong> as a not-for-profit medical charity organization with the objective of creating awareness in diabetes and its management. DMI Centre empowers people living with diabetes, conducts mass screening on diabetes, hypertension & body weight, raises funds to support projects, facilitates training among peer educators & healthcare providers and conducts research to assist in the management of diabetes.
                </p>
                <p>
                  DMI Centre designs, implements and publishes programs for creating public awareness on prevention, diagnosis and management of diabetes. We provide services to people living with diabetes, care-givers, healthcare professionals, the community in general and other stakeholders involved in diabetes management.
                </p>
                <p>
                  To achieve these, DMI Centre conducts free community awareness and screening in different facilities e.g. churches, schools and medical camps. We see walk-in clients at a small fee, conduct screenings and testing at the centre, outreaches, data collection, client/patient management follow up, referral of clients, and networking with like-minded organizations.
                </p>
                <p>
                  DMI Centre works with volunteers in educating, raising awareness, knowledge and management of diabetes among the public. In addition, DMI Centre conducts medical camps, training of teachers and other medical personnel. Key partners include the Ministry of Health and organizations such as Safaricom Foundation, WDF and NOVO NORDISK. DMI Centre also holds fundraising activities including a golf tournament and diabetes walk.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Mission */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-[#1a4e72] rounded-2xl p-7 text-white"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-[#c9a84c]/20 rounded-lg">
                    <Target className="w-5 h-5 text-[#c9a84c]" />
                  </div>
                  <h3 className="font-bold text-lg">Our Mission</h3>
                </div>
                <p className="text-white/80 text-sm leading-relaxed">
                  Eradicating preventable diabetes and enabling a long productive life of those with diabetes.
                </p>
              </motion.div>

              {/* Vision */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-[#f0f7fb] rounded-2xl p-7 border"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-[#2596be]/10 rounded-lg">
                    <Eye className="w-5 h-5 text-[#1a4e72]" />
                  </div>
                  <h3 className="font-bold text-[#1a4e72] text-lg">Our Vision</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  A healthy population free from diabetes and related complications.
                </p>
              </motion.div>

              {/* Objectives */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="bg-[#f0f7fb] rounded-2xl p-7 border"
              >
                <h3 className="font-bold text-[#1a4e72] mb-4">Objectives We Pursue</h3>
                <ul className="space-y-3">
                  {objectives.map((o, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-[#c9a84c] shrink-0 mt-0.5" />
                      {o}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Principles */}
      <section className="bg-[#f0f7fb] border-y">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid md:grid-cols-2 gap-12">
            {/* EPICC */}
            <div>
              <span className="text-xs font-semibold text-[#c9a84c] uppercase tracking-wider">Core Values</span>
              <h2 className="text-xl font-bold text-[#1a4e72] mt-1 mb-6">EPICC</h2>
              <div className="space-y-3">
                {epicc.map((v) => (
                  <div key={v.value} className="flex items-center gap-4 bg-white rounded-xl px-5 py-4 border">
                    <div className="w-9 h-9 bg-[#1a4e72] rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-[#c9a84c] font-bold">{v.letter}</span>
                    </div>
                    <span className="font-semibold text-[#1a4e72] text-sm">{v.value}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* CENTT */}
            <div>
              <span className="text-xs font-semibold text-[#c9a84c] uppercase tracking-wider">Guiding Principles</span>
              <h2 className="text-xl font-bold text-[#1a4e72] mt-1 mb-6">CENTT</h2>
              <div className="space-y-3">
                {centt.map((v) => (
                  <div key={v.value} className="flex items-center gap-4 bg-white rounded-xl px-5 py-4 border">
                    <div className="w-9 h-9 bg-[#c9a84c]/20 rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-[#0d3d5c] font-bold">{v.letter}</span>
                    </div>
                    <span className="font-semibold text-[#1a4e72] text-sm">{v.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements accordion */}
      <Achievements />

      <StatsRow />

      {/* Partners */}
      <section className="bg-white border-y">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center mb-10">
            <h2 className="text-xl font-bold text-[#1a4e72]">Our Partners & Funders</h2>
            <div className="w-12 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {partners.map((p) => (
              <span
                key={p}
                className="px-4 py-2 bg-[#f0f7fb] border border-gray-200 rounded-full text-sm text-gray-700 font-medium"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Directors */}
      <Directors />

      {/* Staff */}
      <StaffTeam />

      {/* Volunteers */}
      <Volunteers />

    </div>
  );
}
