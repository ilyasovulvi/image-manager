export interface ImageItem {
  id: string;
  file: File;
  previewUrl: string;
  name: string;
  category: string;
}

export interface Category {
  id: string;
  label: string;
  color: string;
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: "none", label: "Kateqoriyasız", color: "#888780" },
  { id: "design", label: "Dizayn", color: "#7F77DD" },
  { id: "photo", label: "Fotolar", color: "#1D9E75" },
  { id: "banner", label: "Bannerlər", color: "#D85A30" },
  { id: "icon", label: "İkonlar", color: "#378ADD" },
];