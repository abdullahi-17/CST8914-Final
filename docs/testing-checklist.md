# Accessibility testing checklist

## SPA navigation and browser history

- [ ] Switch between Home, Programs and Contact using the navigation and the Explore programs link. Each view opens without a full page reload.
- [ ] Open `#home`, `#programs` and `#contact` directly in fresh tabs.
- [ ] Check that each view updates the browser title and marks only its navigation link with `aria-current="page"`.
- [ ] Check that changing views focuses the new heading and hides inactive content from keyboard and screen reader users.
- [ ] Use Back and Forward. Check that the view, title, current link and focus follow browser history.

## Keyboard and page structure

- [ ] Press Tab from the top of the page. Check that the skip link becomes visible, moves focus to main content when activated and leaves the next Tab within that content.
- [ ] Use Tab and Shift+Tab on all three views. Check that all visible controls are reachable in a logical order, focus is easy to see and there are no unintended keyboard traps.
- [ ] Use Enter and Space as appropriate to activate controls. Complete navigation, the FAQ, the dialog, filtering and form entry and validation without a mouse.
- [ ] Check page language, header, navigation, main and footer landmarks, logical heading order, descriptive link and button names, native controls and valid ARIA references.
- [ ] If images are present, check that informative images have meaningful alternative text and decorative images use empty alternative text.

## FAQ accordion

- [ ] Open and close all four FAQs using Enter and Space. Focus stays on the question.
- [ ] Check that `aria-expanded` matches each answer's visibility and `aria-controls` points to the correct answer.
- [ ] Check that the Contact link inside the last answer can be tabbed to when expanded and is skipped when collapsed.

## Program details dialog

- [ ] Open each program's details. Check that the dialog has the matching program name and description.
- [ ] Check that focus moves to Close, Tab and Shift+Tab stay inside the dialog, and background controls cannot be used.
- [ ] Close with Escape and with the Close button. Both methods return focus to the button that opened the dialog.

## Practice inquiry form

- [ ] Check that the form has at least three input types, visible labels for every field, clearly identified required fields and clear instructions.
- [ ] Submit the empty form. Check that the error summary appears, each field has a specific text error and focus moves to the first invalid field.
- [ ] Activate each error summary link with Enter. Check that it focuses the matching field, stays on Contact and disappears from the list when the error is corrected.
- [ ] Check that invalid fields use `aria-invalid` and reference their errors through `aria-describedby`.
- [ ] Submit with an invalid email and other sample values filled in. Check that focus moves to the email field and the other entries are preserved.
- [ ] Correct the errors. Check that the messages and invalid states clear.
- [ ] Submit valid sample data. Check that confirmation appears, the form resets and no form data is sent.

## Program category filter

- [ ] Select All programs (6), Technology (2), Creative skills (1), Career development (2) and Community development (1). Check that each selection shows the matching cards and count without a reload.
- [ ] Change the category using the keyboard. Focus stays on the filter and hidden cards are skipped when tabbing.

## Screen reader with NVDA or an approved equivalent

- [ ] Navigate by landmarks and headings. Check that changing views announces the new heading, the current navigation link is identified and the skip link reaches main content.
- [ ] Check that links, buttons and form controls announce meaningful names and the correct roles and states.
- [ ] Check that the screen reader announces each FAQ's expanded or collapsed state and skips collapsed answers.
- [ ] Check that the screen reader announces filter updates, including switches between categories with the same result count.
- [ ] Check that the screen reader announces the dialog name and description, skips background content and returns to the opening button when the dialog closes.
- [ ] Check that the screen reader announces form labels, required fields, the error alert, the first invalid field and its error, and the success message.

## Accessibility tools

- [ ] Run Axe DevTools on all three views, including an expanded FAQ, filtered results, an open dialog, form errors and form success. Confirm zero reported violations.
- [ ] Run WAVE on all three views and the same interactive states. Confirm zero Errors and zero Contrast Errors.
- [ ] Run Accessibility Insights for Web FastPass on all three views and the same interactive states. Confirm zero failed checks in the applicable automated assessments.
- [ ] Review notices, alerts and manual-review items from all three tools. Explain whether each finding reveals an accessibility barrier.

## Colour contrast

- [ ] Use a colour contrast checker to measure normal text (at least 4.5:1) and large text (at least 3:1) against their backgrounds.
- [ ] Check that applicable control boundaries, meaningful icons and focus indicators reach 3:1 against adjacent colours.
- [ ] Include default, hover, focus, active, selected, expanded and error states in the contrast checks.

## Text resizing, zoom and reflow

- [ ] Test all three views at desktop, tablet and mobile widths, including an expanded FAQ, open dialog and visible form errors.
- [ ] Test all three views at 200% text-only zoom. Check that text wraps and controls, labels and errors stay usable.
- [ ] Test all three views at 400% browser zoom from a viewport around 1280 CSS pixels wide. Check that content and controls remain available and usable.
- [ ] Test all three views at 320 CSS pixels wide. Check for clipping, overlap and horizontal page scrolling, and confirm that the dialog's Close button remains reachable.
