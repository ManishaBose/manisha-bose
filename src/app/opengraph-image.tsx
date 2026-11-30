import { ogSize, renderOg } from "@/lib/og";

export const alt = "Manisha Bose — Software Engineer";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "Software engineer",
    title: "Manisha Bose",
    footer: "Backend · AI agents · Full-stack",
  });
}
