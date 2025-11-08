import { GraduationCap, Award, Calendar } from 'lucide-react';

const education = {
  degree: 'Bachelor of Technology',
  major: 'Computer Science (Data Science)',
  institution: 'University',
  duration: '2022 - 2026',
  status: 'Ongoing',
  highlights: [
    'Specialized in Data Science and AI/ML',
    'Strong foundation in Full-Stack Development',
    'Active participant in technical workshops and hackathons',
    'Focus on practical implementation of theoretical concepts'
  ]
};

const certificates = [
  {
    title: 'Infosys Internship Certificate',
    issuer: 'Infosys',
    description: 'Successfully completed AI/ML internship with object recognition project',
    date: 'August 2024'
  },
  {
    title: 'Full-Stack Web Development',
    issuer: 'Online Platform',
    description: 'Comprehensive course covering React, Node.js, and databases',
    date: '2023'
  },
  {
    title: 'Machine Learning Specialization',
    issuer: 'Coursera',
    description: 'Advanced ML algorithms and practical implementation',
    date: '2023'
  },
  {
    title: 'Python for Data Science',
    issuer: 'DataCamp',
    description: 'Data analysis, visualization, and ML with Python',
    date: '2023'
  }
];

export default function Education() {
  return (
    <section id="education" className="py-20 px-4 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-slate-900 dark:text-white">
          Education & Certificates
        </h2>
        <p className="text-center text-slate-600 dark:text-slate-400 mb-16 text-lg">
          Continuous learning and professional development
        </p>

        <div className="mb-16">
          <div className="relative bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl p-8 shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white">{education.degree}</h3>
                  <p className="text-xl text-white/90">{education.major}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <p className="text-white/80 text-sm mb-1">Institution</p>
                  <p className="text-white font-semibold text-lg">{education.institution}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <p className="text-white/80 text-sm mb-1 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Duration
                  </p>
                  <p className="text-white font-semibold text-lg">
                    {education.duration} <span className="text-sm">({education.status})</span>
                  </p>
                </div>
              </div>

              <ul className="grid md:grid-cols-2 gap-3">
                {education.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-2 text-white">
                    <span className="text-white/80 mt-1">▹</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="group bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-cyan-600 dark:text-cyan-400 font-semibold mb-2">
                    {cert.issuer}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
                    {cert.description}
                  </p>
                  <p className="text-slate-500 dark:text-slate-500 text-sm">
                    {cert.date}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
