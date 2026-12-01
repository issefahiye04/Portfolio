// Funktion som hör till action-kroken "swap-image"
function swapImage() {
    console.log('swapImage kördes');
}

// Funktion som hör till action-kroken "filter-posts"
function filterPosts() {
    console.log('filterPosts kördes');
}

// Koppling: action-krok -> funktion
const swapButton = document.querySelector('[data-js-action="swap-image"]');
if (swapButton) {
    swapButton.addEventListener('click', swapImage);
}

const filterButtons = document.querySelectorAll('[data-js-action="filter-posts"]');
filterButtons.forEach(function (button) {
    button.addEventListener('click', filterPosts);
});