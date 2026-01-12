import React, { useState, useRef } from "react";
import {
  Upload,
  X,
  Loader2,
  Check,
  AlertCircle,
  Download,
  RefreshCw,
} from "lucide-react";
import { uploadImageToR2 } from "../../services/common.service";

const FileUpload = ({
  label,
  name,
  onChange,
  required = false,
  error,
  accept = "image/*",
  multiple = false,
  maxSizeMB = 3,
  className = "",
  existingFile = null, // For edit mode
}) => {
  const [preview, setPreview] = useState(existingFile);
  const [fileName, setFileName] = useState("");
  const [isCompressing, setIsCompressing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState(
    existingFile ? "success" : null
  );
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef(null);

  // Update preview when existingFile changes (for edit mode)
  React.useEffect(() => {
    if (existingFile) {
      setPreview(existingFile);
      setUploadStatus("success");
    }
  }, [existingFile]);

  const compressImage = async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onerror = () => reject(new Error("Failed to read file"));

      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;

        img.onerror = () => reject(new Error("Failed to load image"));

        img.onload = () => {
          const canvas = document.createElement("canvas");
          let width = img.width;
          let height = img.height;

          const maxDimension = 1920;
          if (width > height && width > maxDimension) {
            height = (height * maxDimension) / width;
            width = maxDimension;
          } else if (height > maxDimension) {
            width = (width * maxDimension) / height;
            height = maxDimension;
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);

          let quality = 0.8;
          const targetSizeBytes = maxSizeMB * 1024 * 1024;

          const compress = () => {
            canvas.toBlob(
              (blob) => {
                if (!blob) {
                  reject(new Error("Failed to compress image"));
                  return;
                }

                if (blob.size > targetSizeBytes && quality > 0.1) {
                  quality -= 0.1;
                  compress();
                } else {
                  const compressedFile = new File([blob], file.name, {
                    type: "image/jpeg",
                    lastModified: Date.now(),
                  });
                  resolve(compressedFile);
                }
              },
              "image/jpeg",
              quality
            );
          };

          compress();
        };
      };
    });
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadStatus(null);
    setUploadError("");
    setUploadProgress(0);

    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > maxSizeMB * 2) {
      setUploadStatus("error");
      setUploadError(`File too large. Maximum size is ${maxSizeMB * 2}MB`);
      return;
    }

    setFileName(file.name);

    try {
      let processedFile = file;

      if (file.type.startsWith("image/")) {
        setIsCompressing(true);
        setUploadProgress(20);

        processedFile = await compressImage(file);

        setUploadProgress(40);

        const reader = new FileReader();
        reader.onloadend = () => setPreview(reader.result);
        reader.readAsDataURL(processedFile);

        setIsCompressing(false);
      }

      setIsUploading(true);
      setUploadProgress(50);

      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      const uploadedUrl = await uploadImageToR2(processedFile);

      clearInterval(progressInterval);
      setUploadProgress(100);
      setUploadStatus("success");

      setPreview(uploadedUrl);

      onChange({
        target: {
          name,
          value: uploadedUrl,
          file: processedFile,
        },
      });

      setTimeout(() => {
        setIsUploading(false);
      }, 1000);
    } catch (err) {
      console.error("Upload error:", err);
      setUploadStatus("error");
      setUploadError(err.message || "Upload failed. Please try again.");
      setIsUploading(false);
      setIsCompressing(false);
      setPreview(null);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    setFileName("");
    setUploadStatus(null);
    setUploadError("");
    setUploadProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    onChange({
      target: {
        name: name,
        value: null,
        files: [],
      },
    });
  };

  const handleDownload = () => {
    if (preview) {
      const link = document.createElement("a");
      link.href = preview;
      link.download = fileName || "download";
      link.target = "_blank";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const isProcessing = isCompressing || isUploading;

  return (
    <div className={`flex flex-col space-y-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {!preview ? (
          <div
            onClick={() => !isProcessing && fileInputRef.current?.click()}
            className={`
              border-2 border-dashed rounded-lg p-6 text-center cursor-pointer
              transition-all duration-200
              ${
                error || uploadStatus === "error"
                  ? "border-red-500 bg-red-50"
                  : "border-gray-300"
              }
              ${
                isProcessing
                  ? "opacity-75 cursor-wait"
                  : "hover:border-purple-400 hover:bg-purple-50"
              }
            `}
          >
            <input
              ref={fileInputRef}
              type="file"
              name={name}
              onChange={handleFileChange}
              accept={accept}
              multiple={multiple}
              required={required && !existingFile}
              disabled={isProcessing}
              className="hidden"
            />

            {isProcessing ? (
              <div className="space-y-3">
                <Loader2 className="mx-auto h-10 w-10 text-purple-500 animate-spin" />
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-700">
                    {isCompressing ? "Compressing image..." : "Uploading..."}
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-purple-500 h-2 rounded-full transition-all duration-300 ease-out"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500">{uploadProgress}%</p>
                </div>
              </div>
            ) : uploadStatus === "error" ? (
              <div className="space-y-2">
                <AlertCircle className="mx-auto h-10 w-10 text-red-500" />
                <p className="text-sm font-medium text-red-600">
                  Upload Failed
                </p>
                <p className="text-xs text-red-500">{uploadError}</p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setUploadStatus(null);
                    setUploadError("");
                  }}
                  className="text-xs text-purple-600 hover:text-purple-700 underline"
                >
                  Try Again
                </button>
              </div>
            ) : (
              <>
                <Upload className="mx-auto h-10 w-10 text-gray-400 mb-2" />
                <p className="text-sm text-gray-600 font-medium">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Max size: {maxSizeMB}MB (images will be compressed)
                </p>
              </>
            )}
          </div>
        ) : uploadStatus === "success" ? (
          // ENHANCED IMAGE PREVIEW CARD
          <div className="relative group">
            <div className="border-2 border-gray-200 rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
              {/* Image Container */}
              <div className="relative bg-white p-4">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-lg shadow-sm"
                />

                {/* Overlay on Hover */}
                <div className="absolute inset-4 bg-black/40 bg-opacity-0 group-hover:bg-opacity-30 rounded-lg transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleDownload}
                      className="p-3 bg-white text-gray-700 rounded-full hover:bg-gray-100 transition-colors shadow-lg transform hover:scale-110"
                      title="Download"
                    >
                      <Download className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="p-3 bg-white text-purple-600 rounded-full hover:bg-gray-100 transition-colors shadow-lg transform hover:scale-110"
                      title="Replace"
                    >
                      <RefreshCw className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleRemove}
                      className="p-3 bg-white text-red-600 rounded-full hover:bg-gray-100 transition-colors shadow-lg transform hover:scale-110"
                      title="Remove"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons - Always Visible on Mobile */}
              <div className="md:hidden bg-white p-3 border-t border-gray-200 flex gap-2">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium flex items-center justify-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 px-3 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors text-sm font-medium flex items-center justify-center gap-2"
                >
                  <RefreshCw className="h-4 w-4" />
                  Replace
                </button>
                <button
                  type="button"
                  onClick={handleRemove}
                  className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Success Indicator */}
              <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 shadow-sm">
                <Check className="h-3 w-3" />
                Uploaded
              </div>
            </div>

            {/* Hidden file input for replace */}
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileChange}
              accept={accept}
              className="hidden"
            />
          </div>
        ) : (
          // DURING UPLOAD - SHOW PROGRESS
          <div className="border rounded-lg p-4 bg-gray-50">
            <button
              type="button"
              onClick={handleRemove}
              className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-sm"
              disabled={isProcessing}
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center space-x-3">
              <img
                src={preview}
                alt="Preview"
                className="h-20 w-20 object-cover rounded shadow-sm"
              />

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {fileName}
                </p>
                <div className="mt-2 space-y-1">
                  <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-purple-500 h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-600">
                    {isCompressing
                      ? "Compressing..."
                      : `Uploading... ${uploadProgress}%`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {error && (
        <span className="text-xs text-red-500 flex items-center gap-1">
          <AlertCircle className="h-3 w-3" />
          {error}
        </span>
      )}
    </div>
  );
};

export default FileUpload;
