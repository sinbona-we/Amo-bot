import { useState, useRef, useEffect } from 'react';
import ChatHeader from './components/ChatHeader';
import MessageBubble from './components/MessageBubble';
import ChatInput from './components/ChatInput';
import { chatWithAmoBot, Message } from './lib/gemini';
import { Bot, Terminal, LineChart, ShieldCheck, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    const userMessage: Message = { role: 'user', parts: [{ text }] };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await chatWithAmoBot(messages, text);
      if (response) {
        setMessages((prev) => [...prev, { role: 'model', parts: [{ text: response }] }]);
      }
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        { 
          role: 'model', 
          parts: [{ text: "Dogoggorri uumameera. Maaloo intarneetii kee mirkaneeffadhu ykn xiqqoo booda deebisii yaali." }] 
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
      <ChatHeader />

      <main className="flex-1 flex flex-col max-w-4xl mx-auto w-full px-4 pt-6 pb-2">
        <AnimatePresence mode="wait">
          {messages.length === 0 ? (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col items-center justify-center text-center px-4"
            >
              <motion.div 
                animate={{ 
                  y: [0, -10, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="mb-6 w-20 h-20 rounded-3xl bg-red-600 flex items-center justify-center text-white shadow-2xl shadow-red-200"
              >
                <Bot size={40} />
              </motion.div>
              <h2 className="text-3xl font-bold text-black mb-3">Ashaam, Ani AmoBot!</h2>
              <p className="text-black max-w-md mb-12">
                Ani gorsituu keessan kan teeknooloojii fi bizinasii interneetii irratti xiyyeeffatudha. 
                Si gargaaruuf qophiidha!
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
                {[
                  { icon: <Terminal size={20} />, title: "Teeknooloojii", desc: "Software, Coding, AI fi kkf." },
                  { icon: <LineChart size={20} />, title: "Bizinasii", desc: "E-commerce fi Digital Marketing." },
                  { icon: <ShieldCheck size={20} />, title: "Nageenya", desc: "Cybersecurity fi Of-eeggannoo." },
                  { icon: <Sparkles size={20} />, title: "Startup", desc: "Yaada bizinasii haaraa jalqabuu." },
                ].map((item, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(`Waa'ee ${item.title} odeeffannoo naaf kenni.`)}
                    className="flex items-start gap-4 p-4 bg-white border border-red-50 rounded-2xl text-left hover:border-red-500 hover:shadow-lg hover:shadow-red-500/5 transition-all group"
                  >
                    <div className="p-2 bg-red-50 text-red-600 rounded-lg group-hover:bg-red-600 group-hover:text-white transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-black">{item.title}</h3>
                      <p className="text-xs text-black/70">{item.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <div key="chat" className="flex-1 overflow-y-auto last:mb-32">
              {messages.map((msg, index) => (
                <MessageBubble key={index} role={msg.role} text={msg.parts[0].text} />
              ))}
              {isLoading && (
                <div className="flex justify-start mb-6">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white">
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      >
                        <Bot size={18} />
                      </motion.div>
                    </div>
                    <div className="bg-white border border-red-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                      <motion.span
                        animate={{ opacity: [0, 1, 0], scale: [1, 1.5, 1] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                        className="w-1.5 h-1.5 bg-red-400 rounded-full"
                      />
                      <motion.span
                        animate={{ opacity: [0, 1, 0], scale: [1, 1.5, 1] }}
                        transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                        className="w-1.5 h-1.5 bg-red-400 rounded-full"
                      />
                      <motion.span
                        animate={{ opacity: [0, 1, 0], scale: [1, 1.5, 1] }}
                        transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                        className="w-1.5 h-1.5 bg-red-400 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </AnimatePresence>
      </main>

      <ChatInput onSend={handleSendMessage} isLoading={isLoading} />
    </div>
  );
}
