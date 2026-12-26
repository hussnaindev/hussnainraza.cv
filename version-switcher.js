/* Lets you compare the site designs on the live domain.
   Browsers cache this file for hours: when you change it, raise the ?v= number in each page.
   When you have picked one: delete this file, its <script> tag in each page,
   and the pages you no longer need. The chosen design must be index.html. */
(() => {
  const versions = [['./', 'Laptop'], ['shelf.html', 'Shelf'], ['big-name.html', 'Big name'], ['particles.html', 'Particles'], ['mono.html', 'Mono'], ['film.html', 'Film']];
  const page = location.pathname.split('/').pop().replace(/\.html$/, '');
  const current = Math.max(0, versions.findIndex(([href]) => href.replace('.html', '') === page));
  const host = document.createElement('div');
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    nav{position:fixed;z-index:60;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:2px;padding:4px;border-radius:99px;background:#101012;box-shadow:0 0 0 1px rgba(255,255,255,.22),0 8px 26px rgba(0,0,0,.3);font:500 14px/1 system-ui,sans-serif}
    a,button{display:flex;align-items:center;justify-content:center;min-height:36px;padding:0 14px;border:0;border-radius:99px;background:none;color:#e8e8ea;font:inherit;text-decoration:none;white-space:nowrap;cursor:pointer}
    a:hover{background:#2c2c31}a[aria-current]{background:#fff;color:#101012}
    a:focus-visible,button:focus-visible{outline:2px solid #fff;outline-offset:2px}
    button{display:none}
    @media(max-width:820px){
      nav{left:auto;right:0;bottom:auto;top:50%;transform:translateY(-50%);flex-direction:column;border-radius:14px 0 0 14px}
      a,button{min-height:44px;border-radius:10px}button{display:flex;min-width:40px;padding:0 8px}
      nav:not(.open) a{display:none}
    }
  </style><nav aria-label="Design version"><button type="button" aria-expanded="false" aria-label="Switch design version">${current + 1}/${versions.length}</button>${versions.map(([href, name], i) => `<a href="${href}"${i === current ? ' aria-current="page"' : ''}>${name}</a>`).join('')}</nav>`;
  const nav = root.querySelector('nav'), button = root.querySelector('button');
  const toggle = open => { nav.classList.toggle('open', open); button.setAttribute('aria-expanded', open); };
  button.addEventListener('click', () => toggle(!nav.classList.contains('open')));
  document.addEventListener('click', e => { if (e.target !== host) toggle(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  document.body.append(host);
})();
