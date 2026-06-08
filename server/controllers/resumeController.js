import Resume from "../models/Resume.js";
import imageKit from "../configs/imageKit.js";
import fs from "fs";

//controller for creating new resume
//POST: /api/resumes/create

export const createResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { title } = req.body;

    //create new resume
    const newResume = await Resume.create({ userId, title });

    //return success message
    return res
      .status(201)
      .json({ message: "Resume created successfully", resume: newResume });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

//controller for deleting resume
//DELETE : /api/resumes/delete

export const deleteResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId } = req.params;

    await Resume.findOneAndDelete({ userId, _id: resumeId });

    //return success message
    return res.status(200).json({ message: "Resume deleted successfully" });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

//get resume by id
//GET: /api/resumes/get

export const getResumeById = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId } = req.params;

    const resume = await Resume.findOne({ userId, _id: resumeId });

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    resume.__v = undefined;
    resume.createdAt = undefined;
    resume.updatedAt = undefined;

    return res.status(200).json({ resume });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

//get resume by id public
//GET: /api/resumes/public

export const getPublicResumeById = async (req, res) => {
  try {
    const { resumeId } = req.params;
    const resume = await Resume.findOne({ public: true, _id: resumeId });

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.status(200).json({ resume });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// controller for updating resume
//PUT : /api/resumes/update

export const updateResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId, resumeData, removeBackground } = req.body;
    console.log("Update Resume Request:", { resumeId, removeBackground, hasFile: !!req.file });

    const existingResume = await Resume.findOne({ userId, _id: resumeId });
    if (!existingResume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    let resumeDataCopy;
    if (typeof resumeData === "string") {
      resumeDataCopy = JSON.parse(resumeData);
    } else {
      resumeDataCopy = structuredClone(resumeData);
    }

    // Preserve existing image if no new one is successfully uploaded
    if (req.file) {
      try {
        const isRemoveBg = removeBackground === "true";
        console.log("Processing Image Upload. Remove Background:", isRemoveBg);

        const imageBufferData = fs.createReadStream(req.file.path);

        // When removing background, force PNG format to preserve transparency
        // Without PNG, transparent areas become black (JPEG has no alpha channel)
        const fileName = isRemoveBg 
          ? `bg-removed-${Date.now()}.png`
          : req.file.originalname;

        const uploadOptions = {
          file: imageBufferData,
          fileName: fileName,
          transformation: {
            pre: isRemoveBg 
              ? `e-bgremove,f-png:w-400,h-400,fo-face` 
              : `w-400,h-400,fo-face`,
          },
        };

        // Add a timeout to prevent infinite hang (Increased to 60s)
        const uploadPromise = imageKit.files.upload(uploadOptions);
        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(
            () =>
              reject(new Error("Image upload/processing timed out after 60s")),
            60000,
          ),
        );

        const uploadResponse = await Promise.race([
          uploadPromise,
          timeoutPromise,
        ]);

        resumeDataCopy.personal_info.image = uploadResponse.url;
        console.log("New image uploaded successfully:", uploadResponse.url);
      } catch (uploadError) {
        console.error("ImageKit Upload/Processing Error:", uploadError.message);
        // Fallback to existing image if upload fails
        resumeDataCopy.personal_info.image =
          existingResume.personal_info?.image;
      } finally {
        // Always delete the temporary file
        try {
          fs.unlinkSync(req.file.path);
        } catch (e) {
          console.error("Error deleting temp file:", e.message);
        }
      }
    } else {
      // No new file, check if we need to process existing/incoming image for background removal
      const isRemoveBg = removeBackground === "true";
      // Use incoming image if available (e.g. pre-filled from user profile), otherwise use existing image from DB
      const imageToProcess = resumeDataCopy.personal_info?.image || existingResume.personal_info?.image;

      if (isRemoveBg && imageToProcess && !imageToProcess.includes("bg-removed")) {
        try {
          console.log("Processing image for background removal:", imageToProcess);
          
          const fileName = `bg-removed-${Date.now()}.png`;
          const uploadOptions = {
            file: imageToProcess,
            fileName: fileName,
            transformation: {
              pre: `e-bgremove,f-png:w-400,h-400,fo-face`,
            },
          };

          const uploadResponse = await imageKit.files.upload(uploadOptions);
          resumeDataCopy.personal_info.image = uploadResponse.url;
          console.log("Image re-processed successfully:", uploadResponse.url);
        } catch (error) {
          console.error("Error re-processing image:", error.message);
          if (resumeDataCopy.personal_info) {
            resumeDataCopy.personal_info.image = imageToProcess;
          }
        }
      } else {
        // No new file and no background removal request for non-processed image
        // Only fallback to existing image if the incoming one is empty
        if (resumeDataCopy.personal_info && !resumeDataCopy.personal_info.image) {
          resumeDataCopy.personal_info.image = existingResume.personal_info?.image;
        }
        console.log("Image state handled");
      }
    }

    console.log("Resume Data Copy before final update:", JSON.stringify(resumeDataCopy.personal_info));

    const resume = await Resume.findOneAndUpdate(
      { userId, _id: resumeId },
      resumeDataCopy,
      { new: true },
    );

    console.log("Updated Resume from DB:", resume.personal_info?.image ? "Has Image" : "NO IMAGE");

    return res.status(200).json({ message: "Saved Successfully", resume });
  } catch (error) {
    console.error("Update Resume Error:", error);
    return res.status(400).json({ message: error.message });
  }
};
