const menu = [
  {
    etiqueta: 'Inicio',
    url: '#'
  },
  {
    etiqueta: 'About',
    url: '#',
    submenu: [
      { etiqueta: 'Equipo', url: '#' },
      { etiqueta: 'Historia', url: '#' }
    ]
  },
  {
    etiqueta: 'Contact',
    url: '#'
  }
];

const nav = document.querySelector('nav');

if (nav) {
  nav.innerHTML = `
    <ul class="menu">
      ${menu.map(item => `
        <li class="${item.submenu ? 'tiene-submenu' : ''}">
          <a href="${item.url}">${item.etiqueta}</a>
          ${item.submenu ? `
            <ul class="submenu">
              ${item.submenu.map(sub => `
                <li><a href="${sub.url}">${sub.etiqueta}</a></li>
              `).join('')}
            </ul>
          ` : ''}
        </li>
      `).join('')}
    </ul>
  `;
}