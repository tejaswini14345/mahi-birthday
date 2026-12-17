# Once Upon a Mahi

The latest storybook, ready for GitHub Pages. All code, referenced photos, font files, licenses, and the provided Chinni Chinni Asha looping instrumental are included. No dependencies or build steps. No API keys or hosting configuration are needed.

## Publish on GitHub Pages

1. Create a new GitHub repository (for example, mahi-birthday). For a typical GitHub Free personal account, use a public repository.
2. Extract the ZIP. Upload the extracted contents, not the ZIP itself, into the repository root. Keep index.html, app.js, style.css, assets/, and fonts/ at the same level.
3. Commit the files to main.
4. In Settings > Pages > Build and deployment, choose Deploy from a branch; select main and /(root); Save.
5. Once deployed, use the URL shown in Settings > Pages, typically https://YOUR-USERNAME.github.io/mahi-birthday/ .

See https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Note: GitHub Pages normally publishes publicly, not with private "anyone with link" access control. This site contains personal family photographs and a birthday date; only publish after confirming permission to share those images and the supplied music publicly. The existing noindex meta tag may discourage indexing, but is not a privacy control.

Music starts after tapping the book (or music button), repeats, and can be paused from the music control. Device/browser autoplay restrictions may apply.

## Edit
- index.html: opening cover, page shell, background audio source.
- app.js: chapter copy, photos, galleries, page turns, and music controls.
- style.css: theme and responsive styling.
- assets/: referenced images and the looping audio.
- fonts/: fonts and licenses.
