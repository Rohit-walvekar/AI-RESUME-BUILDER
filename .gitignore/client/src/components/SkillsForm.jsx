import { Plus, Sparkles, X } from "lucide-react";
import React, { useState } from "react";

const SkillsForm = ({ data, onChange }) => {
  const [newSkill, setNewSkill] = useState("");

  const addSkill = () => {
    if (newSkill.trim() && !data.includes(newSkill.trim())) {
      onChange([...data, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (indexToRemove) => {
    onChange(data.filter((_, index) => index != indexToRemove));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-gray-100">
        <h3 className="text-lg font-bold text-gray-900">Skills</h3>
        <p className="text-sm text-gray-500">
          Showcase your technical and soft skills
        </p>
      </div>

      <div className="flex gap-2">
        <div className="flex-1 relative group">
          <input
            className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all bg-slate-50/30"
            type="text"
            placeholder="e.g. React, Python, Leadership..."
            onChange={(e) => setNewSkill(e.target.value)}
            value={newSkill}
            onKeyDown={handleKeyPress}
          />
        </div>
        <button
          className="flex items-center justify-center p-2.5 w-11 h-11 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-green-200"
          onClick={addSkill}
          disabled={!newSkill.trim()}
          title="Add Skill"
        >
          <Plus className="size-5" />
        </button>
      </div>

      {data.length > 0 ? (
        <div className="flex flex-wrap gap-2.5">
          {data.map((skill, index) => (
            <span
              key={index}
              className="flex items-center gap-1.5 px-4 py-2 bg-green-50 text-green-700 border border-green-100 rounded-xl text-sm font-semibold group hover:bg-green-100 transition-all cursor-default"
            >
              {skill}
              <button
                className="ml-1 text-green-400 hover:text-green-600 hover:bg-white/50 rounded-lg p-0.5 transition-all"
                onClick={() => removeSkill(index)}
                title="Remove Skill"
              >
                <X className="size-3.5" />
              </button>
            </span>
          ))}
        </div>
      ) : (
        <div className="text-center py-10 bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-200">
          <Sparkles className="w-12 h-12 mx-auto mb-3 text-slate-300" />
          <p className="text-slate-600 font-medium">No skills added yet</p>
          <p className="text-sm text-slate-400">
            Type a skill above and press Enter
          </p>
        </div>
      )}

      <div className="bg-amber-50/50 border border-amber-100 p-4 rounded-2xl">
        <p className="text-sm text-amber-800 leading-relaxed">
          <strong className="text-amber-900">Pro Tip:</strong> Add 8-12 relevant
          skills. Mix technical skills (programming, tools) with soft skills
          (leadership, communication) for a balanced profile.
        </p>
      </div>
    </div>
  );
};

export default SkillsForm;
