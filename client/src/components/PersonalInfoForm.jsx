import {
  Mail,
  MapPin,
  Phone,
  User,
  Globe,
  BriefcaseBusiness,
  Link,
  X as XIcon,
} from "lucide-react";
import React, { useState } from "react";
import ImageCropper from "./ImageCropper";
import { Crop } from "lucide-react";

const PersonalInfoForm = ({
  data,
  onChange,
  removeBackground,
  setRemoveBackground,
  accentColor,
}) => {
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  const fields = [
    {
      key: "full_name",
      label: "Full Name",
      icon: User,
      type: "text",
      required: true,
    },
    {
      key: "email",
      label: "Email Address",
      icon: Mail,
      type: "email",
      required: true,
    },
    {
      key: "phone",
      label: "Phone Number",
      icon: Phone,
      type: "tel",
    },
    {
      key: "location",
      label: "Location",
      icon: MapPin,
      type: "text",
    },
    {
      key: "profession",
      label: "Profession",
      icon: BriefcaseBusiness,
      type: "text",
    },
    {
      key: "linkedin",
      label: "LinkedIn Profile",
      icon: Link,
      type: "url",
    },
    {
      key: "website",
      label: "Personal Website",
      icon: Globe,
      type: "url",
    },
  ];

  const [previewUrl, setPreviewUrl] = useState(null);
  const [imageToCrop, setImageToCrop] = useState(null);
  const [showCropper, setShowCropper] = useState(false);

  React.useEffect(() => {
    if (data.image) {
      if (typeof data.image === "object" && data.image instanceof File) {
        const url = URL.createObjectURL(data.image);
        setPreviewUrl(url);
        return () => URL.revokeObjectURL(url);
      } else if (typeof data.image === "string") {
        setPreviewUrl(data.image);
      }
    } else {
      setPreviewUrl(null);
    }
  }, [data.image]);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const reader = new FileReader();
      reader.addEventListener("load", () => {
        setImageToCrop(reader.result);
        setShowCropper(true);
      });
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const onCropComplete = (croppedFile) => {
    handleChange("image", croppedFile);
    setShowCropper(false);
    setImageToCrop(null);
  };

  const handleAdjustClick = () => {
    if (previewUrl) {
      setImageToCrop(previewUrl);
      setShowCropper(true);
    }
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900">
        Personal Information
      </h3>
      <p className="text-sm text-gray-600">
        Get started with personal information
      </p>
      <div className="flex items-start gap-4 mt-5">
        <div className="relative group">
          <label className="cursor-pointer block">
            {data.image ? (
              <div className="relative">
                <div
                  className="rounded-full ring-2 ring-slate-200 group-hover:ring-green-400 transition-all overflow-hidden bg-slate-50"
                  style={{
                    width: "80px",
                    height: "80px",
                    minWidth: "80px",
                    minHeight: "80px",
                    backgroundColor: accentColor,
                    position: "relative",
                  }}
                >
                  <img
                    src={
                      typeof data.image === "string" ? data.image : previewUrl
                    }
                    crossOrigin="anonymous"
                    alt="user-image"
                    style={{
                      width: "80px",
                      height: "80px",
                      objectFit: "cover",
                      objectPosition: "center",
                      display: "block",
                    }}
                  />
                </div>
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-[10px] text-white font-medium">CHANGE</p>
                </div>
              </div>
            ) : (
              <div className="w-20 h-20 rounded-full bg-slate-100 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-500 hover:bg-slate-200 hover:border-slate-400 transition-all">
                <User className="size-6 mb-1" />
                <span className="text-[10px] font-medium uppercase">Upload</span>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>
          {data.image && (
            <>
              <button
                onClick={() => handleChange("image", "")}
                className="absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full p-1.5 shadow-lg hover:bg-red-600 transition-all hover:scale-110 z-10 border-2 border-white"
                title="Remove Image"
              >
                <XIcon className="size-3" />
              </button>
              <button
                onClick={handleAdjustClick}
                className="absolute top-8 -right-1.5 bg-indigo-600 text-white rounded-full p-1.5 shadow-lg hover:bg-indigo-700 transition-all hover:scale-110 z-10 border-2 border-white"
                title="Adjust / Crop"
              >
                <Crop className="size-3" />
              </button>
            </>
          )}
        </div>

        <div className="flex-1">
          <div className="flex flex-col gap-1.5 h-full justify-center">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700">
                Remove Background
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  onChange={() => setRemoveBackground((prev) => !prev)}
                  checked={removeBackground}
                />
                <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-green-600"></div>
              </label>
            </div>
            <p className="text-[11px] text-gray-500 italic leading-tight">
              Note: Background removal is applied during the save process. For
              optimal alignment and consistent display, ensure that the image
              resolution is exactly 259 × 194 pixels.”
            </p>
          </div>
        </div>
      </div>

      {fields.map((field) => {
        const Icon = field.icon;
        return (
          <div key={field.key} className="space-y-1.5 mt-5">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-600 leading-none">
              <Icon className="size-4 text-green-500/80" />
              <span>{field.label}</span>
              {field.required && <span className="text-red-500 ml-0.5">*</span>}
            </label>
            <input
              type={field.type}
              value={data[field.key] || ""}
              onChange={(e) => handleChange(field.key, e.target.value)}
              className="mt-1 w-full px-3 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all text-sm bg-slate-50/30"
              placeholder={`Enter your ${field.label.toLowerCase()}`}
              required={field.required}
            />
          </div>
        );
      })}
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

export default PersonalInfoForm;
