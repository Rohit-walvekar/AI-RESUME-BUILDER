import React, { useState } from "react";
import { X, User, Lock, Mail, Save, Loader2, Trash2, Crop } from "lucide-react";
import ImageCropper from "./ImageCropper";
import api from "../configs/api";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../app/features/authSlice";

const ProfileModal = ({ isOpen, onClose, mode = "info" }) => {
  const { user, token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(user?.image || "");
  const [removeImage, setRemoveImage] = useState(false);
  const [showCropper, setShowCropper] = useState(false);
  const [imageToCrop, setImageToCrop] = useState(null);
  
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    oldPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  if (!isOpen) return null;

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const reader = new FileReader();
      reader.addEventListener("load", () => {
        setImageToCrop(reader.result);
        setShowCropper(true);
      });
      reader.readAsDataURL(e.target.files[0]);
      setRemoveImage(false);
    }
  };

  const onCropComplete = (croppedFile) => {
    setSelectedImage(croppedFile);
    setPreviewUrl(URL.createObjectURL(croppedFile));
    setShowCropper(false);
    setImageToCrop(null);
  };

  const handleAdjustClick = () => {
    if (previewUrl) {
      setImageToCrop(previewUrl);
      setShowCropper(true);
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setPreviewUrl("");
    setRemoveImage(true);
  };

  const handleUpdateInfo = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const dataToSend = new FormData();
      dataToSend.append("name", formData.name);
      dataToSend.append("email", formData.email);
      if (selectedImage) {
        dataToSend.append("image", selectedImage);
      }
      if (removeImage) {
        dataToSend.append("removeImage", "true");
      }

      const { data } = await api.put("/api/users/update", dataToSend, {
        headers: { 
          Authorization: token,
          "Content-Type": "multipart/form-data"
        }
      });
      
      dispatch(login({ token, user: data.user }));
      toast.success("Profile updated successfully!");
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) {
      return toast.error("Passwords do not match");
    }
    
    setIsLoading(true);
    try {
      await api.put("/api/users/change-password", {
        oldPassword: formData.oldPassword,
        newPassword: formData.newPassword
      }, {
        headers: { Authorization: token }
      });
      
      toast.success("Password changed successfully!");
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || "Change password failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 font-['Poppins']">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {mode === "info" ? "Edit Profile" : "Change Password"}
            </h2>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-widest mt-1">
              {mode === "info" ? "Update your personal details" : "Secure your account"}
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-xl transition-all active:scale-90 shadow-sm border border-transparent hover:border-slate-200">
            <X className="size-5 text-slate-400" />
          </button>
        </div>

        <div className="p-8">
          {mode === "info" ? (
            <form onSubmit={handleUpdateInfo} className="space-y-5">
              {/* Profile Image Section */}
              <div className="flex flex-col items-center mb-6">
                <div className="relative group">
                  <div className="size-24 rounded-full bg-slate-100 border-2 border-slate-200 overflow-hidden shadow-inner flex items-center justify-center">
                    {previewUrl ? (
                      <img src={previewUrl} alt="preview" className="size-full object-cover" />
                    ) : (
                      <User className="size-10 text-slate-300" />
                    )}
                  </div>
                  <label className="absolute inset-0 flex items-center justify-center bg-black/40 text-white text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity rounded-full cursor-pointer backdrop-blur-[2px]">
                    Update
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                  </label>
                  {previewUrl && (
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="absolute -top-1 -right-1 size-7 bg-white border border-slate-200 text-red-500 rounded-full flex items-center justify-center shadow-sm hover:bg-red-50 transition-all active:scale-90 z-10"
                      title="Remove Photo"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  )}
                  {previewUrl && (
                    <button
                      type="button"
                      onClick={handleAdjustClick}
                      className="absolute bottom-0 -right-1 size-7 bg-white border border-slate-200 text-green-600 rounded-full flex items-center justify-center shadow-sm hover:bg-green-50 transition-all active:scale-90 z-10"
                      title="Adjust Photo"
                    >
                      <Crop className="size-3.5" />
                    </button>
                  )}
                </div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-3">Profile Picture</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 transition-all font-medium text-slate-700"
                    placeholder="Enter your name"
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 transition-all font-medium text-slate-700"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>
              <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-green-600 text-white font-bold py-4 rounded-2xl hover:bg-green-700 transition-all shadow-lg shadow-green-100 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 mt-4"
              >
                {isLoading ? <Loader2 className="size-5 animate-spin" /> : <Save className="size-5" />}
                Save Changes
              </button>
            </form>
          ) : (
            <form onSubmit={handleChangePassword} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Current Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                  <input 
                    type="password" 
                    value={formData.oldPassword}
                    onChange={(e) => setFormData({...formData, oldPassword: e.target.value})}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 transition-all font-medium text-slate-700"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">New Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                  <input 
                    type="password" 
                    value={formData.newPassword}
                    onChange={(e) => setFormData({...formData, newPassword: e.target.value})}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 transition-all font-medium text-slate-700"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Confirm New Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                  <input 
                    type="password" 
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 transition-all font-medium text-slate-700"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>
              <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-green-600 text-white font-bold py-4 rounded-2xl hover:bg-green-700 transition-all shadow-lg shadow-green-100 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 mt-4"
              >
                {isLoading ? <Loader2 className="size-5 animate-spin" /> : <Lock className="size-5" />}
                Change Password
              </button>
            </form>
          )}
        </div>
      </div>
      
      {showCropper && (
        <ImageCropper
          image={imageToCrop}
          onCropComplete={onCropComplete}
          onCancel={() => setShowCropper(false)}
        />
      )}
    </div>
  );
};

export default ProfileModal;
