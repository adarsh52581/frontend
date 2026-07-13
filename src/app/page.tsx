"use client";

import { useState, useEffect, useRef } from "react";
import { api, EvaluationResult } from "@/lib/api";
import { ApplicantDetail } from "@/components/ApplicantDetail";
import { Search, UploadCloud, FileSpreadsheet, Loader2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const [msmeIds, setMsmeIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedApplicant, setSelectedApplicant] = useState<EvaluationResult | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-load default dataset on mount
  useEffect(() => {
    async function loadDefaultData() {
      try {
        setLoading(true);
        // Fetch the local default dataset
        const response = await fetch("/mock_msme_data.csv");
        if (!response.ok) throw new Error("Failed to load default dataset file.");
        
        const blob = await response.blob();
        const file = new File([blob], "mock_msme_data.csv", { type: "text/csv" });
        
        // Post it to backend
        const result = await api.uploadData(file);
        setMsmeIds(result.msme_ids);
      } catch (err: any) {
        setError(err.message || "Failed to initialize default dataset.");
      } finally {
        setLoading(false);
      }
    }
    
    loadDefaultData();
  }, []);

  const handleSearch = async (id: string) => {
    if (!id.trim()) return;
    try {
      setLoading(true);
      setError(null);
      const result = await api.evaluateApplicant(id.trim().toUpperCase());
      setSelectedApplicant(result);
    } catch (err: any) {
      if (err.response?.status === 404) {
        setError(`Applicant ${id} not found in the current dataset.`);
      } else {
        setError(err.message || "An error occurred during evaluation.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      setError(null);
      const result = await api.uploadData(file);
      setMsmeIds(result.msme_ids);
      setSelectedApplicant(null); // Reset view to show new list
    } catch (err: any) {
      setError(err.response?.data?.detail || err.message || "Failed to upload dataset.");
    } finally {
      setUploading(false);
      // Reset input so the same file can be selected again if needed
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  if (selectedApplicant) {
    return (
      <ApplicantDetail 
        result={selectedApplicant} 
        onBack={() => setSelectedApplicant(null)} 
      />
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">MSME Applicant Directory</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Select an applicant to view their Financial Health Card.</p>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="file"
            accept=".csv"
            ref={fileInputRef}
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading || loading}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all",
              "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 shadow-sm",
              "disabled:opacity-50 disabled:cursor-not-allowed"
            )}
          >
            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UploadCloud className="w-4 h-4" />}
            Replace Dataset
          </button>
        </div>
      </div>

      <div className="glass-card p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search by MSME_ID (e.g., MSME_0001)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
              className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-bank-green-500 focus:border-bank-green-500 text-sm text-slate-900 bg-slate-50 focus:bg-white transition-colors"
            />
          </div>
          <button
            onClick={() => handleSearch(searchQuery)}
            disabled={loading || !searchQuery.trim()}
            className="px-6 py-2.5 bg-bank-green-500 text-white font-medium text-sm rounded-lg hover:bg-bank-green-600 transition-colors disabled:opacity-50 shadow-sm flex items-center gap-2"
          >
            {loading && !msmeIds.length ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            Evaluate
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-rag-red-bg text-rag-red-text border border-rag-red-text/20 flex items-start gap-3 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Error</p>
              <p>{error}</p>
            </div>
          </div>
        )}

        <div>
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 flex items-center justify-between">
            <span>Available Applicants ({msmeIds.length})</span>
            {loading && msmeIds.length === 0 && (
              <span className="flex items-center gap-2 text-bank-green-500 normal-case">
                <Loader2 className="w-4 h-4 animate-spin" />
                Loading dataset...
              </span>
            )}
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {msmeIds.map((id) => (
              <button
                key={id}
                onClick={() => handleSearch(id)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-slate-200 bg-white hover:border-bank-green-500 hover:shadow-sm transition-all group text-left"
              >
                <FileSpreadsheet className="w-4 h-4 text-slate-400 group-hover:text-bank-green-500 transition-colors" />
                <span className="text-sm font-medium text-slate-700 group-hover:text-bank-green-600 transition-colors">{id}</span>
              </button>
            ))}
          </div>

          {!loading && msmeIds.length === 0 && !error && (
            <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
              <UploadCloud className="w-8 h-8 mx-auto text-slate-400 mb-3" />
              <p className="text-slate-500 text-sm">No data loaded. Please upload a dataset to begin.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
