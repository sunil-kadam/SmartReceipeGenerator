import { Camera, Upload, X } from "lucide-react";
import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";

interface PhotoUploadProps {
  onPhotoSelect: (file: File) => void;
  onPhotoRemove?: () => void;
  preview?: string;
}

export default function PhotoUpload({ onPhotoSelect, onPhotoRemove, preview }: PhotoUploadProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('image/')) {
        onPhotoSelect(file);
      }
    },
    [onPhotoSelect]
  );

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onPhotoSelect(file);
    }
  };

  if (preview) {
    return (
      <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-border">
        <img src={preview} alt="Uploaded ingredients" className="w-full h-full object-cover" />
        {onPhotoRemove && (
          <Button
            size="icon"
            variant="destructive"
            className="absolute top-2 right-2"
            onClick={onPhotoRemove}
            data-testid="button-remove-photo"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`w-full aspect-video rounded-lg border-2 border-dashed transition-colors ${
        isDragging ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'
      }`}
    >
      <label
        htmlFor="photo-upload"
        className="flex flex-col items-center justify-center w-full h-full cursor-pointer hover-elevate"
        data-testid="label-photo-upload"
      >
        <Camera className="h-12 w-12 text-muted-foreground mb-3" />
        <p className="text-sm font-medium text-foreground mb-1">
          Upload ingredient photo
        </p>
        <p className="text-xs text-muted-foreground mb-3">
          or drag and drop
        </p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Upload className="h-3 w-3" />
          PNG, JPG up to 10MB
        </div>
        <input
          id="photo-upload"
          type="file"
          accept="image/*"
          onChange={handleFileInput}
          className="hidden"
          data-testid="input-photo-upload"
        />
      </label>
    </div>
  );
}
