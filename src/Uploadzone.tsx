import { useRef, useState } from "react";
import type { DragEvent, ChangeEvent } from "react";
import styles from "./UploadZone.module.css";

interface UploadZoneProps {
  onFilesSelected: (files: File[]) => void;
}

export function UploadZone({ onFilesSelected }: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const imageFiles = Array.from(files).filter((f) =>
      f.type.startsWith("image/")
    );
    if (imageFiles.length > 0) onFilesSelected(imageFiles);
  };

  const onDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => setIsDragging(false);

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
    e.target.value = "";
  };

  return (
    <div
      className={`${styles.zone} ${isDragging ? styles.dragging : ""}`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
      aria-label="Şəkil yükləmək üçün klik edin və ya sürükləyin"
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className={styles.hiddenInput}
        onChange={onChange}
      />
      <div className={styles.icon}>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <rect
            x="4"
            y="8"
            width="32"
            height="26"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="14" cy="17" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M4 27l9-7 7 6 5-4 11 8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M20 4v8M17 7l3-3 3 3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <p className={styles.title}>
        {isDragging ? "Buraxın!" : "Şəkilləri sürükləyin və ya klik edin"}
      </p>
      <p className={styles.subtitle}>PNG, JPG, GIF, WebP və digər şəkil formatları</p>
    </div>
  );
}