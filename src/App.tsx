import { useState, useCallback } from "react";
import type { ImageItem } from "./types.tsx";
import { DEFAULT_CATEGORIES } from "./types.tsx";
import { generateId } from "./utils.tsx";
import { UploadZone } from "./Uploadzone";
import { ImageCard } from "./ImageCard";
import { CategoryFilter } from "./Categoryfilter.tsx";
import styles from "./App.module.css";

export default function App() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [activeCategory, setActiveCategory] = useState("all");

  const handleFilesSelected = useCallback((files: File[]) => {
    const newItems: ImageItem[] = files.map((file) => ({
      id: generateId(),
      file,
      previewUrl: URL.createObjectURL(file),
      name: file.name.replace(/\.[^/.]+$/, ""),
      category: "none",
    }));
    setImages((prev) => [...prev, ...newItems]);
  }, []);

  const handleRename = useCallback((id: string, newName: string) => {
    setImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, name: newName } : img))
    );
  }, []);

  const handleRemove = useCallback((id: string) => {
    setImages((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) URL.revokeObjectURL(item.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
  }, []);

  const handleCategoryChange = useCallback((id: string, categoryId: string) => {
    setImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, category: categoryId } : img))
    );
  }, []);

  const handleClearAll = () => {
    images.forEach((img) => URL.revokeObjectURL(img.previewUrl));
    setImages([]);
    setActiveCategory("all");
  };

  const categoryCounts: Record<string, number> = {};
  for (const img of images) {
    categoryCounts[img.category] = (categoryCounts[img.category] ?? 0) + 1;
  }

  const filtered =
    activeCategory === "all"
      ? images
      : images.filter((img) => img.category === activeCategory);

  const totalSize = images.reduce((sum, img) => sum + img.file.size, 0);
  const formatTotalSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.logo}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="1" y="3" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="6.5" cy="8" r="2" stroke="currentColor" strokeWidth="1.5" />
              <path d="M1 14l5-4 4 4 3-3 6 5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h1 className={styles.title}>Image Manager</h1>
          </div>
        </div>

        {images.length > 0 && (
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statValue}>{images.length}</span>
              <span className={styles.statLabel}>şəkil</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statValue}>{formatTotalSize(totalSize)}</span>
              <span className={styles.statLabel}>ümumi</span>
            </div>
            <button className={styles.clearBtn} onClick={handleClearAll}>
              Hamısını sil
            </button>
          </div>
        )}
      </header>

      <main className={styles.main}>
        <UploadZone onFilesSelected={handleFilesSelected} />

        {images.length > 0 && (
          <>
            <div className={styles.toolbar}>
              <CategoryFilter
                categories={DEFAULT_CATEGORIES}
                activeCategory={activeCategory}
                counts={categoryCounts}
                onSelect={setActiveCategory}
              />
              <span className={styles.filterCount}>
                {filtered.length === images.length
                  ? `${images.length} şəkil`
                  : `${filtered.length} / ${images.length} şəkil`}
              </span>
            </div>

            {filtered.length === 0 ? (
              <div className={styles.empty}>
                <p>Bu kateqoriyada şəkil yoxdur</p>
              </div>
            ) : (
              <div className={styles.grid}>
                {filtered.map((img) => (
                  <ImageCard
                    key={img.id}
                    item={img}
                    categories={DEFAULT_CATEGORIES}
                    onRename={handleRename}
                    onRemove={handleRemove}
                    onCategoryChange={handleCategoryChange}
                  />
                ))}
              </div>
            )}
          </>
        )}


      </main>
    </div>
  );
}