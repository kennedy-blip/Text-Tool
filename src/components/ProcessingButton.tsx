import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '../utils/cn';
import { ReactNode } from 'react';

interface ProcessingButtonProps {
  label: string;
  icon: ReactNode;
  color: string;
  isProcessing: boolean;
  onClick: () => void;
}

export function ProcessingButton({
  label,
  icon,
  color,
  isProcessing,
  onClick
}: ProcessingButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      disabled={isProcessing}
      className={cn(
        "relative p-4 rounded-xl border transition-all flex flex-col items-center justify-center gap-2",
        isProcessing
          ? "bg-gradient-to-br opacity-90 cursor-wait"
          : "hover:shadow-md hover:border-slate-300 bg-white border-slate-200"
      )}
      style={{
        background: isProcessing 
          ? `linear-gradient(135deg, ${color.split(' ')[1]}, ${color.split(' ')[3]})`
          : undefined
      }}
    >
      {isProcessing ? (
        <Loader2 className="w-5 h-5 text-white animate-spin" />
      ) : (
        <>
          <div className={cn(
            "w-10 h-10 rounded-lg flex items-center justify-center",
            isProcessing 
              ? "bg-white/20" 
              : `bg-gradient-to-br ${color}`
          )}>
            {icon}
          </div>
          <span className={cn(
            "font-medium text-sm",
            isProcessing ? "text-white" : "text-slate-700"
          )}>
            {label}
          </span>
        </>
      )}
    </motion.button>
  );
}