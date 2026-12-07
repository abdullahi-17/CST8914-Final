const views = [...document.querySelectorAll("[data-view]")];
const navLinks = document.querySelectorAll("nav a");
const mainContent = document.querySelector("main");
let currentView;

function showView() {
  const hash = window.location.hash;
  const nextView = views.find((view) => hash === "#" + view.id)
    || (hash === "#main-content" && currentView)
    || views[0];

  if (nextView !== currentView) {
    const shouldFocus = currentView || hash;
    currentView = nextView;

    for (const view of views) {
      view.hidden = view !== currentView;
    }
    for (const link of navLinks) {
      if (link.hash === "#" + currentView.id) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    }

    const heading = currentView.querySelector("h1");
    const pageName = currentView.id === "home" ? "Home" : heading.textContent;
    document.title = pageName + " | Community Connect";

    // The focused heading identifies the new view to screen reader users.
    if (shouldFocus && hash !== "#main-content") {
      heading.focus({ preventScroll: true });
      window.scrollTo(0, 0);
      heading.scrollIntoView({ block: "nearest" });
    }
  }

  if (hash === "#main-content") {
    mainContent.focus();
  }
}

document.querySelector(".skip-link").addEventListener("click", (event) => {
  // Skip within the current view without adding a route to browser history.
  event.preventDefault();
  mainContent.focus();
  mainContent.scrollIntoView();
});

window.addEventListener("hashchange", showView);
// Let the browser finish its initial fragment jump before moving focus.
window.addEventListener("load", () => setTimeout(showView, 0), { once: true });
