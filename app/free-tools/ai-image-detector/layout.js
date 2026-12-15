import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Free AI Image Detector: Is This Photo AI-Generated?",
  description:
    "Upload a photo and get a verdict in seconds: real photo, AI-generated, or AI-edited — with a confidence score. Free AI image detector, no signup.",
  path: "/free-tools/ai-image-detector",
  keywords: [
    "AI image detector",
    "free AI image detector",
    "AI generated image checker",
    "check if image is AI generated",
    "is this image AI generated",
    "AI image detector no signup",
  ],
  imageAlt: "PeoNode free AI image detector",
});

export default function AIImageDetectorLayout({ children }) {
  return children;
}
