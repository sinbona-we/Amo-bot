import { Bot, User, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';
import { useState } from 'react';

interface MessageBubbleProps {
  role: 'user' | 'model';
  text: string;
}

export default function MessageBubble({ role, text }: MessageBubbleProps) {
  const isBot = role === 'model';
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`flex w-full mb-6 ${isBot ? 'justify-start' : 'justify-end'}`}
    >
      <div className={`flex max-w-[85%] md:max-w-[70%] gap-3 ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
        <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
          isBot ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-600'
        }`}>
          {isBot ? (
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 5 }}
            >
              <Bot size={18} />
            </motion.div>
          ) : (
            <User size={18} />
          )}
        </div>
        
        <div className={`relative px-4 py-3 pb-8 rounded-2xl shadow-sm group ${
          isBot 
            ? 'bg-white border border-red-100 text-black rounded-tl-none' 
            : 'bg-red-600 text-white rounded-tr-none'
        }`}>
          {isBot && (
            <button
              onClick={handleCopy}
              className="absolute right-2 bottom-1.5 p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all duration-200"
              title="Waraqaa irratti waraabi"
            >
              {copied ? (
                <div className="flex items-center gap-1 text-[10px] font-medium text-red-600">
                  <Check size={14} />
                  <span>Waraabameera</span>
                </div>
              ) : (
                <Copy size={14} />
              )}
            </button>
          )}
          
          <div className="markdown-body">
            <ReactMarkdown>{text}</ReactMarkdown>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
