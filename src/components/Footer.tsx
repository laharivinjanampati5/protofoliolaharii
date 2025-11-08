import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-8 px-4 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 dark:from-slate-950 dark:via-blue-950 dark:to-slate-950">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-white/80 flex items-center justify-center gap-2 mb-2">
          Built with <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse" /> by Lahari Vinjanampati
        </p>
        <p className="text-white/60 text-sm">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
