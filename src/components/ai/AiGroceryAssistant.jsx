import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Bot, Loader2, Send, ShoppingCart, Sparkles, X } from 'lucide-react';
import { api, formatCurrency, getErrorMessage } from '../../lib/api';
import { useCart } from '../../context/CartContext';

const QUICK_PROMPTS = [
  'Suggest a healthy weekly grocery list',
  'Ingredients for chicken biryani for 4',
  'Healthy alternative if strawberries are out of stock',
  'How much milk & eggs for a family of 3?',
];

export const AiGroceryAssistant = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hi! I’m GreenBasket AI 🌿 Ask me for weekly shopping lists, meal ingredients, unit & quantity tips, or fresh product recommendations from our live stores.',
      products: [],
    },
  ]);
  const endRef = useRef(null);
  const { addToCart } = useCart();

  const scrollToBottom = () => {
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 60);
  };

  const sendMessage = async (textOverride) => {
    const query = (textOverride ?? input).trim();
    if (!query || loading) return;

    const userMsg = { role: 'user', content: query };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);
    scrollToBottom();

    try {
      const { data } = await api.post('/ai/chat', {
        message: query,
        history: nextHistory.slice(-6).map((m) => ({ role: m.role, content: m.content })),
      });
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: data?.data?.reply || 'Here is what I found for your basket.',
          products: data?.data?.recommendedProducts || [],
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          isError: true,
          content: getErrorMessage(
            err,
            'The AI assistant is temporarily unavailable. Please try again in a moment.'
          ),
          products: [],
        },
      ]);
    } finally {
      setLoading(false);
      scrollToBottom();
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen(true)}
            aria-label="Open GreenBasket AI Grocery Assistant"
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 pl-4 pr-5 py-3.5 rounded-full bg-brand-700 text-white shadow-float hover:bg-brand-800 transition-colors"
          >
            <div className="relative">
              <Sparkles className="w-5 h-5 text-brand-300" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <span className="text-sm font-bold hidden sm:inline">Ask AI Assistant</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[400px] h-[560px] max-h-[82vh] bg-white rounded-3xl shadow-float border border-slate-200 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-brand-800 to-brand-700 text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-brand-200" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base leading-tight">
                    GreenBasket AI
                  </h3>
                  <p className="text-[11px] text-brand-100/85">
                    Powered by Google Gemini
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-white/15 flex items-center justify-center transition-colors"
                aria-label="Close AI Assistant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-canvas">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-brand-700 text-white rounded-br-sm'
                        : msg.isError
                        ? 'bg-rose-50 text-rose-700 border border-rose-200 rounded-bl-sm'
                        : 'bg-white text-slate-800 border border-slate-100 shadow-sm rounded-bl-sm'
                    }`}
                  >
                    {msg.content}
                  </div>

                  {/* Catalog Product Cards */}
                  {msg.products?.length > 0 && (
                    <div className="mt-2 w-full space-y-2">
                      {msg.products.map((p) => (
                        <div
                          key={p._id}
                          className="bg-white border border-brand-100 rounded-xl p-2 flex items-center gap-2.5 shadow-sm"
                        >
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-12 h-12 rounded-lg object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <Link
                              to={`/products/${p._id}`}
                              onClick={() => setOpen(false)}
                              className="text-xs font-bold text-slate-900 hover:text-brand-700 truncate block"
                            >
                              {p.name}
                            </Link>
                            <p className="text-[11px] text-slate-500">
                              {formatCurrency(p.discountPrice || p.price)} · {p.unit}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => addToCart(p._id, 1)}
                            className="w-8 h-8 rounded-lg bg-brand-50 text-brand-700 hover:bg-brand-700 hover:text-white flex items-center justify-center transition-colors shrink-0"
                            title="Add to Cart"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 text-xs text-slate-500 bg-white border border-slate-100 rounded-2xl px-4 py-2.5 w-fit">
                  <Loader2 className="w-4 h-4 animate-spin text-brand-600" />
                  Thinking of fresh suggestions...
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick Prompts */}
            {messages.length <= 2 && (
              <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="shrink-0 text-[11px] font-semibold px-2.5 py-1.5 rounded-full bg-brand-50 text-brand-700 hover:bg-brand-100 border border-brand-100 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-3 bg-white border-t border-slate-100 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about groceries, meals, or units..."
                className="gb-input py-2.5 text-xs flex-1"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="w-10 h-10 rounded-xl bg-brand-700 text-white hover:bg-brand-800 disabled:opacity-50 flex items-center justify-center shrink-0 transition-colors"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
