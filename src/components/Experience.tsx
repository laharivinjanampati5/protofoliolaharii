import { Building2, Calendar } from 'lucide-react';

const experiences = [
  {
    company: 'Infosys',
    role: 'AI/ML Intern',
    duration: 'June 2024 - August 2024',
    location: 'Hyderabad, India',
    achievements: [
      'Built an advanced Object Recognition System using YOLOv8 for real-time detection',
      'Implemented camera integration and improved detection accuracy by 25%',
      'Optimized model performance for edge device deployment',
      'Collaborated with cross-functional teams to deliver production-ready solutions'
    ],
    color: 'from-cyan-500 to-blue-500'
  },
  {
    company: 'Tech Startup',
    role: 'Backend Developer Intern',
    duration: 'January 2024 - May 2024',
    location: 'Remote',
    achievements: [
      'Developed Credit Approval System backend using Django REST Framework',
      'Designed and optimized PostgreSQL database schema for high performance',
      'Containerized application with Docker for seamless deployment',
      'Implemented secure RESTful APIs with authentication and authorization'
    ],
    color: 'from-blue-500 to-violet-500'
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-slate-900 dark:text-white">
          Experience
        </h2>
        <p className="text-center text-slate-600 dark:text-slate-400 mb-16 text-lg">
          Building real-world solutions through internships
        </p>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-violet-500"></div>

          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`relative mb-12 ${
                index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:ml-auto'
              }`}
            >
              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <div className="group bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-slate-200 dark:border-slate-800">
                  <div className={`absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-br ${exp.color} border-4 border-white dark:border-slate-900 -ml-2 mt-2`}></div>

                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center`}>
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-500">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{exp.duration}</span>
                    </div>
                    <span className="text-sm">{exp.location}</span>
                  </div>

                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li
                        key={achIndex}
                        className="flex items-start gap-2 text-slate-700 dark:text-slate-300"
                      >
                        <span className="text-cyan-500 mt-1">▹</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
