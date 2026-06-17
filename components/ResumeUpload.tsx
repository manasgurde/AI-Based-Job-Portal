import React, { useState, useEffect } from 'react';
import { UploadCloud, FileText, CheckCircle, Star, AlertTriangle, Loader2, Sparkles } from 'lucide-react';
import { reviewResumeQuality, ResumeReviewResult } from '../services/geminiService';
import * as pdfjsLib from 'pdfjs-dist';

// Handle ESM/CJS interop for PDF.js to safely get the library object
const pdfjs: any = (pdfjsLib as any).default || pdfjsLib;

// Initialize PDF.js worker
// We use cdn.jsdelivr.net because it serves the 'classic' script format required for workers,
// whereas esm.sh serves ES modules which can cause 'importScripts' errors in some environments.
if (pdfjs.GlobalWorkerOptions) {
    pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
}

interface ResumeUploadProps {
  onUpload: (text: string) => void;
  currentResumeText?: string;
}

export const ResumeUpload: React.FC<ResumeUploadProps> = ({ onUpload, currentResumeText }) => {
  const [text, setText] = useState(currentResumeText || '');
  const [isDragOver, setIsDragOver] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  
  // Review State
  const [isReviewing, setIsReviewing] = useState(false);
  const [reviewResult, setReviewResult] = useState<ResumeReviewResult | null>(null);

  useEffect(() => {
    if (currentResumeText) {
        setText(currentResumeText);
    }
  }, [currentResumeText]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const extractTextFromPdf = async (file: File): Promise<string> => {
    try {
      const arrayBuffer = await file.arrayBuffer();
      
      // Load the document using PDF.js
      // We explicitly provide the cMapUrl to ensure fonts are parsed correctly
      // Using the same CDN version as the worker for consistency
      const loadingTask = pdfjs.getDocument({ 
        data: arrayBuffer,
        cMapUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/',
        cMapPacked: true,
      });

      const pdf = await loadingTask.promise;
      
      let fullText = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        // In v3.x, items have a 'str' property containing the text
        const pageText = textContent.items.map((item: any) => item.str || '').join(' ');
        fullText += pageText + '\n\n';
      }
      return fullText;
    } catch (error) {
      console.error("Error parsing PDF:", error);
      throw new Error("Failed to extract text. The PDF might be image-based or password protected.");
    }
  };

  const processFile = async (file: File) => {
    setFileName(file.name);
    setIsProcessingFile(true);
    
    try {
        if (file.type === 'application/pdf') {
            const extractedText = await extractTextFromPdf(file);
            if (!extractedText.trim()) {
                throw new Error("No text found in PDF. It might be scanned/image-based.");
            }
            setText(extractedText);
        } else if (file.type === 'text/plain') {
            const reader = new FileReader();
            reader.onload = (ev) => {
                if (ev.target?.result) {
                    setText(ev.target.result as string);
                }
            };
            reader.readAsText(file);
        } else {
            alert("Please upload a PDF or .txt file.");
        }
    } catch (err: any) {
        alert(err.message || "Error processing file.");
    } finally {
        setIsProcessingFile(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) await processFile(file);
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          await processFile(e.target.files[0]);
      }
  };

  const handleSave = () => {
      onUpload(text);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
  };

  const handleReview = async () => {
      if (!text || text.length < 50) {
          alert("Please provide more resume content for analysis.");
          return;
      }
      setIsReviewing(true);
      const result = await reviewResumeQuality(text);
      setReviewResult(result);
      setIsReviewing(false);
  };

  return (
    <div className="d-flex flex-column gap-4 h-100 fade-in">
        {/* Upload Section */}
        <div className="card border-0 shadow-sm glass-card rounded-xl overflow-hidden">
        <div className="card-body p-4">
            <h5 className="card-title fw-bold mb-4 text-dark d-flex align-items-center">
                <div className="bg-primary-custom bg-opacity-10 text-primary-custom rounded p-2 me-3 shadow-sm border border-primary border-opacity-10">
                    <FileText size={20} />
                </div>
                Resume Upload
            </h5>
            
            <div 
                className={`p-5 text-center mb-4 rounded-xl transition-all ${isDragOver ? 'bg-primary-custom bg-opacity-10 border-primary' : 'bg-light bg-opacity-50 border-secondary'} border`}
                style={{ borderStyle: 'dashed', borderWidth: '2px', cursor: 'pointer' }}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById('resume-file-input')?.click()}
            >
                {isProcessingFile ? (
                    <div className="d-flex flex-column align-items-center justify-content-center py-2">
                        <Loader2 size={32} className="text-primary-custom animate-spin mb-2" />
                        <p className="mb-0 text-secondary small">Extracting text...</p>
                    </div>
                ) : (
                    <>
                        <UploadCloud size={48} className="text-secondary mb-2" />
                        <p className="mb-1 fw-medium text-dark">
                            {fileName ? `Selected: ${fileName}` : "Drag & drop PDF or Text file"}
                        </p>
                        <p className="small text-secondary mb-0">or click to browse</p>
                    </>
                )}
                <input 
                    type="file" 
                    id="resume-file-input" 
                    className="d-none" 
                    accept=".pdf,.txt"
                    onChange={handleFileSelect}
                />
            </div>

            <div className="mb-4">
                <label className="form-label small fw-bold text-dark text-uppercase tracking-wide d-flex align-items-center mb-2">
                    Resume Text {fileName ? <span className="ms-2 badge bg-success bg-opacity-10 text-success fw-normal border border-success border-opacity-25 rounded-pill">Extracted</span> : <span className="ms-2 text-secondary fw-normal text-lowercase">(editable)</span>}
                </label>
                <textarea
                    className="form-control bg-light bg-opacity-50 border-0 shadow-sm rounded-xl fs-6 p-3"
                    rows={8}
                    placeholder="Paste your resume text here..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    style={{ resize: 'none' }}
                ></textarea>
            </div>

            <button 
                onClick={handleSave}
                className={`btn btn-lg w-100 fw-bold d-flex align-items-center justify-content-center shadow-sm rounded-xl transition-all hover-scale ${isSaved ? 'btn-success text-white' : 'btn-primary-custom'}`}
                disabled={isProcessingFile}
            >
                {isSaved ? (
                    <>
                        <CheckCircle size={20} className="me-2" />
                        Saved Successfully
                    </>
                ) : "Save Resume"}
            </button>
        </div>
        </div>

        {/* AI Review Section */}
        <div className="card border-0 shadow-sm glass-card rounded-xl overflow-hidden mt-2">
            <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="card-title fw-bold mb-0 text-dark d-flex align-items-center">
                         <div className="bg-gradient-custom text-white rounded-circle p-2 me-3 shadow-sm d-inline-flex align-items-center justify-content-center" style={{ width: 36, height: 36 }}>
                            <Sparkles size={18} />
                         </div>
                         A.I. Review
                    </h5>
                    {reviewResult && (
                        <div className="text-end">
                            <span className={`badge ${reviewResult.rating >= 8 ? 'bg-success bg-opacity-10 text-success border-success' : reviewResult.rating >= 6 ? 'bg-warning bg-opacity-10 text-warning border-warning' : 'bg-danger bg-opacity-10 text-danger border-danger'} border border-opacity-25 rounded-pill px-3 py-2 shadow-sm fw-bold fs-6`}>
                                Score: {reviewResult.rating}/10
                            </span>
                        </div>
                    )}
                </div>

                {!reviewResult ? (
                    <div className="text-center py-4 bg-white bg-opacity-50 rounded-xl border border-secondary border-opacity-10">
                        <div className="mb-3 d-inline-flex align-items-center justify-content-center bg-light rounded-circle shadow-sm" style={{ width: 64, height: 64 }}>
                            <Star size={32} className="text-warning opacity-75" />
                        </div>
                        <p className="small text-secondary fw-medium px-3 mb-4">Get instant AI-powered feedback on your resume's impact, formatting, and content strength.</p>
                        <button 
                            onClick={handleReview} 
                            disabled={isReviewing || !text}
                            className="btn btn-primary-custom btn-sm fw-bold px-4 py-2 rounded-xl shadow-sm hover-scale"
                        >
                            {isReviewing ? <><Loader2 className="spinner-border spinner-border-sm me-2"/> Analyzing...</> : "Generate Review"}
                        </button>
                    </div>
                ) : (
                    <div className="fade-in">
                        <div className="p-3 mb-4 rounded-xl shadow-sm text-center" style={{ backgroundColor: 'rgba(255,255,255,0.6)', border: '1px solid var(--border)' }}>
                            <p className="small fst-italic text-secondary fw-medium mb-0 lh-lg px-2">"{reviewResult.summary}"</p>
                        </div>
                        
                        <div className="mb-4">
                            <h6 className="small fw-bold d-flex align-items-center text-uppercase tracking-wide mb-3" style={{ color: '#166534' }}>
                                <CheckCircle size={16} className="me-2 text-success"/> Core Strengths
                            </h6>
                            <ul className="mb-0 small ps-3 fw-medium text-secondary" style={{ lineHeight: '1.7' }}>
                                {reviewResult.strengths.map((s, i) => <li key={i} className="mb-2">{s}</li>)}
                            </ul>
                        </div>

                        <div className="mb-2">
                            <h6 className="small fw-bold d-flex align-items-center text-uppercase tracking-wide mb-3" style={{ color: '#b45309' }}>
                                <AlertTriangle size={16} className="me-2 text-warning"/> Areas for Growth
                            </h6>
                            <ul className="mb-0 small ps-3 fw-medium text-secondary" style={{ lineHeight: '1.7' }}>
                                {reviewResult.improvements.map((s, i) => <li key={i} className="mb-2">{s}</li>)}
                            </ul>
                        </div>
                    </div>
                )}
            </div>
        </div>
    </div>
  );
};