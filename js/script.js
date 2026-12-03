// Funktion som hör till action-kroken "swap-image"
// DATA: data-image och data-alt på knappen. TARGET: data-js-target="profile-image"
function swapImage(button) {
    const image = document.querySelector('[data-js-target="profile-image"]');
    console.log('swapImage kördes', button.dataset.image, button.dataset.alt, image);
}

// Funktion som hör till action-kroken "filter-posts"
// DATA: data-category på knappen. TARGET: data-js-target="posts-list"
function filterPosts(button) {
    const postsList = document.querySelector('[data-js-target="posts-list"]');
    console.log('filterPosts kördes', button.dataset.category, postsList);
}

// Koppling: action-krok -> funktion (samma namn som i data-js-action)
const actions = {
    'swap-image': swapImage,
    'filter-posts': filterPosts
};

// En lyssnare för hela sidan: hittar knappen med data-js-action och kör rätt funktion
document.addEventListener('click', function (event) {
    const button = event.target.closest('[data-js-action]');
    if (!button) return;
    const actionName = button.dataset.jsAction;
    actions[actionName](button);
});