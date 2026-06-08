import React from "react";
import ClassicTemplate from "./templates/ClassicTemplate";
import ModernTemplate from "./templates/ModernTemplate";
import MinimalTemplate from "./templates/MinimalTemplate";
import MinimalImageTemplate from "./templates/MinimalImageTemplate";

import ProfessionalBoxTemplate from "./templates/ProfessionalBoxTemplate";
import CreativeTemplate from "./templates/CreativeTemplate";

const ResumePreview = ({ data, template, accentColor, classes = "" }) => {
  const [imagePreview, setImagePreview] = React.useState(null);

  React.useEffect(() => {
    if (
      data.personal_info?.image &&
      typeof data.personal_info.image === "object"
    ) {
      const url = URL.createObjectURL(data.personal_info.image);
      setImagePreview(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setImagePreview(null);
    }
  }, [data.personal_info?.image]);

  const previewData = {
    ...data,
    personal_info: {
      ...data.personal_info,
      image:
        typeof data.personal_info?.image === "string"
          ? data.personal_info.image
          : imagePreview,
    },
  };

  const renderTemplate = () => {
    switch (template) {
      case "modern":
        return <ModernTemplate data={previewData} accentColor={accentColor} />;

      case "minimal":
        return <MinimalTemplate data={previewData} accentColor={accentColor} />;

      case "minimal-image":
        return (
          <MinimalImageTemplate data={previewData} accentColor={accentColor} />
        );

      case "professional-box":
        return (
          <ProfessionalBoxTemplate data={previewData} accentColor={accentColor} />
        );

      case "creative":
        return <CreativeTemplate data={previewData} accentColor={accentColor} />;

      default:
        return <ClassicTemplate data={previewData} accentColor={accentColor} />;
    }
  };

  return (
    <div className="w-full bg-gray-100">
      <div
        id="resume-preview"
        className={
          "border border-gray-200 print:shadow-none print:border-none " + classes
        }
      >
        {renderTemplate()}
      </div>
      <style>
        {`
          @page {
            size: letter;
            margin: 0;
          }

          @media print {
            html,
            body {
              width: 8.5in;
              height: 11in;
              overflow: hidden;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
            body * {
              visibility: hidden;
            }
            #resume-preview,
            #resume-preview * {
              visibility: visible;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
            #resume-preview {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              height: auto;
              margin: 0;
              padding: 0;
              box-shadow: none !important;
              border: none !important;
            }
            #resume-preview a {
              text-decoration: none !important;
              color: inherit !important;
            }
            #resume-preview a[href]:after {
              content: none !important;
            }
          }

          /* Global fix for profile images in templates */
          #resume-preview .profile-image-container {
            position: relative !important;
            aspect-ratio: 1 / 1 !important;
            flex-shrink: 0 !important;
          }
          #resume-preview .profile-image-container img {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            right: 0 !important;
            bottom: 0 !important;
            width: 100% !important;
            height: 100% !important;
            min-width: 100% !important;
            min-height: 100% !important;
            max-width: none !important;
            max-height: none !important;
            object-fit: cover !important;
            object-position: center !important;
            display: block !important;
          }
        `}
      </style>
    </div>
  );
};

export default ResumePreview;
