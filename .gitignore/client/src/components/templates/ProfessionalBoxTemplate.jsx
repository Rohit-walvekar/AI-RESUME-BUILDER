import React from "react";
import { Mail, Phone, MapPin, Globe, Link } from "lucide-react";

const ProfessionalBoxTemplate = ({ data, accentColor }) => {
  return (
    <div className="bg-white min-h-[1100px] font-sans text-gray-800">
      {/* Header with Background Box */}
      <div 
        className="p-10 text-white" 
        style={{ backgroundColor: accentColor }}
      >
        <div className="flex justify-between items-center">
          <div className="flex-1">
            <h1 className="text-4xl font-bold tracking-tight uppercase">
              {data.personal_info?.full_name || "Your Name"}
            </h1>
            <p className="text-xl opacity-90 font-medium mt-1">
              {data.personal_info?.profession || "Profession"}
            </p>
          </div>
          {data.personal_info?.image && (
            <div 
              className="profile-image-container rounded-full shadow-md border-2 border-white overflow-hidden flex-shrink-0"
              style={{ 
                backgroundColor: accentColor,
                width: "128px",
                height: "128px",
                minWidth: "128px",
                minHeight: "128px",
                position: "relative"
              }}
            >
              <img
                src={data.personal_info.image}
                crossOrigin="anonymous"
                alt="Profile"
                style={{
                  position: "absolute",
                  top: "0",
                  left: "0",
                  right: "0",
                  bottom: "0",
                  width: "128px",
                  height: "128px",
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block"
                }}
              />
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-4 mt-6 text-sm opacity-90">
          {data.personal_info?.email && (
            <a href={`mailto:${data.personal_info.email}`} className="flex items-center gap-1.5 hover:underline">
              <Mail className="size-4" /> {data.personal_info.email}
            </a>
          )}
          {data.personal_info?.phone && (
            <div className="flex items-center gap-1.5">
              <Phone className="size-4" /> {data.personal_info.phone}
            </div>
          )}
          {data.personal_info?.location && (
            <div className="flex items-center gap-1.5">
              <MapPin className="size-4" /> {data.personal_info.location}
            </div>
          )}
          {data.personal_info?.linkedin && (
            <a 
              href={data.personal_info.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1.5 hover:underline"
            >
              <Link className="size-4" /> LinkedIn
            </a>
          )}
          {data.personal_info?.website && (
            <a 
              href={data.personal_info.website} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1.5 hover:underline"
            >
              <Globe className="size-4" /> Website
            </a>
          )}
        </div>
      </div>

      <div className="p-10 flex gap-8">
        {/* Main Content */}
        <div className="w-2/3 space-y-8">
          {/* Summary */}
          {data.professional_summary && (
            <section>
              <h2 
                className="text-lg font-bold uppercase border-b-2 mb-3 pb-1"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                Profile
              </h2>
              <p className="text-sm leading-relaxed text-gray-600">
                {data.professional_summary}
              </p>
            </section>
          )}

          {/* Experience */}
          {data.experience?.length > 0 && (
            <section>
              <h2 
                className="text-lg font-bold uppercase border-b-2 mb-4 pb-1"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                Experience
              </h2>
              <div className="space-y-6">
                {data.experience.map((exp, index) => (
                  <div key={index} className="relative pl-4 border-l-2" style={{ borderColor: accentColor + '40' }}>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-gray-900">{exp.position}</h3>
                      <span className="text-xs font-semibold text-gray-500 uppercase">
                        {exp.start_date} - {exp.is_current ? "Present" : exp.end_date}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-gray-700 mb-2">{exp.company}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {data.project?.length > 0 && (
            <section>
              <h2 
                className="text-lg font-bold uppercase border-b-2 mb-4 pb-1"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                Projects
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {data.project.map((proj, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                    <h3 className="font-bold text-sm text-gray-900">
                      {proj.link ? (
                        <a 
                          href={proj.link} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="hover:underline flex items-center gap-2"
                        >
                          {proj.name}
                          <Link className="size-3" style={{ color: accentColor }} />
                        </a>
                      ) : (
                        proj.name
                      )}
                    </h3>
                    <p className="text-xs font-medium text-gray-500 mb-1">{proj.type}</p>
                    <p className="text-xs text-gray-600 line-clamp-3">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar-ish Right Column */}
        <div className="w-1/3 space-y-8">
          {/* Skills */}
          {data.skills?.length > 0 && (
            <section>
              <h2 
                className="text-lg font-bold uppercase border-b-2 mb-4 pb-1"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                Expertise
              </h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, index) => (
                  <span 
                    key={index} 
                    className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium border border-gray-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {data.education?.length > 0 && (
            <section>
              <h2 
                className="text-lg font-bold uppercase border-b-2 mb-4 pb-1"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                Education
              </h2>
              <div className="space-y-4">
                {data.education.map((edu, index) => (
                  <div key={index}>
                    <h3 className="font-bold text-sm text-gray-900">{edu.degree}</h3>
                    <p className="text-xs text-gray-700">{edu.field}</p>
                    <p className="text-xs text-gray-500 italic mt-1">{edu.institution}</p>
                    <p className="text-xs font-semibold text-gray-400 mt-1">{edu.graduation_date}</p>
                    {edu.gpa && <p className="text-[10px] font-bold mt-1" style={{ color: accentColor }}>{edu.gpa.includes('%') ? 'Percentage' : 'GPA'}: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfessionalBoxTemplate;
