import { Loader2, Sparkles } from "lucide-react";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import api from "../configs/api";
import toast from "react-hot-toast";

const ProfessionalSummaryForm = ({ data, onChange, setResumeData }) => {
  const { token } = useSelector((state) => state.auth);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateSummary = async () => {
    try {
      setIsGenerating(true);
      const prompt = `enhance my professional summary "${data}"`;
      const response = await api.post(
        "/api/ai/enhance-pro-sum",
        { userContent: prompt },
        { headers: { Authorization: token } },
      );
      setResumeData((prev) => ({
        ...prev,
        professional_summary: response.data.enhancedContent,
      }));
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-gray-100">
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            Professional Summary
          </h3>
          <p className="text-sm text-gray-500">
            Hook recruiters with a strong intro
          </p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 text-sm font-bold bg-purple-50 text-purple-700 rounded-xl hover:bg-purple-100 transition-all active:scale-95 border border-purple-100 shadow-sm shadow-purple-100/50"
          disabled={isGenerating}
          onClick={generateSummary}
        >
          {isGenerating ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Sparkles className="size-4" />
          )}
          {isGenerating ? "ENHANCING..." : "AI ENHANCE"}
        </button>
      </div>

      <div className="space-y-4">
        <textarea
          rows={8}
          value={data || ""}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-3 text-sm rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all resize-none bg-slate-50/30 leading-relaxed"
          placeholder="Write a compelling professional summary that highlights your key strengths and career objectives..."
        />

        <div className="bg-green-50/50 border border-green-100 p-4 rounded-2xl">
          <p className="text-sm text-green-800 leading-relaxed text-center">
            <strong className="text-green-900">Pro Tip:</strong> Keep it concise
            (3-4 sentences). Focus on your most impactful achievements and
            unique value proposition.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalSummaryForm;
