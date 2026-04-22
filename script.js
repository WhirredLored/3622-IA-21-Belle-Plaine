const pages = [...document.querySelectorAll('.page')];
const links = [...document.querySelectorAll('nav a')];

function resolveRoute() {
  const route = location.hash.replace('#', '') || '/home';
  const known = pages.some((page) => page.dataset.page === route) ? route : '/home';

  pages.forEach((page) => {
    page.classList.toggle('active', page.dataset.page === known);
  });

  links.forEach((link) => {
    link.classList.toggle('active', link.dataset.route === known);
  });
}

window.addEventListener('hashchange', resolveRoute);
resolveRoute();

const loginForm = document.querySelector('#login-form');
const roleSelect = document.querySelector('#role-select');

if (loginForm && roleSelect) {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const routeMap = {
      owner: '/dashboard-owner',
      admin: '/dashboard-admin',
      reception: '/dashboard-reception',
    };

    location.hash = routeMap[roleSelect.value] || '/dashboard-owner';
  });
}
