# [Astro](https://astro.build) Blog Template

[![Screenshot](screenshot.png)](https://astro-blog-template.netlify.app/)

## 👉 Check out the ✨ [Live Demo](https://astro-blog-template.netlify.app/) ✨

## 👩‍🚀 Getting Started

### Locally

```
npm init astro -- --template Charca/astro-blog-template
```

### On StackBlitz

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/charca/astro-blog-template)

## ✨ Features:

- ✅ Astro 4.0
- ✅ Dark Mode
- ✅ Full Markdown support
- ✅ SEO-friendly setup with canonical URLs and OpenGraph data
- ✅ RSS 2.0 generation
- ✅ Sitemap.xml generation

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```
/
├── public/
│   ├── robots.txt
│   └── favicon.ico
├── src/
│   ├── components/
│   │   └── Tour.astro
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## Editing the wishlist

Edit `src/data/wishlist.md` to update the introduction, sizes, and gift ideas. Add or remove bullet points, use headings to organize categories, and use `[label](URL)` for links. The Other Wishlists buttons are in `src/pages/wishlist.astro`.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command           | Action                                       |
| :---------------- | :------------------------------------------- |
| `npm install`     | Installs dependencies                        |
| `npm run dev`     | Starts local dev server at `localhost:3030`  |
| `npm run build`   | Build your production site to `./dist/`      |
| `npm run preview` | Preview your build locally, before deploying |

## SFTP deployment

GitHub Actions builds and deploys the site on every push to `main`, including merges and direct pushes. The workflow can also be started manually from the Actions tab with `main` selected. Deployments run one at a time; when multiple runs are waiting, GitHub may replace an older pending run with a newer one.

Configure these repository variables under **Settings > Secrets and variables > Actions > Variables**:

| Variable | Value |
| --- | --- |
| `SFTP_HOST` | SFTP server hostname or IPv4 address, without a protocol or port |
| `SFTP_PORT` | SFTP port; defaults to `22` if unset |
| `SFTP_USER` | SFTP account username |
| `SFTP_REMOTE_DIR` | Existing writable directory served by the web server |

The remote directory may be absolute or relative to the SFTP account's starting directory. It must use only letters, numbers, `.`, `_`, `-`, and `/`, with no `..` path components or spaces. Usernames may contain letters, numbers, `.`, `_`, and `-`.

Configure these repository secrets under **Settings > Secrets and variables > Actions > Secrets**:

| Secret | Value |
| --- | --- |
| `SFTP_PRIVATE_KEY` | Complete private key for a dedicated deployment account |
| `SFTP_KEY_PASSPHRASE` | Passphrase for the private key, if it has one |
| `SFTP_KNOWN_HOSTS` | Complete, independently verified SSH `known_hosts` entry for the SFTP server |

Generate a dedicated SSH key pair and authorize its public key for the SFTP account. Keep the private key out of the repository. For a passphrase-protected key, set `SFTP_KEY_PASSPHRASE` to its passphrase; leave it unset for an unencrypted key. Obtain the server's host key and verify its fingerprint through a trusted channel, such as the hosting provider's control panel or an administrator. A key obtained with `ssh-keyscan` is not trustworthy until its fingerprint has been independently verified. For a non-default port, the `known_hosts` entry must use `[hostname]:port`.

The GitHub-hosted runner must be able to reach the server, and the account needs permission to upload and overwrite files in the destination. Test the workflow manually against a temporary web directory before pointing it at production. The workflow uploads the contents of `dist/` without deleting remote files, so removed pages and assets remain until removed separately. Uploads are not atomic, and the existing web server, DNS, and HTTPS configuration are managed separately.

## 👀 Want to learn more?

Feel free to check [Astro's documentation](https://github.com/withastro/astro) or jump into Astro's [Discord server](https://astro.build/chat).
