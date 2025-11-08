import { useState } from 'react';
import { ExternalLink, Github, Filter } from 'lucide-react';

const projects = [
  {
    title: 'AI Medical Chatbot',
    description: 'Developed an intelligent medical assistant using Gemini API and YOLOv8 for symptom analysis and object detection in medical imagery.',
    tech: ['Python', 'YOLOv8', 'Gemini API', 'Streamlit', 'OpenCV'],
    category: 'AI',
    gradient: 'from-cyan-500 to-blue-500'
  },
  {
    title: 'Credit Approval System',
    description: 'Built a robust backend system with Django REST Framework and PostgreSQL, containerized with Docker for seamless deployment.',
    tech: ['Django', 'PostgreSQL', 'Docker', 'REST API'],
    category: 'Backend',
    gradient: 'from-blue-500 to-violet-500'
  },
  {
    title: 'Quiz Management System',
    description: 'Created a full-stack quiz platform with React and TypeScript, featuring real-time scoring and user management.',
    tech: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
    category: 'Web',
    gradient: 'from-violet-500 to-purple-500'
  },
  {
    title: 'Object Recognition System',
    description: 'Implemented YOLOv8-based object detection with real-time camera integration, improving detection accuracy by 25%.',
    tech: ['Python', 'YOLOv8', 'OpenCV', 'TensorFlow'],
    category: 'AI',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Portfolio Website',
    description: 'Designed and developed a modern, responsive portfolio showcasing projects and skills with elegant animations.',
    tech: ['React', 'Bootstrap', 'Tailwind CSS', 'Lucide Icons'],
    category: 'Web',
    gradient: 'from-pink-500 to-rose-500'
  },
  {
    title: 'Smart IoT Dashboard',
    description: 'Built an embedded systems dashboard for real-time sensor monitoring and data visualization.',
    tech: ['Python', 'Flask', 'Arduino', 'MQTT'],
    category: 'IoT',
    gradient: 'from-rose-500 to-orange-500'
  }
];

const categories = ['All', 'AI', 'Web', 'Backend', 'IoT'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 px-4 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-slate-900 dark:text-white">
          Featured Projects
        </h2>
        <p className="text-center text-slate-600 dark:text-slate-400 mb-12 text-lg">
          Showcasing innovation through code
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <Filter className="w-5 h-5 text-slate-500 dark:text-slate-400 mt-2" />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg scale-105'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-200 dark:border-slate-700"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-500 group-hover:to-blue-500 transition-all duration-300">
                  {project.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300">
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </button>
                  <button className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg font-semibold hover:scale-105 transition-all duration-300">
                    <Github className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
