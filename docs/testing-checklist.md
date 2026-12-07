# Accessibility testing checklist

## SPA navigation and browser history

- [ ] Switch between Home, Programs and Contact using the navigation and the Explore programs link. Each view opens without a full page reload.
- [ ] Open `#home`, `#programs` and `#contact` directly in fresh tabs.
- [ ] Check that each view updates the browser title and marks only its navigation link with `aria-current="page"`.
- [ ] Check that changing views focuses the new heading and hides inactive content from keyboard and screen reader users.
- [ ] Use Back and Forward. Check that the view, title, current link and focus follow browser history.
- [ ] Use Back to leave Programs while a dialog is open. Check that the dialog closes and focus moves to the destination heading.

## Keyboard and page structure

- [ ] Press Tab from the top of the page. Check that the skip link becomes visible, moves focus to main content when activated and leaves the next Tab within that content.
- [ ] Use Tab and Shift+Tab on all three views. Check that all visible controls are reachable in a logical order, focus is easy to see and there are no unintended keyboard traps.
- [ ] Check page language, landmarks, heading order, descriptive control names, visible form labels and unique IDs with valid ARIA references.

## FAQ accordion

- [ ] Open and close all four FAQs using Enter and Space. Focus stays on the question.
- [ ] Check that `aria-expanded` matches each answer's visibility and `aria-controls` points to the correct answer.
- [ ] Check that the Contact link inside the last answer can be tabbed to when expanded and is skipped when collapsed.

## Program details dialog

- [ ] Open each program's details. Check that the dialog has the matching program name and description.
- [ ] Check that focus moves to Close, Tab and Shift+Tab stay inside the dialog, and background controls cannot be used.
- [ ] Close with Escape and with the Close button. Both methods return focus to the button that opened the dialog.

## Practice inquiry form

- [ ] Check that all fields have visible labels, required-field instructions are clear and the practice notice explains that entries stay in the browser.
- [ ] Submit the empty form. Check that the error summary appears, each field has a specific text error and focus moves to the first invalid field.
- [ ] Check that invalid fields use `aria-invalid` and reference their errors through `aria-describedby`.
- [ ] Submit with an invalid email and other sample values filled in. Check that focus moves to the email field and the other entries are preserved.
- [ ] Correct the errors. Check that the messages and invalid states clear.
- [ ] Submit valid sample data. Check that confirmation appears, the form resets and no form data is sent.

## Program category filter

- [ ] Select All programs (6), Technology (2), Creative skills (1), Career development (2) and Community development (1). Check that each selection shows the matching cards and count without a reload.
- [ ] Change the category using the keyboard. Focus stays on the filter and hidden cards are skipped when tabbing.
- [ ] Temporarily give a category option an unmatched value in DevTools and select it. Check for a clear empty-results message, then reload to restore the option.

## NVDA screen reader

- [ ] Check that NVDA identifies the active view heading and current navigation link, and that the skip link reaches the main landmark.
- [ ] Check that NVDA announces each FAQ's expanded or collapsed state and skips collapsed answers.
- [ ] Check that NVDA announces filter updates, including switches between categories with the same result count.
- [ ] Check that NVDA announces the dialog name and description, skips background content and returns to the opening button when the dialog closes.
- [ ] Check that NVDA announces form labels, required fields, the error alert, the first invalid field and its error, and the success message.

## Accessibility tools

- [ ] Run Axe DevTools on all three views, including an expanded FAQ, filtered results, an open dialog, form errors and form success. Target zero violations.
- [ ] Run WAVE on all three views and the same interactive states. Target zero errors and zero contrast errors. Review any alerts.
- [ ] Run Accessibility Insights for Web FastPass on all three views and the same interactive states. Target zero applicable failed automated checks.
- [ ] Run the Accessibility Insights Tab stops check on each view and with the dialog open.

## Colour contrast

- [ ] Check that normal text reaches 4.5:1 and large text reaches 3:1 against their backgrounds.
- [ ] Check that applicable control boundaries, meaningful icons and focus indicators reach 3:1 against adjacent colours.
- [ ] Include default, hover, focus, active, selected, expanded and error states in the contrast checks.

## Text resizing, zoom and reflow

- [ ] Test all three views at desktop, tablet and mobile widths, including an expanded FAQ, open dialog and visible form errors.
- [ ] Test all three views at 200% text-only zoom. Check that text wraps and controls, labels and errors stay usable.
- [ ] Test all three views at 400% browser zoom from a viewport around 1280 CSS pixels wide.
- [ ] Test all three views at 320 CSS pixels wide. Check for clipping, overlap and horizontal page scrolling, and confirm that the dialog's Close button remains reachable.
