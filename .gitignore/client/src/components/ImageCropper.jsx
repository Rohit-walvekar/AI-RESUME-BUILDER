import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { X, Check, RotateCcw, ZoomIn } from "lucide-react";
import { getCroppedImgFile } from "../utils/cropImage";

const ImageCropper = ({ image, onCropComplete, onCancel }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onCropChange = (crop) => {
    setCrop(crop);
  };

  const onZoomChange = (zoom) => {
    setZoom(zoom);
  };

  const onCropCompleteInternal = useCallback((_croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleSave = async () => {
    try {
      const croppedImage = await getCroppedImgFile(
        image,
        croppedAreaPixels,
        rotation
      );
      onCropComplete(croppedImage);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-4 border-b flex items-center justify-between bg-slate-50">
          <h3 className="text-lg font-bold text-slate-800">Adjust Profile Image</h3>
          <button 
            onClick={onCancel}
            className="p-2 hover:bg-slate-200 rounded-full transition-colors"
          >
            <X className="size-5 text-slate-600" />
          </button>
        </div>

        <div className="relative flex-1 bg-slate-900 min-h-[400px]">
          <Cropper
            image={image}
            crop={crop}
            zoom={zoom}
            rotation={rotation}
            aspect={1 / 1}
            onCropChange={onCropChange}
            onCropComplete={onCropCompleteInternal}
            onZoomChange={onZoomChange}
            cropShape="round"
            showGrid={true}
            restrictPosition={false}
            style={{
              containerStyle: {
                width: "100%",
                height: "100%",
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
              },
            }}
          />
        </div>

        <div className="p-6 space-y-6 bg-white">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <ZoomIn className="size-4 text-slate-400" />
              <input
                type="range"
                value={zoom}
                min={0.5}
                max={3}
                step={0.01}
                aria-labelledby="Zoom"
                onChange={(e) => setZoom(Number(e.target.value))}
                className="flex-1 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-green-600"
              />
              <span className="text-xs font-medium text-slate-500 w-8">{Math.round(zoom * 100)}%</span>
            </div>

            <div className="flex items-center gap-4">
              <RotateCcw className="size-4 text-slate-400" />
              <input
                type="range"
                value={rotation}
                min={0}
                max={360}
                step={1}
                aria-labelledby="Rotation"
                onChange={(e) => setRotation(Number(e.target.value))}
                className="flex-1 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-green-600"
              />
              <span className="text-xs font-medium text-slate-500 w-8">{rotation}°</span>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={onCancel}
              className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-600 font-semibold rounded-xl hover:bg-slate-50 transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-2.5 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 shadow-lg shadow-green-600/20 transition-all flex items-center justify-center gap-2"
            >
              <Check className="size-4" />
              Apply Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCropper;
