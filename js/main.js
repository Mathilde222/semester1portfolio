document.querySelectorAll('.main-nav a,.hero-nav a').forEach(a => {
    if (a.getAttribute('href') === location.pathname.split('/').pop()) a.setAttribute('aria-current', 'page')
});
const dialog = document.querySelector('#project-dialog');
if (dialog) {
    let trigger;
    document.querySelectorAll('.project-open').forEach(button => button.addEventListener('click', () => {
        trigger = button;
        const article = button.closest('article');
        const img = article.querySelector('img');
        dialog.querySelector('#dialog-title').textContent = article.querySelector('h2').textContent;
        const large = dialog.querySelector('#dialog-image');
        large.src = img.src;
        large.alt = img.alt;
        dialog.querySelector('#dialog-description').textContent = article.querySelector('.project-description p').textContent;
        dialog.showModal()
    }));
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => {
        if (e.target === dialog) dialog.close()
    });
    dialog.addEventListener('close', () => trigger?.focus())
}