'use client';

import { User } from 'lucide-react';
import { useFileInput } from './root';
import { useMemo } from 'react';

export const ImagePreview = () => {
  const { files } = useFileInput();

  const previewImage = useMemo(() => {
    if (files?.length === 0) {
      return null;
    }

    return URL.createObjectURL(files[0]);
  }, [files]);

  if (!previewImage) {
    return (
      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-violet-50">
        <User className="w-8 h-8 text-violet-500" />
      </div>
    );
  }

  return (
    <img
      src={previewImage}
      alt="Preview"
      className="w-16 h-16 rounded-full object-cover pointer-events-none"
    />
  );
};
