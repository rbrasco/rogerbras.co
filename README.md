## Personal CV page
[rogerbras.co](https://rogerbras.co)

It pretends to be a window of a code editor. Where every .yml file displays information in a nice way.

Inspired by [Visual Studio Code](https://code.visualstudio.com/) and [Dracula's Theme colors](https://draculatheme.com/). 

Completely done with [React](https://react.dev/).

## Development
Requires Node.js 26 (see `.nvmrc`).

```bash
npm ci
npm run dev      # dev server at http://localhost:5173
npm run lint     # ESLint
npm test         # Vitest
npm run build    # production build in ./build
npm run preview  # serve the production build
```

Every push to `master` is built and deployed to GitHub Pages by `.github/workflows/deploy.yml`.

## Disclaimer
I am immensely proud of the code for my personal webpage, despite its imperfections. It represents a significant achievement for me, as I managed to complete it in less than a month while juggling the demands of my final exams for my mathematics Bachelor's degree. These exams were incredibly challenging, each lasting a grueling five hours. Despite the intense pressure and limited time available, I poured my heart and soul into this project. It serves as a testament to my dedication, perseverance, and ability to manage my time effectively. While it may not be the most flawless code, it stands as a tangible manifestation of my determination and commitment to pursuing my passions even in the face of adversity.
