import Resume from "../models/Resume.js";
import ai from "../configs/ai.js";


//Controller for enhamcing a resume's professional summary
//POST : api/ai/enhance-pro-sum

export const enhanceProfessionalSummary = async (req, res) => {
  try {
    const { userContent } = req.body;

    if (!userContent) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const response = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL,
      messages: [
        {
          role: "system",
          content:
            "You are an expert in resume writing. Your task is to enhance the professional summary of a resume. The summary should be 1-2 sentences also highlighting key skills, experience, and career objectives. Make it compelling and ATS-friendly. DO NOT use any bullet points, asterisks, or special formatting. Only return the plain text and ensure there are no trailing newlines.",
        },
        {
          role: "user",
          content: userContent,
        },
      ],
    });

    const enhancedContent = response.choices[0].message.content.trim();
    return res.status(200).json({ enhancedContent });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

//controller for enhancing resume's for job description
//POST: api/ai/enhance-job-desc

export const enhanceJobDescription = async (req, res) => {
  try {
    const { userContent } = req.body;

    if (!userContent) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const response = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL,
      messages: [
        {
          role: "system",
          content:
            "You are an expert in resume writing. Your task is to enhance the job description of a resume. The job description should be only in 1-2 sentences also highlighting key responsibilities and achievements. Use action verbs and quantifiable results where possible. Make it ATS-friendly. DO NOT use any bullet points, asterisks, or special formatting. Only return the plain text and ensure there are no trailing newlines.",
        },
        {
          role: "user",
          content: userContent,
        },
      ],
    });

    const enhancedContent = response.choices[0].message.content.trim();
    return res.status(200).json({ enhancedContent });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

//controller for enhancing resume's for project description
//POST: api/ai/enhance-project-desc

export const enhanceProjectDescription = async (req, res) => {
  try {
    const { userContent } = req.body;

    if (!userContent) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const response = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL,
      messages: [
        {
          role: "system",
          content:
            "You are an expert in resume writing. Your task is to enhance the project description of a resume. The enhancement should consist of exactly 2 short, impactful points, each on a new line. Each point MUST be between 10-12 words long. Highlight the project goals, technologies used, and your specific contributions using action verbs. Make it ATS-friendly. DO NOT use any bullet points, asterisks, or special formatting at the start of the lines. Only return the plain text with exactly 2 lines and ensure there are no trailing newlines.",
        },
        {
          role: "user",
          content: userContent,
        },
      ],
    });

    const enhancedContent = response.choices[0].message.content.trim();
    return res.status(200).json({ enhancedContent });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};


//controller for uploading resume's to database
//POST: api/ai/upload-resume

export const uploadResume = async (req, res) => {
  try {
    const { resumeText, title } = req.body;
    const userId = req.userId;
    console.log("AI Resume Upload Request:", { title, textLength: resumeText?.length });

    if (!resumeText) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const systemPrompt =
      "You are a specialized AI assistant for resume data extraction. Your goal is to accurately extract personal information, work experience, education, projects, and skills from resume text and return it as a clean JSON object.";
    
    const userPrompt = `Extract data from the following resume text:
---
${resumeText}
---
Provide the extracted data strictly in the following JSON format. Ensure all values are strings or booleans. 
DO NOT include any schema descriptions or extra text.

JSON Structure:
{
  "professional_summary": "string",
  "skills": ["string"],
  "personal_info": {
    "full_name": "string",
    "profession": "string",
    "email": "string",
    "phone": "string",
    "location": "string",
    "linkedin": "string",
    "website": "string"
  },
  "experience": [
    {
      "company": "string",
      "position": "string",
      "start_date": "string",
      "end_date": "string",
      "description": "string",
      "is_current": boolean
    }
  ],
  "project": [
    {
      "name": "string",
      "type": "string",
      "description": "string"
    }
  ],
  "education": [
    {
      "institution": "string",
      "degree": "string",
      "field": "string",
      "graduation_date": "string",
      "gpa": "string"
    }
  ]
}`;

    const response = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL,
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],
      response_format: {
        type: "json_object",
      },
    });

    let extractedData = response.choices[0].message.content;
    
    // Clean JSON in case the model wraps it in markdown blocks despite instructions
    const jsonMatch = extractedData.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      extractedData = jsonMatch[0];
    }

    const parsedData = JSON.parse(extractedData);
    const newResume = await Resume.create({ userId, title, ...parsedData });

    console.log("AI Extraction Successful:", { resumeId: newResume._id });
    res.json({ resumeId: newResume._id });
  } catch (error) {
    console.error("AI Upload Controller Error:", error);
    return res.status(400).json({ 
      message: error.message,
      details: error.response?.data || null
    });
  }
};
