"use client";

import { EvaluationResult } from "@/lib/api";
import { cn } from "@/lib/utils";
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip
} from "recharts";
import { AlertCircle, CheckCircle2, AlertTriangle, ArrowLeft } from "lucide-react";

interface ApplicantDetailProps {
  result: EvaluationResult;
  onBack: () => void;
}

export function ApplicantDetail({ result, onBack }: ApplicantDetailProps) {
  const { score, category, reasoning, raw_features, msme_id } = result;

  // Determine RAG status
  let badgeColor = "";
  let badgeIcon = null;

  if (category === "disciplined" || category === "yes to go") {
    badgeColor = "bg-rag-green-bg text-rag-green-text border border-rag-green-text/20";
    badgeIcon = <CheckCircle2 className="w-5 h-5 text-rag-green-text" />;
  } else if (category === "non-disciplined") {
    badgeColor = "bg-rag-amber-bg text-rag-amber-text border border-rag-amber-text/20";
    badgeIcon = <AlertTriangle className="w-5 h-5 text-rag-amber-text" />;
  } else {
    badgeColor = "bg-rag-red-bg text-rag-red-text border border-rag-red-text/20";
    badgeIcon = <AlertCircle className="w-5 h-5 text-rag-red-text" />;
  }

  // Normalize data for Radar Chart (0 - 100)
  const upi = Number(raw_features["Monthly_UPI_Volume"]) || 0;
  const upiNormalized = Math.min((upi / 500000) * 100, 100);

  const gstVal = String(raw_features["GST_Filing_Regularity"]);
  const gstNormalized = gstVal === "Always_On_Time" ? 100 : gstVal === "Occasionally_Late" ? 50 : 0;

  const epfoVal = String(raw_features["EPFO_Contribution_Regularity"]);
  const epfoNormalized = epfoVal === "Regular" ? 100 : epfoVal === "Irregular" ? 50 : 0;

  const elecVal = String(raw_features["Electricity_Bill_Status"]);
  const elecNormalized = elecVal === "Paid_On_Time" ? 100 : elecVal === "Occasionally_Delayed" ? 50 : 0;

  const chartData = [
    { subject: "UPI Volume", value: Math.round(upiNormalized), fullMark: 100 },
    { subject: "GST Compliance", value: gstNormalized, fullMark: 100 },
    { subject: "EPFO Regularity", value: epfoNormalized, fullMark: 100 },
    { subject: "Electricity Payment", value: elecNormalized, fullMark: 100 },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={onBack}
          className="p-2 -ml-2 rounded-full hover:bg-slate-200 text-slate-500 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Applicant Detail</h1>
          <p className="text-sm text-slate-500">ID: {msme_id}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Score & Category Card */}
        <div className="glass-card p-6 flex flex-col items-center justify-center space-y-4 text-center md:col-span-1">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Financial Health Score</h2>
          <div className="text-6xl font-black text-slate-900 tracking-tighter">
            {score.toFixed(1)}
          </div>
          <div className={cn("flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm", badgeColor)}>
            {badgeIcon}
            <span className="capitalize">{category.replace(/_/g, " ")}</span>
          </div>
        </div>

        {/* Radar Chart Card */}
        <div className="glass-card p-6 md:col-span-2">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Feature Strengths (Normalized)</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: "#64748b", fontSize: 12, fontWeight: 500 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#0f172a', fontWeight: 'bold' }}
                />
                <Radar
                  name="Applicant"
                  dataKey="value"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.4}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* AI Reasoning Panel */}
        <div className="glass-card p-6">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">AI Reasoning</h2>
          <ul className="space-y-3">
            {reasoning.map((reason, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-bank-green-500 mt-2 shrink-0"></div>
                <p className="text-slate-700 leading-relaxed">{reason}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Raw Features Table */}
        <div className="glass-card p-6">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Raw Applicant Data</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <tbody className="divide-y divide-slate-100">
                {Object.entries(raw_features).map(([key, value]) => (
                  <tr key={key}>
                    <td className="py-2.5 font-medium text-slate-500 w-1/2 break-words">
                      {key.replace(/_/g, " ")}
                    </td>
                    <td className="py-2.5 text-slate-900 font-semibold w-1/2 text-right">
                      {typeof value === 'number' && key.includes('Volume') || key.includes('Balance') || key.includes('Paid') 
                        ? `₹${value.toLocaleString('en-IN')}` 
                        : value.toString().replace(/_/g, " ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
