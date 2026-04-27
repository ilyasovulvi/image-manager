import { useState, useRef, useEffect } from "react";
import type { ImageItem, Category } from "./types";
import { formatFileSize, getFileExtension } from "./utils";
import styles from "./ImageCard.module.css";

interface ImageCardProps {
  item: ImageItem;
  categories: Category[];
  onRename: (id: string, newName: string) => void;
  onRemove: (id: string) => void;
  onCategoryChange: (id: string, categoryId: string) => void;
}

export function ImageCard({
  item,
  categories,
  onRename,
  onRemove,
  onCategoryChange,
}: ImageCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(item.name);
  const [showPreview, setShowPreview] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  const commitRename = () => {
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== item.name) {
      onRename(item.id, trimmed);
    } else {
      setEditValue(item.name);
    }
    setIsEditing(false);
  };

  const category = categories.find((c) => c.id === item.category) ?? categories[0];
  const ext = getFileExtension(item.file.name);

  return (
    <>
      <div className={styles.card}>
        <div
          className={styles.thumb}
          onClick={() => setShowPreview(true)}
          title="Böyük görüntüyə bax"
        >
          <img src={item.previewUrl} alt={item.name} className={styles.img} />
          <div className={styles.extBadge}>{ext}</div>
          <div className={styles.zoomHint}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="5" stroke="white" strokeWidth="1.5" />
              <path d="M11 11l3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M5 7h4M7 5v4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <div className={styles.body}>
          <div className={styles.nameRow}>
            {isEditing ? (
              <input
                ref={inputRef}
                className={styles.nameInput}
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onBlur={commitRename}
                onKeyDown={(e) => {
                  if (e.key === "Enter") commitRename();
                  if (e.key === "Escape") {
                    setEditValue(item.name);
                    setIsEditing(false);
                  }
                }}
              />
            ) : (
              <span
                className={styles.name}
                title={item.name}
                onDoubleClick={() => setIsEditing(true)}
              >
                {item.name}
              </span>
            )}
          </div>

          <div className={styles.meta}>
            <span className={styles.metaItem}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <rect x="1" y="1" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.2" />
                <path d="M1 8l3-3 2 2 2-2 3 3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
              </svg>
              {item.file.type.split("/")[1]?.toUpperCase() ?? ext}
            </span>
            <span className={styles.metaItem}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 1v10M2 7l4 4 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {formatFileSize(item.file.size)}
            </span>
          </div>

          <div className={styles.footer}>
            <select
              className={styles.catSelect}
              value={item.category}
              onChange={(e) => onCategoryChange(item.id, e.target.value)}
              style={{ borderColor: category.color + "60" }}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>

            <div className={styles.actions}>
              <button
                className={styles.actionBtn}
                onClick={() => {
                  setEditValue(item.name);
                  setIsEditing(true);
                }}
                title="Adı dəyişdir"
                aria-label="Adı dəyişdir"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M9.5 2.5l2 2L4 12H2v-2L9.5 2.5zM8 4l2 2"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                className={`${styles.actionBtn} ${styles.deleteBtn}`}
                onClick={() => onRemove(item.id)}
                title="Sil"
                aria-label="Sil"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M2 4h10M5 4V2.5h4V4M6 6.5v4M8 6.5v4M3 4l.7 7.5h6.6L11 4"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {showPreview && (
        <div className={styles.lightboxOverlay} onClick={() => setShowPreview(false)}>
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <button
              className={styles.lightboxClose}
              onClick={() => setShowPreview(false)}
              aria-label="Bağla"
            >
              ✕
            </button>
            <img src={item.previewUrl} alt={item.name} className={styles.lightboxImg} />
            <p className={styles.lightboxName}>{item.name}</p>
          </div>
        </div>
      )}
    </>
  );
}