// src/components/MathRenderer.jsx
import { onMount } from "solid-js";
import katex from "katex";

export const MathRenderer = (props) => {
  let container;

  onMount(() => {
    if (container) {
      // Bersihkan teks "$" agar tidak dobel
      const cleanText = props.text
        .replace(/\$\$/g, "") // hapus $$...$$
        .replace(/\$/g, "");  // hapus $...$

      katex.render(cleanText, container, {
        throwOnError: false,
        displayMode: true,
      });
    }
  });

  return <div ref={container}></div>;
};
