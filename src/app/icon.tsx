import { ImageResponse } from "next/og";
import { BrandMark } from "@/lib/brand-mark";

// 512px: Google's search-result favicon needs a square multiple of 48px.
export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<BrandMark size={size.width} />, size);
}
