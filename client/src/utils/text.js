// src/utils/text.js
export function truncateText(text = "", maxLength = 100) {
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength).trimEnd()}...`;
  }
  
  export function appendUniqueKeyword(currentInput, tag) {
    const words = currentInput
      .trim()
      .split(/\s+/)
      .filter(Boolean);
  
    if (words.includes(tag)) {
      return currentInput;
    }
  
    return [...words, tag].join(" ");
  }
  