import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { 
  Sparkles, Zap, Brain, Target, FileDown, 
  Download, List, Hash, 
  Maximize2, Minimize2, RotateCw
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { cn } from './utils/cn';
import { 
  rephraseText, 
  summarizeText, 
  humanizeText, 
  convertToBullets, 
  convertToNumbers, 
  highlightKeyPoints,
  simulateProcessing 
} from './utils/mlProcessing';
import { FileUploadCard } from './components/FileUploadCard';
import { ProcessingButton } from './components/ProcessingButton';
import { ProcessedTextCard } from './components/ProcessedTextCard';

type ProcessingType = 'rephrase' | 'summarize' | 'humanize' | 'bullets' | 'numbers' | 'highlight';
type FileType = 'pdf' | 'image' | 'text';

interface ProcessedText {
  id: number;
  original: string;
  processed: string;
  type: ProcessingType;
  timestamp: Date;
}

// Theme palettes configuration
const themeConfig = {
  violet: { primary: 'from-violet-600 to-indigo-700', accent: 'violet-600', light: 'violet-50', shadow: 'indigo-300' },
  blue: { primary: 'from-blue-600 to-cyan-700', accent: 'blue-600', light: 'blue-50', shadow: 'cyan-300' },
  green: { primary: 'from-green-600 to-emerald-700', accent: 'green-600', light: 'green-50', shadow: 'emerald-300' },
  rose: { primary: 'from-rose-600 to-pink-700', accent: 'rose-600', light: 'rose-50', shadow: 'pink-300' },
  orange: { primary: 'from-orange-600 to-amber-700', accent: 'orange-600', light: 'orange-50', shadow: 'amber-300' },
};

const fontFamilies = {
  inter: 'font-sans',
  roboto: 'font-sans',
  merriweather: 'font-serif',
  poppins: 'font-sans',
};

export function App() {
  // Layout state
  const [isDark, setIsDark] = useState(false);

  // Core app state
  const [text, setText] = useState<string>('');
  const [processedTexts, setProcessedTexts] = useState<ProcessedText[]>([]);
  const [isProcessing, setIsProcessing] = useState<ProcessingType | null>(null);
  const [activeTab, setActiveTab] = useState<'input' | 'output'>('input');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [fileType, setFileType] = useState<FileType | null>(null);
  const [is3DMode, setIs3DMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [language, setLanguage] = useState<'en' | 'es' | 'fr'>('en');
  const [history, setHistory] = useState<ProcessedText[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem('textflow-history');
      if (!raw) return [];
      const parsed = JSON.parse(raw) as (Omit<ProcessedText, 'timestamp'> & { timestamp: string })[];
      return parsed.map(item => ({ ...item, timestamp: new Date(item.timestamp) }));
    } catch {
      return [];
    }
  });
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  // Theme customization state
  const [colorPalette, setColorPalette] = useState<'violet' | 'blue' | 'green' | 'rose' | 'orange'>(() => {
    return (localStorage.getItem('textflow-palette') as any) || 'violet';
  });
  const [fontFamily, setFontFamily] = useState<'inter' | 'roboto' | 'merriweather' | 'poppins'>(() => {
    return (localStorage.getItem('textflow-font') as any) || 'inter';
  });

  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'application/pdf': ['.pdf'],
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
      'text/plain': ['.txt']
    },
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (file) {
        setUploadedFile(file);
        if (file.type === 'application/pdf') {
          setFileType('pdf');
          toast.success('PDF uploaded successfully!');
        } else if (file.type.startsWith('image/')) {
          setFileType('image');
          toast.success('Image uploaded successfully!');
        } else {
          setFileType('text');
          toast.success('Text file uploaded successfully!');
        }
        
        // Simulate file reading
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result as string;
          setText(content.substring(0, 1000) + '... [File content loaded]');
        };
        reader.readAsText(file);
      }
    }
  });

  const handleRemoveFile = () => {
    setUploadedFile(null);
    setFileType(null);
  };

  const processText = async (type: ProcessingType) => {
    if (!text.trim()) {
      toast.error('Please enter some text first');
      return;
    }

    setIsProcessing(type);
    
    // Simulate ML processing delay
    await simulateProcessing(1500);
    
    let processed = '';
    switch (type) {
      case 'rephrase':
        processed = rephraseText(text);
        break;
      case 'summarize':
        processed = summarizeText(text);
        break;
      case 'humanize':
        processed = humanizeText(text);
        break;
      case 'bullets':
        processed = convertToBullets(text);
        break;
      case 'numbers':
        processed = convertToNumbers(text);
        break;
      case 'highlight':
        processed = highlightKeyPoints(text);
        break;
    }

    const newProcessedText: ProcessedText = {
      id: Date.now(),
      original: text,
      processed,
      type,
      timestamp: new Date()
    };

    setProcessedTexts(prev => [newProcessedText, ...prev]);
    saveToHistory(newProcessedText);
    setIsProcessing(null);
    setActiveTab('output');
    toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} completed!`);
  };

  const downloadAsPDF = () => {
    if (!processedTexts.length) {
      toast.error('No processed text to download');
      return;
    }
    
    toast.success('PDF download started (simulated)');
    // In a real app, use html2canvas and jsPDF here
  };

  const downloadAsText = () => {
    if (!processedTexts.length) {
      toast.error('No processed text to download');
      return;
    }
    
    const content = processedTexts.map(pt => 
      `=== ${pt.type.toUpperCase()} ===\n${pt.processed}\n\n`
    ).join('');
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `processed-text-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('Text file downloaded!');
  };

  const clearAll = () => {
    setText('');
    setProcessedTexts([]);
    setUploadedFile(null);
    setFileType(null);
    window.localStorage.removeItem('textflow-history');
    setHistory([]);
    toast.success('All cleared!');
  };

  const saveToHistory = (item: ProcessedText) => {
    setHistory(prev => {
      const next = [item, ...prev].slice(0, 50);
      window.localStorage.setItem(
        'textflow-history',
        JSON.stringify(
          next.map(h => ({ ...h, timestamp: h.timestamp.toISOString() }))
        )
      );
      return next;
    });
  };

  const latestSummary = processedTexts.find(pt => pt.type === 'summarize');

  const handleReadAloud = () => {
    if (!latestSummary) {
      toast.error('No summary available to read aloud');
      return;
    }
    const synth = window.speechSynthesis;
    if (!synth) {
      toast.error('Text-to-speech is not supported in this browser');
      return;
    }
    if (isSpeaking) {
      synth.cancel();
      setIsSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(latestSummary.processed.replace(/<[^>]+>/g, ' '));
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    synth.speak(utterance);
  };

  const handleThemeChange = (palette: typeof colorPalette) => {
    setColorPalette(palette);
    localStorage.setItem('textflow-palette', palette);
    toast.success(`Switched to ${palette} theme`);
  };

  const handleFontChange = (font: typeof fontFamily) => {
    setFontFamily(font);
    localStorage.setItem('textflow-font', font);
    toast.success(`Font changed to ${font}`);
  };

  const currentTheme = themeConfig[colorPalette];
  const currentFont = fontFamilies[fontFamily];

  const processingButtons = [
    { type: 'rephrase' as ProcessingType, label: 'Rephrase', icon: <RotateCw className="w-4 h-4" />, color: 'from-purple-500 to-pink-500' },
    { type: 'summarize' as ProcessingType, label: 'Summarize', icon: <Minimize2 className="w-4 h-4" />, color: 'from-blue-500 to-cyan-500' },
    { type: 'humanize' as ProcessingType, label: 'Humanize', icon: <Brain className="w-4 h-4" />, color: 'from-green-500 to-emerald-500' },
    { type: 'bullets' as ProcessingType, label: 'Bullets', icon: <List className="w-4 h-4" />, color: 'from-orange-500 to-red-500' },
    { type: 'numbers' as ProcessingType, label: 'Numbers', icon: <Hash className="w-4 h-4" />, color: 'from-indigo-500 to-violet-500' },
    { type: 'highlight' as ProcessingType, label: 'Highlight', icon: <Target className="w-4 h-4" />, color: 'from-yellow-500 to-amber-500' },
  ];

  return (
    <div className={cn(
      "min-h-screen p-4 md:p-8 transition-all duration-500",
      currentFont,
      isDark
        ? "bg-gradient-to-br from-slate-950 via-slate-900 to-zinc-900 text-slate-50"
        : "bg-gradient-to-br from-slate-50 via-white to-zinc-100 text-slate-900",
      is3DMode && "perspective-1000",
      isFullscreen && (isDark ? "fixed inset-0 z-50 bg-slate-950" : "fixed inset-0 z-50 bg-white")
    )}>
      <Toaster position="top-right" />
      
      {/* Header */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-8 md:mb-12"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <motion.div 
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative"
            >
              <div className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br ${currentTheme.primary} shadow-lg shadow-${currentTheme.shadow} flex items-center justify-center`}>
                <Brain className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute -top-1 -right-1 w-4 h-4 md:w-5 md:h-5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 shadow-lg"
              />
            </motion.div>
            <div>
              <h1 className={`text-2xl md:text-3xl font-bold bg-gradient-to-r ${currentTheme.primary} bg-clip-text text-transparent`}>
                TextFlow ML
              </h1>
              <p className="text-slate-600 text-sm md:text-base">Advanced Text Processing with ML</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={colorPalette}
              onChange={(e) => handleThemeChange(e.target.value as typeof colorPalette)}
              className="px-2 py-1.5 rounded-lg border text-xs bg-white text-slate-700"
              title="Color Theme"
            >
              <option value="violet">🟣 Violet</option>
              <option value="blue">🔵 Blue</option>
              <option value="green">🟢 Green</option>
              <option value="rose">🌸 Rose</option>
              <option value="orange">🟠 Orange</option>
            </select>

            <select
              value={fontFamily}
              onChange={(e) => handleFontChange(e.target.value as typeof fontFamily)}
              className="px-2 py-1.5 rounded-lg border text-xs bg-white text-slate-700"
              title="Font Family"
            >
              <option value="inter">Inter</option>
              <option value="roboto">Roboto</option>
              <option value="merriweather">Merriweather</option>
              <option value="poppins">Poppins</option>
            </select>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as 'en' | 'es' | 'fr')}
              className="px-2 py-1.5 rounded-lg border text-xs bg-white text-slate-700"
              title="Language"
            >
              <option value="en">EN</option>
              <option value="es">ES</option>
              <option value="fr">FR</option>
            </select>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsDark(!isDark)}
              className={cn(
                "px-3 py-2 rounded-lg text-xs font-medium border",
                isDark
                  ? "bg-slate-900 border-slate-700 text-amber-300"
                  : "bg-white border-slate-200 text-slate-700"
              )}
            >
              {isDark ? 'Dark' : 'Light'}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIs3DMode(!is3DMode)}
              className={cn(
                "px-4 py-2 rounded-lg font-medium transition-all",
                is3DMode 
                  ? "bg-gradient-to-r from-violet-600 to-indigo-700 text-white shadow-lg"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300"
              )}
            >
              {is3DMode ? '2D View' : '3D View'}
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 rounded-lg bg-white border border-slate-200 hover:border-slate-300"
            >
              {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      <div className={cn(
        "grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 transition-all duration-500",
        is3DMode && "transform-gpu rotate-x-5"
      )}>
        {/* Left Panel - Input */}
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Tabs */}
          <div className="flex border-b border-slate-200">
            <button
              onClick={() => setActiveTab('input')}
              className={cn(
                "flex-1 py-3 font-medium text-center transition-all",
                activeTab === 'input'
                  ? `text-${currentTheme.accent} border-b-2 border-${currentTheme.accent}`
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              Input
            </button>
            <button
              onClick={() => setActiveTab('output')}
              className={cn(
                "flex-1 py-3 font-medium text-center transition-all",
                activeTab === 'output'
                  ? `text-${currentTheme.accent} border-b-2 border-${currentTheme.accent}`
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              Output ({processedTexts.length})
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'input' ? (
              <motion.div
                key="input"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {/* File Upload */}
                <FileUploadCard
                  isDragActive={isDragActive}
                  getRootProps={getRootProps}
                  getInputProps={getInputProps}
                  uploadedFile={uploadedFile}
                  fileType={fileType}
                  onRemoveFile={handleRemoveFile}
                />

                {/* Text Input */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-4 md:px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-slate-800">Text Input</h3>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setText('')}
                          className="text-sm text-slate-500 hover:text-slate-700 px-3 py-1 hover:bg-slate-100 rounded-lg"
                        >
                          Clear
                        </button>
                        <button
                          onClick={() => {
                            const sampleText = "Machine learning is a subset of artificial intelligence that enables systems to learn and improve from experience without being explicitly programmed. It focuses on developing computer programs that can access data and use it to learn for themselves. The process of learning begins with observations or data, such as examples, direct experience, or instruction, in order to look for patterns in data and make better decisions in the future based on the examples that we provide.";
                            setText(sampleText);
                          }}
                          className="text-sm text-violet-600 hover:text-violet-700 px-3 py-1 hover:bg-violet-50 rounded-lg"
                        >
                          Sample Text
                        </button>
                      </div>
                    </div>
                  </div>
                  <textarea
                    ref={textAreaRef}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Enter your text here, or upload a file above..."
                    className="w-full h-64 md:h-72 p-4 md:p-6 resize-none focus:outline-none text-slate-700 placeholder-slate-400"
                  />
                  <div className="px-4 md:px-6 py-3 border-t border-slate-200 bg-slate-50 text-sm text-slate-500">
                    {text.length} characters • {text.split(/\s+/).filter(w => w).length} words
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="output"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                ref={outputRef}
                className="space-y-6"
              >
                {history.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-slate-200 p-8 md:p-12 text-center">
                    <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mb-6">
                      <Sparkles className="w-10 h-10 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">No Processed Text Yet</h3>
                    <p className="text-slate-600">
                      Process some text using the ML tools to see results here
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {history.map((item) => {
                      const button = processingButtons.find(b => b.type === item.type);
                      const colorClass = item.type === 'rephrase' ? "bg-purple-100" :
                                        item.type === 'summarize' ? "bg-blue-100" :
                                        item.type === 'humanize' ? "bg-green-100" :
                                        item.type === 'bullets' ? "bg-orange-100" :
                                        item.type === 'numbers' ? "bg-indigo-100" :
                                        "bg-yellow-100";
                      
                      return (
                        <ProcessedTextCard
                          key={item.id}
                          id={item.id}
                          type={item.type}
                          processed={item.processed}
                          timestamp={item.timestamp}
                          icon={button?.icon}
                          color={colorClass}
                        />
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Right Panel - ML Tools */}
        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {/* ML Processing Tools */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className={`px-4 md:px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-${currentTheme.light} to-${currentTheme.light}`}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${currentTheme.primary} flex items-center justify-center`}>
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">ML Processing Tools</h3>
                  <p className="text-sm text-slate-600">Advanced text transformation</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 md:p-6">
              <div className="grid grid-cols-2 gap-3">
                {processingButtons.map((button) => (
                  <ProcessingButton
                    key={button.type}
                    label={button.label}
                    icon={button.icon}
                    color={button.color}
                    isProcessing={isProcessing === button.type}
                    onClick={() => processText(button.type)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Download Options */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-4 md:px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-emerald-50 to-green-50">
              <h3 className="font-semibold text-slate-800">Export Results</h3>
            </div>
            <div className="p-4 md:p-6 space-y-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={downloadAsPDF}
                disabled={processedTexts.length === 0}
                className={cn(
                  "w-full p-4 rounded-xl border flex items-center justify-center gap-3 transition-all",
                  processedTexts.length === 0
                    ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-red-50 to-orange-50 border-red-200 hover:border-red-300 text-red-700 hover:shadow-sm"
                )}
              >
                <FileDown className="w-5 h-5" />
                <span className="font-medium">Download as PDF</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={downloadAsText}
                disabled={processedTexts.length === 0}
                className={cn(
                  "w-full p-4 rounded-xl border flex items-center justify-center gap-3 transition-all",
                  processedTexts.length === 0
                    ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200 hover:border-blue-300 text-blue-700 hover:shadow-sm"
                )}
              >
                <Download className="w-5 h-5" />
                <span className="font-medium">Download as Text</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleReadAloud}
                disabled={!latestSummary}
                className={cn(
                  "w-full p-3 rounded-xl border flex items-center justify-center gap-3 transition-all text-sm",
                  !latestSummary
                    ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed"
                    : isSpeaking
                      ? "bg-emerald-600 border-emerald-700 text-white shadow-sm"
                      : "bg-gradient-to-r from-emerald-50 to-green-50 border-emerald-200 hover:border-emerald-300 text-emerald-700 hover:shadow-sm"
                )}
              >
                <Sparkles className="w-4 h-4" />
                <span className="font-medium">
                  {isSpeaking ? 'Stop Reading' : 'Read Summary Aloud'}
                </span>
              </motion.button>
            </div>
          </div>

          {/* Stats & Actions */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-4 md:px-6 py-4 border-b border-slate-200">
              <h3 className="font-semibold text-slate-800">Quick Actions</h3>
            </div>
            <div className="p-4 md:p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-violet-600">{processedTexts.length}</div>
                  <div className="text-sm text-slate-600">Processed</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-emerald-600">{text.length}</div>
                  <div className="text-sm text-slate-600">Characters</div>
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={clearAll}
                className="w-full p-3 rounded-xl border border-slate-200 hover:border-slate-300 bg-white text-slate-700 font-medium hover:shadow-sm transition-all"
              >
                Clear All
              </motion.button>
            </div>
          </div>

          {/* Info Panel */}
          <div className={`bg-gradient-to-br from-${currentTheme.light} to-${currentTheme.light} rounded-2xl border border-${currentTheme.accent}/30 p-4 md:p-6`}>
            <div className="flex items-start gap-3">
              <Brain className={`w-5 h-5 text-${currentTheme.accent} mt-1`} />
              <div>
                <h4 className={`font-semibold text-${currentTheme.accent} mb-2`}>How it works</h4>
                <ul className={`space-y-2 text-sm text-${currentTheme.accent}/80`}>
                  <li className="flex items-start gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full bg-${currentTheme.accent} mt-1.5`} />
                    Upload PDFs, images, or text files
                  </li>
                  <li className="flex items-start gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full bg-${currentTheme.accent} mt-1.5`} />
                    Use ML tools for text transformation
                  </li>
                  <li className="flex items-start gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full bg-${currentTheme.accent} mt-1.5`} />
                    Export results as PDF or text
                  </li>
                  <li className="flex items-start gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full bg-${currentTheme.accent} mt-1.5`} />
                    Click highlights for detailed explanations
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-8 md:mt-12 pt-6 border-t border-slate-200 text-center text-slate-600 text-sm"
      >
        <p>TextFlow ML • Advanced Text Processing Platform • No AI Integration</p>
        <p className="mt-1">Built with React, TypeScript, and Machine Learning Models</p>
      </motion.footer>
    </div>
  );
}