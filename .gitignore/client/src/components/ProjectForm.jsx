import { Loader2, Plus, Sparkles, Trash2 } from "lucide-react";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import api from "../configs/api";
import toast from "react-hot-toast";

const ProjectForm = ({ data, onChange }) => {
  const { token } = useSelector((state) => state.auth);
  const [enhancingIndex, setEnhancingIndex] = useState(null);

  const addProject = () => {
    const newProject = {
      name: "",
      type: "",
      description: "",
      link: "",
    };
    onChange([...data, newProject]);
  };

  const removeProject = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
  };

  const updateProject = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const enhanceProject = async (index) => {
    const project = data[index];
    if (!project.description) {
      toast.error("Please enter a description first");
      return;
    }

    try {
      setEnhancingIndex(index);
      const prompt = `enhance my project description: "${project.description}" ${project.name ? `for project "${project.name}"` : ""} ${project.type ? `of type "${project.type}"` : ""}`;
      const response = await api.post(
        "/api/ai/enhance-project-desc",
        { userContent: prompt },
        { headers: { Authorization: token } }
      );
      
      updateProject(index, "description", response.data.enhancedContent);
      toast.success("Project description enhanced!");
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setEnhancingIndex(null);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between pb-4 border-b border-gray-100">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Projects</h3>
          <p className="text-sm text-gray-500">Showcase your best work</p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 text-sm font-bold bg-green-50 text-green-700 rounded-xl hover:bg-green-100 transition-all active:scale-95 border border-green-100"
          onClick={addProject}
        >
          <Plus className="size-4" /> Add Project
        </button>
      </div>

      <div className="space-y-6 mt-6">
        {data.map((project, index) => (
          <div
            key={index}
            className="p-5 border border-gray-100 rounded-2xl bg-slate-50/30 space-y-4 shadow-sm"
          >
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-bold text-gray-700">
                Project #{index + 1}
              </h4>
              <button
                onClick={() => removeProject(index)}
                className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                title="Remove Project"
              >
                <Trash2 className="size-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">
                  Project Name
                </label>
                <input
                  onChange={(e) => updateProject(index, "name", e.target.value)}
                  value={project.name || ""}
                  type="text"
                  placeholder="e.g. AI Resume Builder"
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">
                  Project Type
                </label>
                <input
                  onChange={(e) => updateProject(index, "type", e.target.value)}
                  value={project.type || ""}
                  type="text"
                  placeholder="e.g. Web Application"
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all"
                />
              </div>

              <div className="md:col-span-2 space-y-1.5">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">
                  Project Link
                </label>
                <input
                  onChange={(e) => updateProject(index, "link", e.target.value)}
                  value={project.link || ""}
                  type="url"
                  placeholder="e.g. https://github.com/yourusername/project"
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all"
                />
              </div>

              <div className="md:col-span-2 space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">
                    Description
                  </label>
                  <button
                    onClick={() => enhanceProject(index)}
                    disabled={enhancingIndex === index}
                    className="flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-all active:scale-95 border border-purple-100 shadow-sm shadow-purple-100/50 disabled:opacity-50"
                  >
                    {enhancingIndex === index ? (
                      <Loader2 className="size-3 animate-spin" />
                    ) : (
                      <Sparkles className="size-3" />
                    )}
                    {enhancingIndex === index ? "ENHANCING..." : "AI ENHANCE"}
                  </button>
                </div>
                <textarea
                  onChange={(e) =>
                    updateProject(index, "description", e.target.value)
                  }
                  value={project.description || ""}
                  placeholder="Describe your project, technologies used, and your contribution"
                  className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all resize-none"
                  rows={4}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectForm;
