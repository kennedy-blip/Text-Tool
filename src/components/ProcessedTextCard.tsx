import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Info } from 'lucide-react';
import { cn } from '../utils/cn';
import { ReactNode, useState, useEffect, useRef } from 'react';

interface ProcessedTextCardProps {
  id: number;
  type: string;
  processed: string;
  timestamp: Date;
  icon: ReactNode;
  color: string;
}

export function ProcessedTextCard({
  id,
  type,
  processed,
  timestamp,
  icon,
  color
}: ProcessedTextCardProps) {
  const [expandedHighlight, setExpandedHighlight] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (type === 'highlight' && contentRef.current) {
      const marks = contentRef.current.querySelectorAll('mark');
      marks.forEach((mark, idx) => {
        const highlightId = `${id}-highlight-${idx}`;
        mark.setAttribute('data-highlight-id', highlightId);
        mark.style.cursor = 'pointer';
        mark.style.transition = 'all 0.2s';
        
        mark.addEventListener('click', () => {
          setExpandedHighlight(prev => prev === highlightId ? null : highlightId);
        });

        mark.addEventListener('mouseenter', () => {
          mark.style.transform = 'scale(1.02)';
          mark.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
        });

        mark.addEventListener('mouseleave', () => {
          mark.style.transform = 'scale(1)';
          mark.style.boxShadow = 'none';
        });
      });
    }
  }, [type, processed, id]);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
    >
      <div className="px-4 md:px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center",
              color
            )}>
              {icon}
            </div>
            <div>
              <span className="font-semibold text-slate-800 capitalize">
                {type}
              </span>
              <p className="text-xs text-slate-500">
                {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
          <CheckCircle className="w-5 h-5 text-green-500" />
        </div>
      </div>
      <div 
        ref={contentRef}
        className="p-4 md:p-6 prose prose-slate max-w-none"
        dangerouslySetInnerHTML={{ 
          __html: type === 'highlight' 
            ? processed 
            : processed.replace(/\n/g, '<br/>')
        }}
      />
      
      {type === 'highlight' && (
        <div className="px-4 md:px-6 pb-4">
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-lg p-3 flex items-start gap-2">
            <Info className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-amber-700">
              💡 Click on any highlighted text to emphasize and focus on key points
            </p>
          </div>
        </div>
      )}

      <AnimatePresence>
        {expandedHighlight && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-slate-200 bg-gradient-to-r from-blue-50 to-cyan-50 px-4 md:px-6 py-4"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                <Info className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-blue-900 mb-1">Key Point Details</h4>
                <p className="text-sm text-blue-700 mb-2">
                  This section was highlighted because it contains important information or a key statement.
                </p>
                <div className="bg-white rounded-lg p-3 border border-blue-200">
                  <p className="text-xs text-slate-600 font-medium mb-1">Why this is important:</p>
                  <ul className="text-xs text-slate-700 space-y-1">
                    <li>• Contains critical information or main ideas</li>
                    <li>• Represents a key concept for understanding</li>
                    <li>• Useful for quick review and memorization</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}