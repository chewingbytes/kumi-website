"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const BackgroundRippleEffect = () => {
  const [grid, setGrid] = useState({
    rows: 12,
    cols: 27,
    cellSize: 56,
  });
  const ref = useRef<HTMLDivElement | null>(null);

  // 🔹 Update grid size responsively
  useEffect(() => {
    const updateGrid = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      let cellSize = width < 480 ? 100 : width < 768 ? 100 : 150;

      const cols = Math.ceil(width / cellSize);
      const rows = Math.ceil(height / cellSize);

      setGrid({ rows, cols, cellSize });
    };

    updateGrid();
    window.addEventListener("resize", updateGrid);
    return () => window.removeEventListener("resize", updateGrid);
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "relative flex justify-center items-center w-full h-full overflow-hidden",
        "[--cell-border-color:var(--color-neutral-300)] [--cell-fill-color:var(--color-neutral-100)] [--cell-shadow-color:var(--color-neutral-500)]",
        "dark:[--cell-border-color:var(--color-neutral-700)] dark:[--cell-fill-color:var(--color-neutral-900)] dark:[--cell-shadow-color:var(--color-neutral-800)]",
      )}
    >
      <div className="relative h-full w-full overflow-hidden">
        <DivGrid
          className="opacity-60"
          rows={grid.rows}
          cols={grid.cols}
          cellSize={grid.cellSize}
          borderColor="var(--cell-border-color)"
          fillColor="var(--cell-fill-color)"
        />
      </div>
    </div>
  );
};

type DivGridProps = {
  className?: string;
  rows: number;
  cols: number;
  cellSize: number;
  borderColor: string;
  fillColor: string;
};

const DivGrid = ({
  className,
  rows,
  cols,
  cellSize,
  borderColor = "#F8F8FF",
  fillColor = "rgba(14,165,233,0.3)",
}: DivGridProps) => {
  const cells = useMemo(
    () => Array.from({ length: rows * cols }, (_, idx) => idx),
    [rows, cols],
  );

  const gridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
    gridTemplateRows: `repeat(${rows}, ${cellSize}px)`,
    width: cols * cellSize,
    height: rows * cellSize,
    marginInline: "auto",
  };

  return (
    <div className={cn("relative z-3", className)} style={gridStyle}>
      {cells.map((_, idx) => (
        <div
          key={idx}
          className="border-[0.5px] opacity-20"
          style={{
            backgroundColor: fillColor,
            borderColor,
          }}
        />
      ))}
    </div>
  );
};
