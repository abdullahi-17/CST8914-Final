# CST8914 - Final Project

**Course:** Accessibility in Design
**Professor:** Muna Adan
**Semester:** Fall 2026
**Date:** December 7th, 2026

### Group Members

**Jane Akinyi Odhiambo - 041268593**
**Abdullahi Omer - 040943215**
**Naol Meherete - 041296107**

---

## Overview

Community Connect is a fictional community organization created for the CST8914 Accessible by Design group project. The site introduces its workshops, lets visitors browse program details and provides a practice inquiry form.

[**View the Website Here**](https://abdullahi-17.github.io/CST8914-Final/)

## Group responsibilities

| Member | Name       | Responsibilities                                                                                 |  
| ------ | ---------- | -------------------------------------------------------------------------------------------------|
| 1      |  Abdullahi | HTML structure, navigation, focus, CSS, Inquiry form, FAQ, GitHub Pages and README.              |
| 2      |    Jane    | Accessibility testing, documentation, dialog, Axe, Wave, Keyboard Testing                        |
| 3      |    Naol    | Accessibility testing, documentation, contrast and reflow, Accessibility insights, Screen reader |

## Final readiness checklist

- [ ] Three working SPA views with usable navigation and history
- [ ] Two accessible interactive JavaScript components
- [ ] Working form, accessible validation, and success feedback
- [ ] Accessible dynamic update / announcement
- [ ] Axe: 0 violations; WAVE: 0 Errors and 0 Contrast Errors; Accessibility Insights: 0 failed automated checks
- [ ] Complete keyboard test passed
- [ ] Complete screen reader test passed
- [ ] Text and UI colour contrast passed
- [ ] Zoom/reflow and manual checks passed
- [ ] All group members can run and explain accessibility tests on professor-selected features, including any AI-generated components
- [ ] GitHub, working site, and short testing report ready

## Features and accessibility

- **Home** introduces the organization and includes four FAQs. Each FAQ uses a native button with an expanded or collapsed state.
- **Programs** lists six workshops across four categories. A live status reports the number of matches while focus stays on the filter. A native modal dialog gives details and returns focus to its trigger when dismissed.
- **Contact** has example contact information and a practice inquiry form. Required fields have visible labels. Invalid fields get specific errors, and submission moves focus to the first invalid field or announces success. Entries stay in the browser and are cleared after a successful practice submission.
- Hash links support direct URLs and browser history. The browser title and current navigation link change with the view. A focused heading identifies the new view, and a skip link moves directly to the main content.
- The layout uses responsive grids, a high-contrast palette and visible focus indicators. The site uses no animations.

## Technologies and files

The site uses HTML5, CSS3 and vanilla JavaScript. It runs without a build step, external libraries, a backend or a database.

| File or folder              | Purpose                                                                                        |
| --------------------------- | ---------------------------------------------------------------------------------------------- |
| `index.html`                | Contains all three views, program content, FAQ, form and reusable dialog.                      |
| `css/styles.css`            | Defines the palette, focus styles, layout and responsive rules.                                |
| `js/navigation.js`          | Reads the URL fragment, shows the matching view and manages title, navigation state and focus. |
| `js/components.js`          | Toggles FAQ panels and opens the program dialog with the selected details.                     |
| `js/events.js`              | Applies the selected category and updates the program count.                                   |
| `js/form.js`                | Checks required fields, links errors to controls and displays submission feedback.             |
| `assets/`                   | Reserved for local assets. The current layout uses text and CSS.                               |
| `docs/testing-checklist.md` | Detailed checklist for accessibility testing.                                                  |
| `.gitignore`                | Excludes local system and cache files.                                                         |
