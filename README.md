# pastey-front

Next.js and Tailwind CSS frontend for the [pastey](https://github.com/jukefr/pastey) paste service, with Prism.js syntax highlighting.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
[![License](https://img.shields.io/badge/license-AGPL--3.0-blue?style=flat-square)](https://github.com/jukefr/pastey-front/blob/main/LICENSE)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-Support-FF5E5B?style=flat-square&logo=ko-fi&logoColor=white)](https://ko-fi.com/cmoswipe)

## Pages

- `/` home and paste creation form
- `/login` and `/signup` user authentication
- `/paste/[id]` syntax-highlighted paste viewer

## Run locally

Requires Node.js and a running instance of [pastey](https://github.com/jukefr/pastey).

```bash
git clone https://github.com/jukefr/pastey-front.git
cd pastey-front
npm install
npm run dev
```

Build and run for production with `npm run build` and `npm run start`, or build the included `Dockerfile`.

## License

AGPL-3.0-or-later. See [LICENSE](./LICENSE).
