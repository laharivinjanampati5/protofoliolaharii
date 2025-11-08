import { Code, Database, Brain, Wrench } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend',
    icon: Code,
    color: 'from-cyan-500 to-blue-500',
    skills: ['ReactJS', 'TypeScript', 'Bootstrap', 'ShadCN UI', 'Tailwind CSS', 'HTML/CSS']
  },
  {
    title: 'Backend',
    icon: Database,
    color: 'from-blue-500 to-violet-500',
    skills: ['Django REST Framework', 'Flask', 'Node.js', 'FastAPI', 'RESTful APIs']
  },
  {
    title: 'Database',
    icon: Database,
    color: 'from-violet-500 to-purple-500',
    skills: ['MySQL', 'PostgreSQL', 'SQLite', 'Supabase', 'Database Design']
  },
  {
    title: 'AI/ML',
    icon: Brain,
    color: 'from-purple-500 to-pink-500',
    skills: ['Python', 'YOLOv8', 'Gemini API', 'Scikit-learn', 'OpenCV', 'TensorFlow']
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    color: 'from-pink-500 to-rose-500',
    skills: ['Git', 'Docker', 'Postman', 'Streamlit', 'Google Cloud Platform', 'Linux']
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-slate-900 dark:text-white">
          Technical Skills
        </h2>
        <p className="text-center text-slate-600 dark:text-slate-400 mb-16 text-lg">
          My technical toolkit for building innovative solutions
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="group relative bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-200 dark:border-slate-800"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>

                <div className="relative">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">
                    {category.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-sm font-medium hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-500 hover:text-white transition-all duration-300 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
