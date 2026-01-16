
import React, { useState } from 'react';
import { MedicalDocument } from '../types';
import { Upload, FileText, Trash2, Search, Plus, ExternalLink } from 'lucide-react';

interface Props {
  documents: MedicalDocument[];
  onAdd: (doc: MedicalDocument) => void;
  onDelete: (id: string) => void;
}

const DocumentManager: React.FC<Props> = ({ documents, onAdd, onDelete }) => {
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const doc: MedicalDocument = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        uploadDate: new Date().toISOString(),
        fileType: file.type,
        dataUrl: event.target?.result as string,
      };
      onAdd(doc);
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Medical Documents</h1>
          <p className="text-slate-500 font-medium">Keep prescriptions, scans, and reports in one secure place.</p>
        </div>
        <label className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-purple-200 transition-all cursor-pointer flex items-center gap-2 active:scale-95">
          <Upload size={18} />
          {isUploading ? 'Uploading...' : 'Upload Document'}
          <input type="file" className="hidden" onChange={handleFileUpload} />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {documents.length === 0 ? (
          <div className="col-span-full py-20 text-center text-slate-400 bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <FileText className="mx-auto mb-4 opacity-20" size={64} />
            <p className="text-lg font-bold text-slate-500">No documents yet</p>
            <p className="text-sm">Upload your baby's first medical records here.</p>
          </div>
        ) : (
          documents.map(doc => (
            <div key={doc.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col group transition-all hover:shadow-md">
              <div className="bg-purple-50 text-purple-600 p-4 rounded-2xl w-fit mb-4">
                <FileText size={24} />
              </div>
              <h3 className="font-bold text-slate-800 text-lg line-clamp-1 mb-1">{doc.name}</h3>
              <p className="text-slate-400 text-xs font-medium mb-6">Added on {new Date(doc.uploadDate).toLocaleDateString()}</p>
              
              <div className="mt-auto flex items-center gap-3">
                <a 
                  href={doc.dataUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex-grow flex items-center justify-center gap-2 bg-slate-50 text-slate-700 py-3 rounded-xl font-bold text-xs hover:bg-slate-100 transition-colors"
                >
                  <ExternalLink size={14} /> View Document
                </a>
                <button 
                  onClick={() => onDelete(doc.id)}
                  className="p-3 text-slate-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DocumentManager;
