import { Mail, Phone, MapPin, Link, Globe } from "lucide-react";

const MinimalImageTemplate = ({ data, accentColor }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
        });
    };

    return (
        <div className="max-w-5xl mx-auto bg-white text-gray-800">
            {/* Header Row */}
            <div className="flex w-full">
                <div className="w-1/3 py-10">
                    {/* Image */}
                    {data.personal_info?.image && (
                        <div className="mb-6 flex justify-center">
                            <div 
                                className="profile-image-container rounded-full border-4 border-white shadow-sm overflow-hidden"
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
                        </div>
                    )}
                </div>

                {/* Name + Title */}
                <div className="w-2/3 flex flex-col justify-center py-10 px-8">
                    <h1 className="text-4xl font-bold text-gray-700 tracking-widest">
                        {data.personal_info?.full_name || "Your Name"}
                    </h1>
                    <p className="uppercase text-gray-600 font-medium text-sm tracking-widest">
                        {data?.personal_info?.profession || "Profession"}
                    </p>
                </div>
            </div>

            {/* Content Row */}
            <div className="flex w-full">
                {/* Left Sidebar */}
                <aside className="w-1/3 border-r border-gray-400 p-6 pt-0">

                    {/* Contact */}
                    <section className="mb-8">
                        <h2 className="text-sm font-semibold tracking-widest text-gray-600 mb-3">
                            CONTACT
                        </h2>
                        <div className="space-y-2 text-sm">
                            {data.personal_info?.phone && (
                                <div className="flex items-center gap-2">
                                    <Phone size={14} style={{ color: accentColor }} />
                                    <span>{data.personal_info.phone}</span>
                                </div>
                            )}
                            {data.personal_info?.email && (
                                <a href={`mailto:${data.personal_info.email}`} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                                    <Mail size={14} style={{ color: accentColor }} />
                                    <span>{data.personal_info.email}</span>
                                </a>
                            )}
                            {data.personal_info?.location && (
                                <div className="flex items-center gap-2">
                                    <MapPin size={14} style={{ color: accentColor }} />
                                    <span>{data.personal_info.location}</span>
                                </div>
                            )}
                            {data.personal_info?.linkedin && (
                                <a 
                                    href={data.personal_info.linkedin} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                                >
                                    <Link size={14} style={{ color: accentColor }} />
                                    <span className="break-all">{data.personal_info.linkedin.includes('linkedin.com/in/') ? data.personal_info.linkedin.split('linkedin.com/in/')[1] : 'LinkedIn'}</span>
                                </a>
                            )}
                            {data.personal_info?.website && (
                                <a 
                                    href={data.personal_info.website} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                                >
                                    <Globe size={14} style={{ color: accentColor }} />
                                    <span className="break-all">{data.personal_info.website.replace('https://', '')}</span>
                                </a>
                            )}
                        </div>
                    </section>

                    {/* Education */}
                    {data.education && data.education.length > 0 && (
                        <section className="mb-8">
                            <h2 className="text-sm font-semibold tracking-widest text-gray-600 mb-3">
                                EDUCATION
                            </h2>
                            <div className="space-y-4 text-sm">
                                {data.education.map((edu, index) => (
                                    <div key={index}>
                                        <p className="font-semibold uppercase">{edu.degree}</p>
                                        <p className="text-gray-600">{edu.institution}</p>
                                        <p className="text-xs text-gray-600">
                                            {formatDate(edu.graduation_date)}
                                        </p>
                                        {edu.gpa && <p className="text-xs font-medium mt-1" style={{ color: accentColor }}>{edu.gpa.includes('%') ? 'Percentage' : 'GPA'}: {edu.gpa}</p>}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Skills */}
                    {data.skills && data.skills.length > 0 && (
                        <section>
                            <h2 className="text-sm font-semibold tracking-widest text-gray-600 mb-3">
                                SKILLS
                            </h2>
                            <ul className="space-y-1 text-sm">
                                {data.skills.map((skill, index) => (
                                    <li key={index}>{skill}</li>
                                ))}
                            </ul>
                        </section>
                    )}
                </aside>

                {/* Right Content */}
                <main className="w-2/3 p-8 pt-0">

                    {/* Summary */}
                    {data.professional_summary && (
                        <section className="mb-8">
                            <h2 className="text-sm font-semibold tracking-widest mb-3" style={{ color: accentColor }} >
                                SUMMARY
                            </h2>
                            <p className="text-gray-700 leading-relaxed">
                                {data.professional_summary}
                            </p>
                        </section>
                    )}

                    {/* Experience */}
                    {data.experience && data.experience.length > 0 && (
                        <section>
                            <h2 className="text-sm font-semibold tracking-widest mb-4" style={{ color: accentColor }} >
                                EXPERIENCE
                            </h2>
                            <div className="space-y-6 mb-8">
                                {data.experience.map((exp, index) => (
                                    <div key={index}>
                                        <div className="flex justify-between items-center">
                                            <h3 className="font-semibold text-gray-900">
                                                {exp.position}
                                            </h3>
                                            <span className="text-xs text-gray-600">
                                                {formatDate(exp.start_date)} -{" "}
                                                {exp.is_current ? "Present" : formatDate(exp.end_date)}
                                            </span>
                                        </div>
                                        <p className="text-sm mb-2" style={{ color: accentColor }} >
                                            {exp.company}
                                        </p>
                                        {exp.description && (
                                            <ul className="list-disc list-inside text-sm text-gray-700 leading-relaxed space-y-1">
                                                {exp.description.split("\n").filter(line => line.trim()).map((line, i) => (
                                                    <li key={i}>{line}</li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Projects */}
                    {data.project && data.project.length > 0 && (
                        <section>
                            <h2 className="text-sm uppercase tracking-widest font-semibold" style={{ color: accentColor }}>
                                PROJECTS
                            </h2>
                            <div className="space-y-4">
                                {data.project.map((project, index) => (
                                    <div key={index}>
                                        <h3 className="text-md font-medium text-gray-800 mt-3">
                                            {project.link ? (
                                                <a 
                                                    href={project.link} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer" 
                                                    className="hover:underline flex items-center gap-2"
                                                >
                                                    {project.name}
                                                    <Link size={12} style={{ color: accentColor }} />
                                                </a>
                                            ) : (
                                                project.name
                                            )}
                                        </h3>
                                        <p className="text-sm mb-1" style={{ color: accentColor }} >
                                            {project.type}
                                        </p>
                                        {project.description && (
                                            <ul className="list-disc list-inside text-sm text-gray-700  space-y-1">
                                                {project.description.split("\n").filter(line => line.trim()).map((line, i) => (
                                                    <li key={i}>{line}</li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </main>
            </div>
        </div>
    );
}


export default MinimalImageTemplate;
