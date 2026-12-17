# EwanDev

My Portfolio

Built with [Vite](https://vite.dev), React and TypeScript. Requires Node 22 or later.

## Develop

```
yarn
yarn start
```

The dev server runs at http://localhost:8080 with hot reloading.

## Build

```
yarn build
yarn preview
```

`yarn build` type-checks and writes the static site to `dist/`. `yarn preview` serves that build locally.

## Docker

Builds the site and serves it with nginx:

```
docker build . -t ewandev:latest
docker run --rm -p 8080:80 ewandev:latest
```
