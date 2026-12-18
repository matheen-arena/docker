# docker

**Docker cheat sheet**, served at **https://docker.matheenaiops.com**.

A searchable reference of Docker commands, grouped into categories (Basics, Images, Build, Run, Manage containers, Inspect & debug, Docker Compose, Networks, Volumes, Registries & ECR, Security & scanning, Clean up and Dockerfile instructions).

- **Hover** a command (or tap it on a phone) to see what it does.
- **Copy** copies the command. Replace `<placeholders>` with your own values.
- **Search** with the box at the top (press `/`). `?q=logs` in the URL pre-fills it.
- The **side menu** jumps to a category and highlights the one you're reading.
- Light and dark mode follow your system, or use the moon button.
- The top-left logo and the browser-tab icon are the tool's official logo (`logo.svg`).

Covers the Docker CLI with Compose v2 (`docker compose`) and BuildKit / buildx.

## Editing

All commands live in `commands.js`. Each category is:

```js
{ id: "category-id", name: "Category name", intro: "optional one-line note", cmds: [
  { c: "docker logs -f <container>", t: "Follow live logs", d: "What it does, shown on hover. `code` in backticks is formatted." }
] }
```

Plain HTML, CSS and JavaScript with no build step. Preview locally with `python3 -m http.server` and open http://localhost:8000.

## Hosting (GitHub Pages + subdomain)

1. **Settings → Pages**: *Deploy from a branch*, branch `main`, folder `/ (root)`.
2. The `CNAME` file already contains `docker.matheenaiops.com`.
3. At your DNS provider, add a **CNAME** record: name `docker`, value `matheen-arena.github.io`.
4. Back in **Settings → Pages**, tick **Enforce HTTPS** once the certificate is issued (can take up to an hour).
