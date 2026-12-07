# Community Connect

Community Connect is a fictional community organization created for the CST8914 Accessible by Design group project. The site introduces its workshops, lets visitors browse program details and provides a practice inquiry form.

## Features and accessibility

- **Home** introduces the organization and includes four FAQs. Each FAQ uses a native button with an expanded or collapsed state.
- **Programs** lists six workshops across four categories. A live status reports the number of matches while focus stays on the filter. A native modal dialog gives details and returns focus to its trigger when dismissed.
- **Contact** has example contact information and a practice inquiry form. Required fields have visible labels. Invalid fields get specific errors, and submission moves focus to the first invalid field or announces success. Entries stay in the browser and are cleared after a successful practice submission.
- Hash links support direct URLs and browser history. The browser title and current navigation link change with the view. A focused heading identifies the new view, and a skip link moves directly to the main content.
- The layout uses responsive grids, a high-contrast palette and visible focus indicators. The site uses no animations.

## Technologies and files

The site uses HTML5, CSS3 and vanilla JavaScript. It runs without a build step, external libraries, a backend or a database.

| File or folder | Purpose |
| --- | --- |
| `index.html` | Contains all three views, program content, FAQ, form and reusable dialog. |
| `css/styles.css` | Defines the palette, focus styles, layout and responsive rules. |
| `js/navigation.js` | Reads the URL fragment, shows the matching view and manages title, navigation state and focus. |
| `js/components.js` | Toggles FAQ panels and opens the program dialog with the selected details. |
| `js/events.js` | Applies the selected category and updates the program count. |
| `js/form.js` | Checks required fields, links errors to controls and displays submission feedback. |
| `assets/` | Reserved for local assets. The current layout uses text and CSS. |
| `docs/testing-checklist.md` | Steps and blank result fields for manual accessibility testing. |
| `.gitignore` | Excludes local system and cache files. |

## Run locally

From the repository root, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/` in a current browser. Try `/#programs` and `/#contact` to open those views directly. Press Ctrl+C in the terminal to stop the server.

## Deploy to GitHub Pages

1. Commit the project files and push them to the group's GitHub repository.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/(root)**, then save.
4. Open the published URL shown under Pages. Test Home, `#programs` and `#contact` directly and confirm that the styles and interactions load.

The relative CSS and JavaScript paths work when GitHub Pages serves the site under the repository name. [GitHub Pages publishing source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

**Published website URL** — _Add the GitHub Pages URL after deployment._

## Group responsibilities

| Member | Name | Responsibilities |
| --- | --- | --- |
| 1 | _Add name_ | HTML structure, navigation and focus, CSS, contrast and reflow. |
| 2 | _Add name_ | FAQ, dialog, program filtering, GitHub Pages and README. |
| 3 | _Add name_ | Inquiry form, validation feedback and accessibility testing documentation. |

## Accessibility testing

Use the [testing checklist](docs/testing-checklist.md) on all three views and the interactive states listed there. Use sample form data. Record the browser and tool versions, what you observed and any issues. Use the results for the group report and live demonstration. The checklist uses WCAG 2.2 criteria for contrast, resizing and reflow. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
