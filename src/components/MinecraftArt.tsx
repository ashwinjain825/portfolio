import React from "react";

interface SpriteProps {
  className?: string;
  size?: number;
}

export function GrassBlockSprite({ className, size = 32 }: SpriteProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {/* Dirt base */}
      <rect x="0" y="0" width="16" height="16" fill="#5b3e28" />
      <rect x="2" y="7" width="2" height="2" fill="#462f1d" />
      <rect x="10" y="9" width="3" height="2" fill="#462f1d" />
      <rect x="5" y="12" width="2" height="2" fill="#714e34" />
      <rect x="12" y="13" width="2" height="2" fill="#462f1d" />
      <rect x="1" y="12" width="2" height="1" fill="#714e34" />
      {/* Grass top & overhang */}
      <rect x="0" y="0" width="16" height="4" fill="#55c96b" />
      <rect x="0" y="0" width="16" height="1" fill="#7be08d" />
      <rect x="2" y="4" width="3" height="2" fill="#43a856" />
      <rect x="7" y="4" width="4" height="1" fill="#55c96b" />
      <rect x="12" y="4" width="3" height="2" fill="#43a856" />
      <rect x="4" y="1" width="2" height="1" fill="#a3e635" />
      <rect x="11" y="2" width="2" height="1" fill="#3a914b" />
    </svg>
  );
}

export function DiamondOreSprite({ className, size = 32 }: SpriteProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="0" y="0" width="16" height="16" fill="#3d4340" />
      <rect x="1" y="1" width="14" height="14" fill="#4b524e" />
      <rect x="0" y="5" width="4" height="2" fill="#323734" />
      <rect x="11" y="12" width="4" height="2" fill="#323734" />
      {/* Cyan diamond veins */}
      <rect x="3" y="3" width="3" height="2" fill="#38bdf8" />
      <rect x="4" y="3" width="1" height="1" fill="#bae6fd" />
      <rect x="10" y="4" width="3" height="3" fill="#22d3ee" />
      <rect x="11" y="5" width="1" height="1" fill="#e0f2fe" />
      <rect x="5" y="9" width="3" height="3" fill="#38bdf8" />
      <rect x="6" y="10" width="1" height="1" fill="#bae6fd" />
      <rect x="10" y="10" width="2" height="2" fill="#22d3ee" />
    </svg>
  );
}

export function EmeraldOreSprite({ className, size = 32 }: SpriteProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="0" y="0" width="16" height="16" fill="#363d39" />
      <rect x="1" y="1" width="14" height="14" fill="#444c47" />
      {/* Emerald veins */}
      <rect x="3" y="4" width="2" height="3" fill="#55c96b" />
      <rect x="4" y="4" width="1" height="1" fill="#bbf7d0" />
      <rect x="9" y="3" width="3" height="2" fill="#55c96b" />
      <rect x="10" y="3" width="1" height="1" fill="#a3e635" />
      <rect x="6" y="9" width="3" height="3" fill="#22c55e" />
      <rect x="7" y="10" width="1" height="1" fill="#dcfce7" />
      <rect x="11" y="9" width="2" height="2" fill="#55c96b" />
    </svg>
  );
}

export function CreeperSprite({ className, size = 36 }: SpriteProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="0" y="0" width="16" height="16" fill="#3da34d" />
      <rect x="1" y="1" width="3" height="2" fill="#55c96b" />
      <rect x="11" y="1" width="4" height="3" fill="#4cb85d" />
      <rect x="2" y="12" width="3" height="3" fill="#2f853d" />
      <rect x="11" y="11" width="3" height="4" fill="#4cb85d" />
      <rect x="6" y="1" width="3" height="2" fill="#2f853d" />
      {/* Creeper face */}
      <rect x="3" y="4" width="3" height="3" fill="#090b0a" />
      <rect x="10" y="4" width="3" height="3" fill="#090b0a" />
      <rect x="6" y="7" width="4" height="2" fill="#090b0a" />
      <rect x="5" y="9" width="6" height="3" fill="#090b0a" />
      <rect x="5" y="12" width="2" height="2" fill="#090b0a" />
      <rect x="9" y="12" width="2" height="2" fill="#090b0a" />
    </svg>
  );
}

export function EndermanSprite({ className, size = 36 }: SpriteProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="0" y="0" width="16" height="16" fill="#111216" />
      <rect x="1" y="1" width="14" height="14" fill="#17181f" />
      <rect x="2" y="2" width="2" height="2" fill="#0b0c0f" />
      <rect x="11" y="11" width="3" height="2" fill="#0b0c0f" />
      {/* Glowing violet eyes */}
      <rect x="2" y="7" width="4" height="2" fill="#c084fc" />
      <rect x="3" y="7" width="2" height="2" fill="#f3e8ff" />
      <rect x="10" y="7" width="4" height="2" fill="#c084fc" />
      <rect x="11" y="7" width="2" height="2" fill="#f3e8ff" />
    </svg>
  );
}

export function CraftingTableSprite({ className, size = 28 }: SpriteProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="0" y="0" width="16" height="16" fill="#6b4423" />
      <rect x="1" y="1" width="14" height="14" fill="#9c6a3e" />
      {/* 3x3 crafting grid lines */}
      <rect x="2" y="2" width="12" height="12" fill="#7f522d" />
      <rect x="3" y="3" width="3" height="3" fill="#b98350" />
      <rect x="7" y="3" width="2" height="3" fill="#b98350" />
      <rect x="10" y="3" width="3" height="3" fill="#b98350" />
      <rect x="3" y="7" width="3" height="2" fill="#b98350" />
      <rect x="7" y="7" width="2" height="2" fill="#c99460" />
      <rect x="10" y="7" width="3" height="2" fill="#b98350" />
      <rect x="3" y="10" width="3" height="3" fill="#b98350" />
      <rect x="7" y="10" width="2" height="3" fill="#b98350" />
      <rect x="10" y="10" width="3" height="3" fill="#b98350" />
    </svg>
  );
}

export function EnchantBookSprite({ className, size = 28 }: SpriteProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="2" width="10" height="12" fill="#4c1d95" />
      <rect x="4" y="3" width="8" height="10" fill="#7c3aed" />
      <rect x="2" y="3" width="2" height="10" fill="#2e1065" />
      <rect x="5" y="4" width="6" height="8" fill="#a78bfa" />
      <rect x="11" y="4" width="2" height="8" fill="#e2e8f0" />
      {/* Gold clasp / rune */}
      <rect x="6" y="7" width="4" height="2" fill="#facc15" />
    </svg>
  );
}

export function EndEyeSprite({ className, size = 28 }: SpriteProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="1" width="8" height="14" fill="#0f766e" />
      <rect x="2" y="3" width="12" height="10" fill="#0f766e" />
      <rect x="1" y="5" width="14" height="6" fill="#14b8a6" />
      <rect x="4" y="3" width="8" height="10" fill="#2dd4bf" />
      <rect x="6" y="4" width="4" height="8" fill="#064e3b" />
      <rect x="7" y="5" width="2" height="6" fill="#a3e635" />
      <rect x="7" y="6" width="1" height="2" fill="#ecfccb" />
    </svg>
  );
}
