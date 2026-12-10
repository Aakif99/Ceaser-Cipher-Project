# Caesar Cipher Project

A small web app that encrypts and decrypts text with the Caesar cipher, built with plain HTML, CSS, and JavaScript by [Aakif Salim](https://github.com/Aakif99).

> Note: the repository name still uses the original "Ceaser" spelling; the project itself is the **Caesar** cipher.

## Features

- Encrypt plain text with a custom shift key
- Decrypt cipher text with the same shift key
- Works with uppercase and lowercase letters; spaces, punctuation, and numbers are left unchanged
- Shift values are normalized, so any integer key works (for example, 29 behaves like 3)
- Responsive layout with a mobile menu
- Project documentation included as a PDF

## How to run

No build step or dependencies. Either:

1. Open `index.html` in a browser, or
2. Serve the folder with any static server, for example:

   ```bash
   npx serve .
   ```

Then use the **Encryption** and **Decryption** pages from the navigation bar.

## Project structure

```
index.html                  Home page explaining the Caesar cipher
page/encryption.html        Encryption tool
page/decryption.html        Decryption tool
page/documentation.html     Embedded project documentation (PDF)
css/style.css               Styles for all pages
js/app.js                   Mobile menu behaviour
js/encryption.js            Encryption logic
js/decryption.js            Decryption logic
assets/                     Background image and menu icon
docs/documentation.pdf      Project documentation
```

## How it works

Each letter is shifted by the chosen key within the alphabet. With a shift of 3, `A` becomes `D`, `B` becomes `E`, and so on. Decryption shifts in the opposite direction with the same key.
