import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import katex from 'katex'

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}


export function renderMath(text){
    try {
    return katex.renderToString(text, {
      throwOnError: false,
      displayMode: false, // true jika ingin di tengah
    });
  } catch (e) {
    return text;
  }

}