import { Sparkles, Zap, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-slate-900 dark:text-white">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-cyan-500 to-blue-500 p-1">
              <div className="w-full h-full bg-slate-800 rounded-xl flex items-center justify-center">
                <div className="text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-blue-400">
                  LV
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              I'm a <span className="font-semibold text-cyan-600 dark:text-cyan-400">B.Tech Computer Science (Data Science)</span> student
              with a passion for building intelligent systems that make a real-world impact. My journey spans across
              <span className="font-semibold text-blue-600 dark:text-blue-400"> Full-Stack Development</span>,
              <span className="font-semibold text-blue-600 dark:text-blue-400"> AI/ML</span>, and
              <span className="font-semibold text-blue-600 dark:text-blue-400"> Embedded Systems</span>.
            </p>

            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              I thrive on tackling complex challenges and transforming innovative ideas into functional solutions.
              From developing AI-powered medical chatbots to building robust backend systems, I bring creativity
              and technical expertise to every project.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center p-4 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30 dark:to-blue-950/30 rounded-xl hover:scale-105 transition-transform duration-300">
                <Sparkles className="w-8 h-8 mx-auto mb-2 text-cyan-600 dark:text-cyan-400" />
                <p className="font-semibold text-slate-900 dark:text-white text-sm">Innovator</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 rounded-xl hover:scale-105 transition-transform duration-300">
                <Zap className="w-8 h-8 mx-auto mb-2 text-blue-600 dark:text-blue-400" />
                <p className="font-semibold text-slate-900 dark:text-white text-sm">Fast Learner</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30 dark:to-blue-950/30 rounded-xl hover:scale-105 transition-transform duration-300">
                <Users className="w-8 h-8 mx-auto mb-2 text-cyan-600 dark:text-cyan-400" />
                <p className="font-semibold text-slate-900 dark:text-white text-sm">Team Player</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
