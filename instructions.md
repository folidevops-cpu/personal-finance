# Project Setup Instructions

## 1. Install Dependencies

```bash
npm install
```

## 2. Install Tailwind CSS and Vite Plugin

```bash
npm install tailwindcss @tailwindcss/vite
```

## 3. Configure Tailwind CSS

- Add the `@tailwindcss/vite` plugin to your `vite.config.ts`:

```ts
import tailwindcss from '@tailwindcss/vite';
// ...existing code...
export default defineConfig({
  plugins: [
    // ...other plugins...
    tailwindcss(),
  ],
  // ...existing config...
});
```

- Create or update your CSS file (e.g., `src/index.css`):

```css
@import 'tailwindcss';
```

## 4. Import CSS in your main entry file

In `src/main.ts`:

```ts
import './index.css';
```

## 5. Run the Development Server

```bash
npm run dev
```

Open the local URL shown in the terminal (e.g., http://localhost:5173) to view your app.

---

For more details, see the [Tailwind CSS Vite Installation Guide](https://tailwindcss.com/docs/installation/using-vite).
