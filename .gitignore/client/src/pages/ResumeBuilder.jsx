import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { dummyResumeData } from "../assets/assets";
import TemplateSelector from "../components/TemplateSelector";
import PersonalInfoForm from "../components/PersonalInfoForm";
import ResumePreview from "../components/ResumePreview";
import ColorPicker from "../components/ColorPicker";

import {
  ArrowLeftIcon,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Download,
  DownloadIcon,
  EyeIcon,
  EyeOffIcon,
  FileText,
  FolderIcon,
  GraduationCap,
  LoaderCircleIcon,
  Share2Icon,
  Sparkles,
  User,
} from "lucide-react";
import ProfessionalSummaryForm from "../components/ProfessionalSummaryForm";
import ExperienceForm from "../components/ExperienceForm";
import EducationForm from "../components/EducationForm";
import ProjectForm from "../components/ProjectForm";
import SkillsForm from "../components/SkillsForm";
import { useSelector } from "react-redux";
import api from "../configs/api";
import { toast } from "react-hot-toast";

const ResumeBuilder = () => {
  const { resumeId } = useParams();
  const { token, user } = useSelector((state) => state.auth);

  const [resumeData, setResumeData] = useState({
    _id: "",
    title: "",
    personal_info: {},
    professional_summary: "",
    experience: [],
    education: [],
    project: [],
    skills: [],
    template: "classic",
    accent_color: "#3b82f6",
    public: false,
  });

  const [isSaving, setIsSaving] = useState(false);

  const loadExistingResume = async () => {
    try {
      const { data } = await api.get("/api/resumes/get/" + resumeId, {
        headers: { Authorization: token },
      });

      if (data.resume) {
        setResumeData(data.resume);
        document.title = data.resume.title;

        // Check if background was already removed
        if (data.resume.personal_info?.image?.includes("bg-removed")) {
          setRemoveBackground(true);
        }
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const [activeSectionIndex, setActiveSectionIndex] = useState(0);

  const [removeBackground, setRemoveBackground] = useState(false);

  const sections = [
    { id: "personal", name: "Personal Info", icon: User },
    { id: "summary", name: "summary", icon: FileText },
    { id: "experience", name: "Experience", icon: Briefcase },
    { id: "education", name: "Education", icon: GraduationCap },
    { id: "projects", name: "Projects", icon: FolderIcon },
    { id: "skills", name: "Skills", icon: Sparkles },
  ];

  const activeSection = sections[activeSectionIndex];

  useEffect(() => {
    loadExistingResume();
  }, []);

  useEffect(() => {
    if (user && !resumeData.personal_info?.email) {
      setResumeData((prev) => ({
        ...prev,
        personal_info: {
          ...prev.personal_info,
          email: user.email,
          full_name: prev.personal_info?.full_name || user.name,
          image: prev.personal_info?.image || user.image,
        },
      }));
    }
  }, [user, resumeData.personal_info?.email]);

  const changeResumeVisibility = async () => {
    try {
      const formData = new FormData();
      formData.append("resumeId", resumeId);
      formData.append(
        "resumeData",
        JSON.stringify({ public: !resumeData.public }),
      );

      const { data } = await api.put("/api/resumes/update", formData, {
        headers: { Authorization: token },
      });

      setResumeData({ ...resumeData, public: !resumeData.public });
      toast.success(data.message);
    } catch (error) {
      console.error("Error saving resume:", error);
    }
  };

  const handleShare = () => {
    const frontendUrl = window.location.href.split("/app/")[0];
    const resumeUrl = frontendUrl + "/view/" + resumeId;

    if (navigator.share) {
      navigator.share({ url: resumeUrl, text: "My Resume" });
    } else {
      alert("Share not supported on this browser");
    }
  };

  const downloadResume = () => {
    // We rely on the @media print CSS in ResumePreview.jsx
    // which has print-color-adjust: exact !important to ensure colors match.
    window.print();
  };

  const saveResume = async () => {
    let toastId;
    try {
      console.log(
        "Starting save process. Remove Background:",
        removeBackground,
      );
      toastId = toast.loading(
        removeBackground
          ? "Processing AI Image & Saving..."
          : "Saving Resume...",
      );
      setIsSaving(true);

      const updatedResumeData = JSON.parse(JSON.stringify(resumeData));
      // Only remove the image if it's a File object (to be sent via FormData separately)
      // Keep it if it's a URL string so the backend can process it for background removal
      if (updatedResumeData.personal_info && typeof resumeData.personal_info.image === "object") {
        delete updatedResumeData.personal_info.image;
      }

      const formData = new FormData();
      formData.append("resumeId", resumeId);
      formData.append("resumeData", JSON.stringify(updatedResumeData));
      formData.append("removeBackground", removeBackground ? "true" : "false");

      if (
        resumeData.personal_info &&
        typeof resumeData.personal_info.image === "object"
      ) {
        formData.append("image", resumeData.personal_info.image);
      }

      const { data } = await api.put("/api/resumes/update", formData, {
        headers: { Authorization: token },
        timeout: 75000, // 75 seconds timeout
      });

      if (data.resume) {
        const newResume = data.resume;
        // Preserve local file preview if needed
        if (!newResume.personal_info.image && resumeData.personal_info.image) {
          newResume.personal_info.image = resumeData.personal_info.image;
        }
        setResumeData(newResume);
        toast.success("Resume saved successfully!", { id: toastId });
      }
    } catch (error) {
      console.error("Error saving resume:", error);
      const errorMessage =
        error.code === "ECONNABORTED"
          ? "Request timed out. The image might be too large or the AI service is busy."
          : error.response?.data?.message || error.message;
      toast.error(errorMessage, { id: toastId });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
        <Link
          to={"/app"}
          className="inline-flex gap-2.5 items-center text-slate-500 hover:text-green-600 transition-all font-bold group"
        >
          <div className="p-2 bg-white rounded-xl border border-slate-200 shadow-sm group-hover:border-green-200 group-hover:bg-green-50 transition-all">
            <ArrowLeftIcon className="size-4" />
          </div>
          <span className="max-sm:hidden">Dashboard</span>
        </Link>

        <div className="flex items-center gap-4">
          <button
            onClick={saveResume}
            disabled={isSaving}
            className="flex items-center gap-2.5 px-6 py-3 bg-green-600 text-white font-bold rounded-2xl hover:bg-green-700 transition-all shadow-xl shadow-green-200 disabled:opacity-50 disabled:cursor-not-allowed group active:scale-95"
          >
            {isSaving ? (
              <LoaderCircleIcon className="animate-spin size-5" />
            ) : (
              <Sparkles className="size-5 group-hover:rotate-12 transition-transform" />
            )}
            <span>{isSaving ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Form: left sidebar */}

          <div className="relative lg:col-span-5">
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 p-8 pt-2 sticky top-8">
              {/* Progress bar using activeSectionIndex */}

              <hr className="absolute top-0 right-0 left-0 border-2 border-gray-200" />
              <hr
                className="absolute top-0 left-0 h-1 bg-gradient-to-r from-green-500 to-green-600 border-none transition-all duration-2000"
                style={{
                  width: `${(activeSectionIndex * 100) / (sections.length - 1)}%`,
                }}
              />

              {/* Section navigation */}
              <div className="flex justify-between items-center mb-6 border-b border-gray-100 py-2">
                <div className="flex items-center gap-2.5">
                  <TemplateSelector
                    selectedTemplate={resumeData.template}
                    onChange={(template) =>
                      setResumeData((prev) => ({
                        ...prev,
                        template,
                      }))
                    }
                  />
                  <ColorPicker
                    selectedColor={resumeData.accent_color}
                    onChange={(color) =>
                      setResumeData((prev) => ({
                        ...prev,
                        accent_color: color,
                      }))
                    }
                  />
                </div>
                <div className="flex items-center gap-1">
                  {activeSectionIndex !== 0 && (
                    <button
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-gray-500 hover:text-green-600 hover:bg-green-50 transition-all active:scale-95"
                      onClick={() =>
                        setActiveSectionIndex((prevIndex) =>
                          Math.max(prevIndex - 1, 0),
                        )
                      }
                    >
                      <ChevronLeft className="size-4" />
                      <span className="max-sm:hidden">Previous</span>
                    </button>
                  )}

                  <button
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all active:scale-95 ${activeSectionIndex === sections.length - 1 ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-green-50 text-green-700 hover:bg-green-100"}`}
                    disabled={activeSectionIndex === sections.length - 1}
                    onClick={() =>
                      setActiveSectionIndex((prevIndex) =>
                        Math.min(prevIndex + 1, sections.length - 1),
                      )
                    }
                  >
                    <span>
                      {activeSectionIndex === sections.length - 1
                        ? "Finish"
                        : "Next"}
                    </span>
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>

              {/* Form Content */}
              <div className="space-y-6">
                {activeSection.id === "personal" && (
                  <PersonalInfoForm
                    data={resumeData.personal_info}
                    accentColor={resumeData.accent_color}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        personal_info: data,
                      }))
                    }
                    removeBackground={removeBackground}
                    setRemoveBackground={setRemoveBackground}
                  />
                )}

                {activeSection.id === "summary" && (
                  <ProfessionalSummaryForm
                    data={resumeData.professional_summary}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        professional_summary: data,
                      }))
                    }
                    setResumeData={setResumeData}
                  />
                )}

                {activeSection.id === "experience" && (
                  <ExperienceForm
                    data={resumeData.experience}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        experience: data,
                      }))
                    }
                  />
                )}

                {activeSection.id === "education" && (
                  <EducationForm
                    data={resumeData.education}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        education: data,
                      }))
                    }
                  />
                )}

                {activeSection.id === "projects" && (
                  <ProjectForm
                    data={resumeData.project}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        project: data,
                      }))
                    }
                  />
                )}

                {activeSection.id === "skills" && (
                  <SkillsForm
                    data={resumeData.skills}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        skills: data,
                      }))
                    }
                  />
                )}
              </div>

              {/* Button removed from here and moved to top header */}
            </div>
          </div>

          {/* Preview: Right sidebar panel */}
          <div className="lg:col-span-7 max-lg:mt-6 flex flex-col gap-6">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                Live Preview
              </h2>
              <div className="flex items-center gap-3">
                {resumeData.public && (
                  <button
                    onClick={handleShare}
                    className="flex items-center p-2.5 px-5 gap-2 text-sm font-bold bg-white text-green-600 border border-green-100 rounded-2xl hover:bg-green-50 transition-all shadow-sm active:scale-95"
                  >
                    <Share2Icon className="size-4" />{" "}
                    <span className="max-sm:hidden">Share</span>
                  </button>
                )}

                <button
                  onClick={changeResumeVisibility}
                  className={`flex items-center p-2.5 px-5 gap-2 text-sm font-bold rounded-2xl transition-all shadow-sm active:scale-95 border ${resumeData.public ? "bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100" : "bg-slate-50 text-slate-600 border-slate-100 hover:bg-slate-100"}`}
                >
                  {resumeData.public ? (
                    <EyeIcon className="size-4" />
                  ) : (
                    <EyeOffIcon className="size-4" />
                  )}
                  <span className="max-sm:hidden">
                    {resumeData.public ? "Public" : "Private"}
                  </span>
                </button>

                <button
                  onClick={downloadResume}
                  className="flex items-center gap-2 px-6 py-2.5 text-sm bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl hover:bg-slate-50 transition-all hover:shadow-md active:scale-95"
                >
                  <DownloadIcon className="size-4 text-green-600" />{" "}
                  <span className="max-sm:hidden">Download</span>
                </button>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl shadow-slate-200/50">
              <ResumePreview
                data={resumeData}
                template={resumeData.template}
                accentColor={resumeData.accent_color}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
