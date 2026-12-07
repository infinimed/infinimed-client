'use client';
import React, { useState } from 'react';
import {
  AiOutlinePlus,
  AiOutlineDelete,
  AiOutlineUpload,
} from 'react-icons/ai';
import axios from 'axios';
import Button from '@/components/Button';

interface UploadImageProps {
  cloudinaryUrl: string;
  uploadPreset: string;
  onUploadImage: (assets: string[]) => Promise<void>;
  handleSkip: () => Promise<void>;
}

const UploadImage: React.FC<UploadImageProps> = ({
  cloudinaryUrl,
  uploadPreset,
  onUploadImage,
  handleSkip,
}) => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setSelectedFiles(files);

    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviewUrls(urls);
  };

  const handleDelete = (index: number) => {
    const updatedFiles = selectedFiles.filter((_, i) => i !== index);
    const updatedUrls = previewUrls.filter((_, i) => i !== index);
    setSelectedFiles(updatedFiles);
    setPreviewUrls(updatedUrls);
  };

  const handleUpload = async () => {
    if (!selectedFiles.length) return;

    setUploading(true);

    try {
      const uploadPromises = selectedFiles.map((file) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', uploadPreset);

        return axios.post(cloudinaryUrl, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      });

      const responses = await Promise.all(uploadPromises);
      await onUploadImage(responses.map((response) => response.data.url));

      setUploading(false);
      setSelectedFiles([]);
      setPreviewUrls([]);
    } catch (error) {
      console.error('Error uploading images:', error);
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      <label className="cursor-pointer flex flex-col items-center justify-center gap-2 h-[148px] lg:h-[180px] rounded-[14px] border-[1.5px] border-dashed border-gray-400 bg-white text-primary transition-all duration-300">
        <input
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleFileChange}
        />
        <AiOutlinePlus className="text-2xl" />
        <span className="text-base leading-6 font-semibold">Upload</span>
      </label>

      {previewUrls.length > 0 && (
        <div className="flex flex-wrap gap-4 pt-2.5">
          {previewUrls.map((url, index) => (
            <div key={index} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt={`Preview ${index}`}
                className="w-20 h-20 object-cover rounded-xl"
              />
              <button
                type="button"
                aria-label="Remove"
                onClick={() => handleDelete(index)}
                className="absolute -top-2.5 -right-2.5 w-8 h-8 flex items-center justify-center bg-danger text-white rounded-full border-2 border-white hover:bg-red-600 transition-all"
              >
                <AiOutlineDelete />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-3 lg:flex-row">
        {selectedFiles.length > 0 && (
          <Button
            type="button"
            onClick={handleUpload}
            size="medium"
            variant="primary"
            icon={<AiOutlineUpload />}
            disabled={uploading}
            className={`w-full lg:flex-1 transition-all duration-300 ${uploading ? 'cursor-not-allowed opacity-50' : ''}`}
          >
            {uploading ? 'Uploading...' : 'Submit'}
          </Button>
        )}
        {previewUrls.length === 0 && (
          <button
            type="button"
            onClick={handleSkip}
            className="ui-btn bg-primaryDark lg:flex-1 transition-all duration-300"
          >
            Skip This Step
          </button>
        )}
      </div>
    </div>
  );
};

export default UploadImage;
