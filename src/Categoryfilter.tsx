import type { Category } from "./types";
import styles from "./CategoryFilter.module.css";

interface CategoryFilterProps {
  categories: Category[];
  activeCategory: string;
  counts: Record<string, number>;
  onSelect: (id: string) => void;
}

export function CategoryFilter({
  categories,
  activeCategory,
  counts,
  onSelect,
}: CategoryFilterProps) {
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <div className={styles.container} role="group" aria-label="Kateqoriya filtri">
      <button
        className={`${styles.chip} ${activeCategory === "all" ? styles.active : ""}`}
        onClick={() => onSelect("all")}
        style={
          activeCategory === "all"
            ? { background: "#2c2c2a", color: "#faf9f7", borderColor: "#2c2c2a" }
            : undefined
        }
      >
        Hamısı
        <span className={styles.count}>{total}</span>
      </button>

      {categories
        .filter((c) => c.id !== "none" || (counts[c.id] ?? 0) > 0)
        .map((c) => {
          const count = counts[c.id] ?? 0;
          const isActive = activeCategory === c.id;
          return (
            <button
              key={c.id}
              className={`${styles.chip} ${isActive ? styles.active : ""}`}
              onClick={() => onSelect(c.id)}
              style={
                isActive
                  ? { background: c.color, color: "#fff", borderColor: c.color }
                  : { borderColor: c.color + "55" }
              }
            >
              <span
                className={styles.dot}
                style={{ background: c.color, opacity: isActive ? 0 : 1 }}
              />
              {c.label}
              {count > 0 && <span className={styles.count}>{count}</span>}
            </button>
          );
        })}
    </div>
  );
}