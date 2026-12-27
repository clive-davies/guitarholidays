// Local replacement for the Weebly main.js: submenus without a link, and the image lightbox.

// The onclick attributes of the lightbox links read this variable.
var lightboxLoaded = true;

document.addEventListener('DOMContentLoaded', function () {
  // Menu items without a link: focus opens the desktop submenu, a click opens the mobile submenu.
  document.querySelectorAll('.nav a:not([href])').forEach(function (item) {
    var submenu = item.parentNode.querySelector('.wsite-menu-wrap');
    if (!submenu) return;
    item.tabIndex = 0;
    if (!item.closest('.mobile-nav')) return;
    item.addEventListener('click', function () { submenu.classList.toggle('open'); });
    item.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') submenu.classList.toggle('open');
    });
  });

  var links = document.querySelectorAll('a[rel^="lightbox"]');
  if (!links.length) return;

  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Image');
  box.innerHTML = '<img alt=""><p></p>' +
    '<button type="button" class="prev" aria-label="Previous">&lsaquo;</button>' +
    '<button type="button" class="next" aria-label="Next">&rsaquo;</button>' +
    '<button type="button" class="close" aria-label="Close">&times;</button>';
  document.body.appendChild(box);

  var image = box.querySelector('img');
  var closeButton = box.querySelector('.close');
  var group = [];
  var index = 0;
  var opener = null;
  var touchX = null;

  function show(newIndex) {
    index = (newIndex + group.length) % group.length;
    image.src = group[index].href;
    box.querySelector('p').textContent = group[index].title;
  }

  function close() {
    box.classList.remove('open');
    image.removeAttribute('src');
    opener.focus();
  }

  links.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      opener = link;
      group = Array.prototype.filter.call(links, function (other) {
        return other === link || (link.rel !== 'lightbox' && other.rel === link.rel);
      });
      box.classList.toggle('single', group.length === 1);
      box.classList.add('open');
      show(group.indexOf(link));
      closeButton.focus();
    });
  });

  box.addEventListener('click', function (event) {
    if (event.target.className === 'prev') show(index - 1);
    else if (event.target.className === 'next') show(index + 1);
    else if (event.target !== image) close();
  });

  document.addEventListener('keydown', function (event) {
    if (!box.classList.contains('open')) return;
    if (event.key === 'Escape') close();
    else if (event.key === 'ArrowLeft') show(index - 1);
    else if (event.key === 'ArrowRight') show(index + 1);
  });

  box.addEventListener('touchstart', function (event) { touchX = event.touches[0].clientX; });
  box.addEventListener('touchend', function (event) {
    var distance = event.changedTouches[0].clientX - touchX;
    if (Math.abs(distance) > 50) show(distance > 0 ? index - 1 : index + 1);
  });
});
