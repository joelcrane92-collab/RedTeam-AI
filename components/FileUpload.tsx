import React, { useCallback, useState } from 'react';
import { UploadCloud, FileText, AlertCircle, Presentation, MonitorPlay, Users } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect }) => {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const validateAndUpload = (file: File) => {
    // Validate audio, video, or PDF
    const isValidType = 
        file.type.startsWith('audio/') || 
        file.type.startsWith('video/') || 
        file.type === 'application/pdf';

    if (!isValidType) {
       setError("Please upload a valid audio file (MP3, WAV) or presentation deck (PDF)");
       return;
    }
    setError(null);
    onFileSelect(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndUpload(e.dataTransfer.files[0]);
    }
  }, [onFileSelect]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndUpload(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        className={`relative group flex flex-col items-center justify-center w-full h-80 border-2 border-dashed rounded-2xl transition-all duration-300 ease-in-out cursor-pointer
        ${dragActive 
          ? "border-rose-500 bg-rose-50 scale-[1.02]" 
          : "border-slate-300 bg-white hover:border-rose-400 hover:bg-slate-50"
        } ${error ? "border-red-300 bg-red-50" : ""}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          onChange={handleChange}
          accept="audio/*,video/*,application/pdf"
        />
        
        <div className="flex flex-col items-center justify-center pt-5 pb-6 z-0">
          {error ? (
            <div className="bg-red-100 p-4 rounded-full mb-4">
                <AlertCircle className="w-10 h-10 text-red-500" />
            </div>
          ) : (
            <div className={`p-4 rounded-full mb-4 transition-colors duration-300 ${dragActive ? "bg-rose-200" : "bg-slate-100 group-hover:bg-rose-100"}`}>
                <UploadCloud className={`w-10 h-10 transition-colors duration-300 ${dragActive ? "text-rose-700" : "text-slate-400 group-hover:text-rose-600"}`} />
            </div>
          )}
          
          <p className="mb-2 text-lg font-semibold text-slate-700">
            {dragActive ? "Drop file here" : "Upload Audio or Deck"}
          </p>
          <p className="text-sm text-slate-500">
            MP3, WAV, M4A or PDF (Max 20MB)
          </p>
          
          {error && (
            <p className="mt-4 text-sm font-medium text-red-500">
              {error}
            </p>
          )}
        </div>
      </div>
      
      <div className="mt-8 text-center">
        <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-4">Optimized for</p>
        <div className="flex justify-center gap-6 text-slate-500">
             <div className="flex items-center gap-2"><Presentation className="w-4 h-4" /> Pitch Decks</div>
             <div className="flex items-center gap-2"><MonitorPlay className="w-4 h-4" /> Keynotes</div>
             <div className="flex items-center gap-2"><Users className="w-4 h-4" /> Board Updates</div>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;