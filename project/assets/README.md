# Icon assets

No icon SVGs were attached to this project. The stated stack uses **Lucide React** (`lucide-react` npm package). Since no codebase was available to copy from, this design system links the Lucide web font/CDN build for specimen and UI-kit previews:

```html
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>
```

or, in a real React app, `import { Lock, Sprout, Package } from 'lucide-react'`.

If you have the app's actual `node_modules/lucide-react` or a specific icon subset, attach it and this system should switch to locally-vendored SVGs.
