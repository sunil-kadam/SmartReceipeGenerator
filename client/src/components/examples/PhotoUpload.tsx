import PhotoUpload from '../PhotoUpload';
import { useState } from 'react';

export default function PhotoUploadExample() {
  const [preview, setPreview] = useState<string>();

  const handlePhotoSelect = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="p-4 max-w-md">
      <PhotoUpload 
        onPhotoSelect={handlePhotoSelect} 
        preview={preview}
        onPhotoRemove={() => setPreview(undefined)}
      />
    </div>
  );
}
