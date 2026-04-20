import { Bot, Info } from 'lucide-react';
import { motion } from 'motion/react';

export default function ChatHeader() {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white border-b border-red-100 shadow-sm backdrop-blur-md bg-white/80">
      <div className="flex items-center gap-3">
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, -5, 5, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="flex items-center justify-center w-10 h-10 rounded-xl bg-red-600 text-white shadow-red-200 shadow-lg"
        >
          <Bot size={24} />
        </motion.div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-black">AmoBot</h1>
          <p className="text-xs font-medium text-red-600">Gorsituu Teeknooloojii</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 text-red-700 text-xs font-semibold">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
        </span>
        Hojii Irra
      </div>
    </header>
  );
}
