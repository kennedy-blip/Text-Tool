import { motion } from 'framer-motion';
import { Upload, FileText, Image as ImageIcon, Type, X } from 'lucide-react';
import { cn } from '../utils/cn';

interface FileUploadCardProps {
  isDragActive: boolean;
  getRootProps: () => any;
  getInputProps: () => any;
  uploadedFile: File | null;
  fileType: 'pdf' | 'image' | 'text' | null;
  onRemoveFile: () => void;
}

export function FileUploadCard({
  isDragActive,
  getRootProps,
  getInputProps,
  uploadedFile,
  fileType,
  onRemoveFile
}: FileUploadCardProps) {
  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={cn(
          "border-2 border-dashed rounded-2xl p-6 md:p-8 text-center cursor-pointer transition-all duration-300",
          isDragActive
            ? "border-violet-500 bg-violet-50 scale-[1.02]"
            : "border-slate-300 hover:border-slate-400 hover:bg-slate-50"
        )}
      >
        <input {...getInputProps()} />
        <div className="space-y-4">
          <motion.div 
            animate={isDragActive ? { y: [-5, 5, -5] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center"
          >
            <Upload className="w-8 h-8 text-slate-500" />
          </motion.div>
          <div>
            <h3 className="text-lg font-semibold text-slate-800">
              {isDragActive ? 'Drop files here' : 'Upload Files'}
            </h3>
            <p className="text-slate-600 text-sm mt-1">
              Drag & drop PDFs, images, or text files
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-lg">
              <FileText className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-blue-700">PDF</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-lg">
              <ImageIcon className="w-4 h-4 text-green-600" />
              <span className="text-sm text-green-700">Images</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-purple-50 rounded-lg">
              <Type className="w-4 h-4 text-purple-600" />
              <span className="text-sm text-purple-700">Text</span>
            </div>
          </div>
        </div>
      </div>

      {uploadedFile && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center",
                fileType === 'pdf' && "bg-red-100",
                fileType === 'image' && "bg-green-100",
                fileType === 'text' && "bg-blue-100"
              )}>
                {fileType === 'pdf' && <FileText className="w-5 h-5 text-red-600" />}
                {fileType === 'image' && <ImageIcon className="w-5 h-5 text-green-600" />}
                {fileType === 'text' && <Type className="w-5 h-5 text-blue-600" />}
              </div>
              <div>
                <p className="font-medium text-slate-800">{uploadedFile.name}</p>
                <p className="text-sm text-slate-500">
                  {(uploadedFile.size / 1024).toFixed(1)} KB • {fileType?.toUpperCase()}
                </p>
              </div>
            </div>
            <button
              onClick={onRemoveFile}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-slate-400 hover:text-slate-600" />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}