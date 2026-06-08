import React from "react";
import { Mail, Phone, MapPin, Globe, Link } from "lucide-react";

const CreativeTemplate = ({ data, accentColor }) => {
  return (
    <div className="bg-white min-h-[1100px] flex font-sans">
      {/* Dark Sidebar */}
      <div className="w-[30%] bg-gray-900 text-white p-8 space-y-10">
        <div className="space-y-6">
          {data.personal_info?.image && (
            <div 
              className="profile-image-container rounded-full shadow-md border-2 border-white overflow-hidden"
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
          
          <div className="space-y-4 pt-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 border-b border-white/10 pb-2">
              Contact
            </h2>
            <div className="space-y-3 text-sm">
              {data.personal_info?.email && (
                <a
                  href={`mailto:${data.personal_info.email}`}
                  className="flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity"
                >
                  <Mail className="size-4" style={{ color: accentColor }} />
                  <span className="break-all">{data.personal_info.email}</span>
                </a>
              )}
              {data.personal_info?.phone && (
                <div className="flex items-center gap-3 opacity-80">
                  <Phone className="size-4" style={{ color: accentColor }} />
                  <span>{data.personal_info.phone}</span>
                </div>
              )}
              {data.personal_info?.location && (
                <div className="flex items-center gap-3 opacity-80">
                  <MapPin className="size-4" style={{ color: accentColor }} />
                  <span>{data.personal_info.location}</span>
                </div>
              )}
              {data.personal_info?.linkedin && (
                <a
                  href={data.personal_info.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity"
                >
                  <Link className="size-4" style={{ color: accentColor }} />
                  <span className="break-all">{data.personal_info.linkedin}</span>
                </a>
              )}
              {data.personal_info?.website && (
                <a
                  href={data.personal_info.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity"
                >
                  <Globe className="size-4" style={{ color: accentColor }} />
                  <span className="break-all">{data.personal_info.website}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 border-b border-white/10 pb-2">
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {data.skills?.map((skill, index) => (
              <span 
                key={index} 
                className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] font-medium tracking-wide uppercase"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 border-b border-white/10 pb-2">
            Education
          </h2>
          <div className="space-y-6">
            {data.education?.map((edu, index) => (
              <div key={index} className="space-y-1">
                <p className="text-xs font-bold" style={{ color: accentColor }}>{edu.graduation_date}</p>
                <p className="text-sm font-bold leading-tight">{edu.degree}</p>
                <p className="text-xs text-gray-400">{edu.field}</p>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider">{edu.institution}</p>
                {edu.gpa && <p className="text-[10px] font-bold" style={{ color: accentColor }}>{edu.gpa.includes('%') ? 'Percentage' : 'GPA'}: {edu.gpa}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-12 bg-white">
        <header className="mb-12">
          <h1 className="text-5xl font-black text-gray-900 tracking-tighter leading-none mb-4">
            {data.personal_info?.full_name?.split(" ")[0]} <br />
            <span style={{ color: accentColor }}>{data.personal_info?.full_name?.split(" ").slice(1).join(" ")}</span>
          </h1>
          <div className="h-1 w-20 mb-4" style={{ backgroundColor: accentColor }}></div>
          <p className="text-xl font-bold text-gray-600 uppercase tracking-[0.3em]">
            {data.personal_info?.profession}
          </p>
        </header>

        <section className="mb-12">
          <p className="text-lg text-gray-700 leading-relaxed font-medium">
            {data.professional_summary}
          </p>
        </section>

        <section className="mb-12">
          <h3 className="text-sm font-black uppercase tracking-[0.4em] text-gray-900 mb-8 flex items-center gap-4">
            Experience
            <span className="h-px flex-1 bg-gray-100"></span>
          </h3>
          <div className="space-y-10">
            {data.experience?.map((exp, index) => (
              <div key={index} className="group">
                <div className="flex justify-between items-baseline mb-2">
                  <h4 className="text-lg font-black text-gray-900 transition-colors">
                    {exp.position}
                  </h4>
                  <span className="text-xs font-bold text-gray-600">
                    {exp.start_date} — {exp.is_current ? "PRESENT" : exp.end_date}
                  </span>
                </div>
                <p className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">
                  {exp.company}
                </p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {data.project?.length > 0 && (
          <section>
            <h3 className="text-sm font-black uppercase tracking-[0.4em] text-gray-900 mb-8 flex items-center gap-4">
              Projects
              <span className="h-px flex-1 bg-gray-100"></span>
            </h3>
            <div className="grid grid-cols-1 gap-6">
              {data.project.map((proj, index) => (
                <div key={index} className="p-5 border-l-4 border-gray-100 bg-gray-50 transition-all">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-black text-gray-900 uppercase tracking-tight">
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
                    </h4>
                    <span className="text-[10px] font-bold px-2 py-1 bg-white rounded border border-gray-200 text-gray-600">{proj.type}</span>
                  </div>
                  <p className="text-xs text-gray-700 leading-relaxed">{proj.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default CreativeTemplate;
