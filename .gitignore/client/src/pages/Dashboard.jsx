import {
  FilePenLineIcon,
  LoaderCircleIcon,
  PencilIcon,
  PlusIcon,
  TrashIcon,
  UploadCloud,
  UploadCloudIcon,
  XIcon,
  LayoutDashboard,
  FileText,
  Clock,
  Settings,
  LogOut,
  MoreVertical,
  ExternalLink,
} from "lucide-react";
import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../configs/api";
import { toast } from "react-hot-toast";
import pdfToText from "react-pdftotext";
import gsap from "gsap";

import ConfirmModal from "../components/ConfirmModal";

const Dashboard = () => {
  const { user, token } = useSelector((state) => state.auth);
  const colors = ["#6366f1", "#8b5cf6", "#ec4899", "#06b6d4", "#10b981"];

  const [allResumes, setAllResumes] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(true);
  const [showCreateResume, setShowCreateResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [title, setTitle] = useState("");
  const [resume, setResume] = useState(null);
  const [editResumeId, setEditResumeId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  // Confirmation Modal State
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [resumeToDelete, setResumeToDelete] = useState(null);

  const navigate = useNavigate();
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  const loadAllResumes = async () => {
    try {
      setIsDataLoading(true);
      const { data } = await api.get("/api/users/resumes", {
        headers: { Authorization: `${token}` },
      });
      setAllResumes(data.resumes);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsDataLoading(false);
    }
  };

  useEffect(() => {
    loadAllResumes();
  }, []);

  useEffect(() => {
    if (allResumes.length > 0) {
      gsap.fromTo(
        ".resume-card",
        { opacity: 0, y: 20, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
        },
      );
    }
  }, [allResumes]);

  const createresume = async (event) => {
    event.preventDefault();
    try {
      const { data } = await api.post(
        "/api/resumes/create",
        { title },
        { headers: { Authorization: `${token}` } },
      );
      setAllResumes([...allResumes, data.resume]);
      setTitle("");
      setShowCreateResume(false);
      navigate(`/app/builder/${data.resume._id}`);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  const uploadResume = async (event) => {
    event.preventDefault();
    const toastId = toast.loading("Analyzing Resume with AI...");
    setIsLoading(true);
    if (!resume) {
      toast.error("Please select a PDF file first", { id: toastId });
      setIsLoading(false);
      return;
    }
    try {
      console.log("Starting PDF to Text conversion for file:", resume.name);

      // Add a 15-second timeout for PDF parsing
      const pdfPromise = pdfToText(resume);
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(
          () =>
            reject(
              new Error(
                "PDF parsing timed out. The file might be too large or complex.",
              ),
            ),
          15000,
        ),
      );

      const resumeText = await Promise.race([pdfPromise, timeoutPromise]);
      console.log("PDF Text Extracted (length):", resumeText?.length);

      if (!resumeText || resumeText.length < 50) {
        throw new Error(
          "Could not extract enough text from the PDF. Is it a scanned image?",
        );
      }

      const { data } = await api.post(
        "/api/ai/upload-resume",
        { title, resumeText },
        { headers: { Authorization: token } },
      );

      toast.success("Resume Imported Successfully!", { id: toastId });
      setTitle("");
      setResume(null);
      setShowUploadResume(false);
      navigate(`/app/builder/${data.resumeId}`);
    } catch (error) {
      console.error("Upload Error:", error);
      const errorMessage = error.response?.data?.message || error.message || "Failed to process PDF";
      toast.error(errorMessage, { id: toastId });
    }
    setIsLoading(false);
  };

  const handleDeleteClick = (resumeId) => {
    setResumeToDelete(resumeId);
    setIsConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!resumeToDelete) return;
    try {
      await api.delete(`/api/resumes/delete/${resumeToDelete}`, {
        headers: { Authorization: token },
      });
      setAllResumes(allResumes.filter((r) => r._id !== resumeToDelete));
      toast.success("Resume deleted successfully");
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsConfirmOpen(false);
      setResumeToDelete(null);
    }
  };

  const renameResume = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("resumeId", editResumeId);
      formData.append("resumeData", JSON.stringify({ title }));

      const { data } = await api.put("/api/resumes/update", formData, {
        headers: { Authorization: token },
      });
      setAllResumes(
        allResumes.map((r) => (r._id === editResumeId ? data.resume : r)),
      );
      setEditResumeId("");
      setTitle("");
      toast.success("Resume renamed successfully");
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900" ref={containerRef}>
      {/* Top Header Section */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2.5 bg-green-600 rounded-xl shadow-lg shadow-green-200">
              <LayoutDashboard className="size-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 tracking-tight">
                My Dashboard
              </h1>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                Management Console
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Welcome Section */}
        <section className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight mb-4">
                Welcome back,{" "}
                <span className="bg-gradient-to-r from-green-700 to-green-600 bg-clip-text text-transparent">
                  {user?.name?.split(" ")[0]}!
                </span>
              </h2>
              <p className="text-slate-600 text-base max-w-md leading-relaxed">
                You have{" "}
                <span className="font-semibold text-slate-900">
                  {allResumes.length} professional resumes
                </span>{" "}
                in your workspace. What would you like to build today?
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowUploadResume(true)}
                className="flex items-center gap-2 border border-slate-400 hover:bg-green-50 transition-colors rounded-full px-7 h-12 text-slate-700 font-medium"
              >
                <UploadCloudIcon className="size-5 text-green-600" />
                Upload PDF
              </button>
              <button
                onClick={() => setShowCreateResume(true)}
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white rounded-full px-9 h-12 ring-offset-2 ring-1 ring-green-400 transition-colors font-medium"
              >
                <PlusIcon className="size-5" />
                Create New
              </button>
            </div>
          </div>
        </section>

        {/* Resumes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Quick Create Card */}
          <div
            onClick={() => setShowCreateResume(true)}
            className="resume-card group h-72 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-green-400 hover:bg-green-50/30 transition-all duration-300"
          >
            <div className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300">
              <PlusIcon className="size-8 text-green-600" />
            </div>
            <div className="text-center">
              <p className="font-bold text-slate-800">New Resume</p>
              <p className="text-xs text-slate-500">Start from scratch</p>
            </div>
          </div>

          {isDataLoading
            ? // Professional Loading Skeletons
              [...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="h-72 border border-slate-200 rounded-3xl bg-white p-6 animate-pulse"
                >
                  <div className="w-12 h-12 bg-slate-100 rounded-2xl mb-4"></div>
                  <div className="w-3/4 h-6 bg-slate-100 rounded-lg mb-2"></div>
                  <div className="w-1/2 h-4 bg-slate-100 rounded-lg mb-8"></div>
                  <div className="w-full h-10 bg-slate-100 rounded-xl mt-auto"></div>
                </div>
              ))
            : allResumes.map((resume, index) => {
                const baseColor = colors[index % colors.length];
                return (
                  <div
                    key={resume._id}
                    className="resume-card group relative bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-1.5 transition-all duration-300 h-72 flex flex-col"
                  >
                    {/* Card Top / Header */}
                    <div
                      className="h-3 bg-slate-50"
                      style={{ backgroundColor: `${baseColor}10` }}
                    >
                      <div
                        className="h-full"
                        style={{ width: "100%", backgroundColor: baseColor }}
                      ></div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-start justify-between mb-4">
                        <div
                          className="p-3 rounded-2xl shadow-sm"
                          style={{
                            backgroundColor: `${baseColor}10`,
                            color: baseColor,
                          }}
                        >
                          <FileText className="size-6" />
                        </div>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => {
                              setEditResumeId(resume._id);
                              setTitle(resume.title);
                            }}
                            className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-green-600 transition-all"
                          >
                            <PencilIcon className="size-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(resume._id)}
                            className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-red-600 transition-all"
                          >
                            <TrashIcon className="size-4" />
                          </button>
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-slate-800 line-clamp-1 mb-2 group-hover:text-green-600 transition-colors">
                        {resume.title}
                      </h3>

                      <div className="mt-auto space-y-3">
                        <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                          <Clock className="size-3.5" />
                          Updated{" "}
                          {new Date(resume.updatedAt).toLocaleDateString(
                            undefined,
                            { month: "short", day: "numeric", year: "numeric" },
                          )}
                        </div>

                        <button
                          onClick={() => navigate(`/app/builder/${resume._id}`)}
                          className="w-full py-2.5 bg-slate-900 text-white text-sm font-bold rounded-full hover:bg-green-600 transition-all flex items-center justify-center gap-2"
                        >
                          Edit Design
                          <ExternalLink className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
        </div>
      </div>

      {/* Modals - Redesigned */}
      {(showCreateResume || showUploadResume || editResumeId) && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => {
              setShowCreateResume(false);
              setShowUploadResume(false);
              setEditResumeId("");
            }}
          />

          <div className="relative bg-white w-full max-w-md rounded-[2rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                    {showCreateResume
                      ? "New Resume"
                      : showUploadResume
                        ? "Import PDF"
                        : "Rename Resume"}
                  </h2>
                  <p className="text-sm text-slate-500">
                    {showCreateResume
                      ? "Give your professional career a start."
                      : showUploadResume
                        ? "Our AI will parse your existing PDF."
                        : "Update your document identification."}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowCreateResume(false);
                    setShowUploadResume(false);
                    setEditResumeId("");
                  }}
                  className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-slate-900 transition-all"
                >
                  <XIcon className="size-5" />
                </button>
              </div>

              <form
                onSubmit={
                  showCreateResume
                    ? createresume
                    : showUploadResume
                      ? uploadResume
                      : editResumeId
                        ? renameResume
                        : null
                }
              >
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 ml-1">
                      Document Title
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Senior Software Engineer - 2024"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-4 focus:ring-green-500/10 focus:border-green-600 transition-all"
                      required
                      onChange={(e) => setTitle(e.target.value)}
                      value={title}
                      autoFocus
                    />
                  </div>

                  {showUploadResume && (
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 ml-1">
                        PDF File
                      </label>
                      <label className="relative group cursor-pointer block">
                        <input
                          type="file"
                          accept=".pdf"
                          className="hidden"
                          onChange={(e) => setResume(e.target.files[0])}
                        />
                        <div
                          className={`w-full py-10 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-3 transition-all ${resume ? "border-green-500 bg-green-50/50" : "border-slate-200 bg-slate-50 group-hover:border-green-400"}`}
                        >
                          <UploadCloudIcon
                            className={`size-10 ${resume ? "text-green-600" : "text-slate-300"}`}
                          />
                          <p
                            className={`text-sm font-bold ${resume ? "text-green-700" : "text-slate-500"}`}
                          >
                            {resume ? resume.name : "Drop your PDF here"}
                          </p>
                          {!resume && (
                            <p className="text-[10px] text-slate-400 uppercase tracking-tighter">
                              Maximum size 5MB
                            </p>
                          )}
                        </div>
                      </label>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-4 bg-slate-900 text-white font-bold rounded-full hover:bg-green-600 transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-2 disabled:opacity-50"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <LoaderCircleIcon className="animate-spin size-5" />
                    ) : null}
                    {showCreateResume
                      ? "Start Designing"
                      : showUploadResume
                        ? "Process with AI"
                        : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      <ConfirmModal 
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Resume?"
        message="Are you sure you want to delete this resume? This action cannot be undone."
        confirmText="Yes, Delete it"
        cancelText="Keep Resume"
        type="danger"
      />
    </div>
  );
};

export default Dashboard;
