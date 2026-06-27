/* Hamburger slide-in menu + dropdown behaviour.
   Only the "Student Portal" item expands, and inside it only "Result" links out. */
(function () {
  function $(s, r) { return (r || document).querySelector(s); }

  var openBtn  = $('#openMenu');
  var closeBtn = $('#closeMenu');
  var menu     = $('#sideMenu');
  var overlay  = $('#menuOverlay');

  function openMenu()  { menu.classList.add('open'); overlay.classList.add('open'); }
  function closeMenu() { menu.classList.remove('open'); overlay.classList.remove('open'); }

  if (openBtn)  openBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (overlay)  overlay.addEventListener('click', closeMenu);

  /* Expand / collapse the items that have a sub-menu.
     In this learning clone only "Student Portal" actually has working children. */
  var rows = document.querySelectorAll('.menu-list > li > .menu-row[data-toggle]');
  rows.forEach(function (row) {
    row.addEventListener('click', function () {
      var li = row.parentElement;
      // close the others
      document.querySelectorAll('.menu-list > li.expanded').forEach(function (other) {
        if (other !== li) other.classList.remove('expanded');
      });
      li.classList.toggle('expanded');
    });
  });
})();
