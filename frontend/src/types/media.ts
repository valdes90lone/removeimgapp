export type SupportedImageFormat = "jpg" | "jpeg" | "png" | "webp" | "gif";
export type MediaKind = "image" | "gif";
export interface SelectedMedia {
  file: File;
  name: string;
  format: SupportedImageFormat;
  size: number;
  kind: MediaKind;
  previewUrl: string;
  width?: number;
  height?: number;
  frameCount?: number;
}
export interface ProcessedMedia {
  blob: Blob;
  name: string;
  format: "png" | "gif";
  previewUrl: string;
}
export type ProcessingStatus = "idle" | "selected" | "processing" | "success" | "error";
