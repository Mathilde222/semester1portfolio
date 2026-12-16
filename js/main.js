document.querySelectorAll('.main-nav a,.hero-nav a').forEach(a => {
    if (a.getAttribute('href') === location.pathname.split('/').pop()) a.setAttribute('aria-current', 'page')
});
