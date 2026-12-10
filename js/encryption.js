let plainText = document.querySelector("#plain-text");
let shiftKey = document.querySelector("#shift-key");
let result = document.querySelector("#result");
let encryptBtn = document.querySelector("#encrypt-btn");
let decBtn = document.querySelector("#dec-btn");
let incBtn = document.querySelector("#inc-btn");

incBtn.addEventListener("click", () => {
  shiftKey.value = Number(shiftKey.value || 0) + 1;
});
decBtn.addEventListener("click", () => {
  shiftKey.value = Number(shiftKey.value || 0) - 1;
});

// Normalize any integer shift into the 0-25 range.
function normalizeShift(shift) {
  return ((shift % 26) + 26) % 26;
}

function caesarCipher(text, shift) {
  const key = normalizeShift(shift);
  let output = "";
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const code = char.charCodeAt(0);
    if (char >= "A" && char <= "Z") {
      output += String.fromCharCode(((code - 65 + key) % 26) + 65);
    } else if (char >= "a" && char <= "z") {
      output += String.fromCharCode(((code - 97 + key) % 26) + 97);
    } else {
      output += char;
    }
  }
  return output;
}

encryptBtn.addEventListener("click", () => {
  const key = Number(shiftKey.value);
  if (!Number.isInteger(key)) {
    result.value = "Please enter a whole number as the shift key.";
    return;
  }
  result.value = caesarCipher(plainText.value, key);
});
