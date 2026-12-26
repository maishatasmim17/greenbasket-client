import { motion } from 'framer-motion';

export const LoadingScreen = ({ message = 'Loading fresh groceries...' }) => (
  <div className="min-h-screen bg-canvas flex flex-col items-center justify-center px-6">
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center text-center"
    >
      <div className="relative w-16 h-16 mb-5">
        <motion.div
          className="absolute inset-0 rounded-2xl bg-brand-700/15"
          animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0.2, 0.6] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="relative w-16 h-16 rounded-2xl bg-brand-700 flex items-center justify-center shadow-card text-white">
          <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none">
            <path
              d="M7 13h18l-2.1 12.2a2 2 0 0 1-2 1.8H11.1a2 2 0 0 1-2-1.8L7 13Z"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path
              d="M11.5 13V10a4.5 4.5 0 0 1 9 0v3"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <circle cx="22.5" cy="9" r="3" fill="#4ADE80" />
          </svg>
        </div>
      </div>
      <h2 className="font-display text-2xl font-bold text-slate-900">
        Green<span className="text-brand-500">Basket</span>
      </h2>
      <p className="mt-1.5 text-sm text-slate-500">{message}</p>
      <div className="mt-5 w-44 h-1.5 bg-brand-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-brand-500 rounded-full w-1/2"
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  </div>
);
