
const MinimalTemplate = ({ data, accentColor }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short"
        });
    };

    return (
        <div className="max-w-4xl mx-auto p-8 bg-white text-gray-800 font-light">
            {/* Header */}
            <header className="mb-10 flex flex-col md:flex-row items-center gap-6">

                <div>
                    <h1 className="text-4xl font-thin mb-4 tracking-wide text-gray-900">
                        {data.personal_info?.full_name || "Your Name"}
                    </h1>

                    <div className="flex flex-wrap gap-6 text-sm text-gray-600">
                        {data.personal_info?.email && (
                            <a href={`mailto:${data.personal_info.email}`} className="hover:text-gray-900 transition-colors">
                                {data.personal_info.email}
                            </a>
                        )}
                        {data.personal_info?.phone && <span>{data.personal_info.phone}</span>}
                        {data.personal_info?.location && <span>{data.personal_info.location}</span>}
                        {data.personal_info?.linkedin && (
                            <a 
                                href={data.personal_info.linkedin} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="break-all hover:text-gray-900 transition-colors"
                            >
                                {data.personal_info.linkedin}
                            </a>
                        )}
                        {data.personal_info?.website && (
                            <a 
                                href={data.personal_info.website} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="break-all hover:text-gray-900 transition-colors"
                            >
                                {data.personal_info.website}
                            </a>
                        )}
                    </div>
                </div>
            </header>

            {/* Professional Summary */}
            {data.professional_summary && (
                <section className="mb-10">
                    <p className=" text-gray-700">
                        {data.professional_summary}
                    </p>
                </section>
            )}

            {/* Experience */}
            {data.experience && data.experience.length > 0 && (
                <section className="mb-10">
                    <h2 className="text-sm uppercase tracking-widest mb-6 font-medium" style={{ color: accentColor }}>
                        Experience
                    </h2>

                    <div className="space-y-6">
                        {data.experience.map((exp, index) => (
                            <div key={index}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="text-lg font-medium text-gray-900">{exp.position}</h3>
                                    <span className="text-sm text-gray-600">
                                        {formatDate(exp.start_date)} - {exp.is_current ? "Present" : formatDate(exp.end_date)}
                                    </span>
                                </div>
                                <p className="text-gray-600 mb-2">{exp.company}</p>
                                {exp.description && (
                                    <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                                        {exp.description}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Projects */}
            {data.project && data.project.length > 0 && (
                <section className="mb-10">
                    <h2 className="text-sm uppercase tracking-widest mb-6 font-medium" style={{ color: accentColor }}>
                        Projects
                    </h2>

                    <div className="space-y-4">
                        {data.project.map((proj, index) => (
                            <div key={index} className="flex flex-col gap-2 justify-between items-baseline">
                                <h3 className="text-lg font-medium text-gray-800">
                                    {proj.link ? (
                                        <a 
                                            href={proj.link} 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="hover:underline"
                                        >
                                            {proj.name}
                                        </a>
                                    ) : (
                                        proj.name
                                    )}
                                </h3>
                                <p className="text-gray-600">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Education */}
            {data.education && data.education.length > 0 && (
                <section className="mb-10">
                    <h2 className="text-sm uppercase tracking-widest mb-6 font-medium" style={{ color: accentColor }}>
                        Education
                    </h2>

                    <div className="space-y-4">
                        {data.education.map((edu, index) => (
                            <div key={index} className="flex justify-between items-baseline">
                                <div>
                                    <h3 className="font-medium text-gray-900">
                                        {edu.degree} {edu.field && `in ${edu.field}`}
                                    </h3>
                                    <p className="text-gray-700">{edu.institution}</p>
                                    {edu.gpa && <p className="text-sm text-gray-600">{edu.gpa.includes('%') ? 'Percentage' : 'GPA'}: {edu.gpa}</p>}
                                </div>
                                <span className="text-sm text-gray-600">
                                    {formatDate(edu.graduation_date)}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {data.skills && data.skills.length > 0 && (
                <section>
                    <h2 className="text-sm uppercase tracking-widest mb-6 font-medium" style={{ color: accentColor }}>
                        Skills
                    </h2>

                    <div className="text-gray-700">
                        {data.skills.join(" • ")}
                    </div>
                </section>
            )}
        </div>
    );
}

export default MinimalTemplate;