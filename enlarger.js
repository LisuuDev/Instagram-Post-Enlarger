const mainContentEl = '[role="main"] > div:first-child > div:first-child';

function removeInlineStyles() {
    if (window.location.pathname.startsWith('/p/')) {
        const element = document.querySelector(mainContentEl);
        if (element) {
            element.removeAttribute('style');
        }
    }
}

removeInlineStyles();

// This is required for Single-Page Applications
const observer = new MutationObserver(removeInlineStyles);

observer.observe(document.body, {
    childList: true,
    subtree: true
});
