/* "View Course Results" form logic.
   The result is only shown for the one valid ID + DOB combination. */
(function () {
  var VALID_ID  = '0182420012101056';
  var VALID_DOB = ['2002-02-01', '2002/02/01', '2002.02.01']; // accept common separators

  var form = document.getElementById('resultForm');
  var idIn = document.getElementById('studentId');
  var dob  = document.getElementById('dob');
  var err  = document.getElementById('formError');
  var box  = document.getElementById('turnstile');
  var checked = false;

  // fake Cloudflare "verify you are human" checkbox
  if (box) {
    box.addEventListener('click', function () {
      checked = !checked;
      box.classList.toggle('checked', checked);
    });
  }

  function normDob(v) { return v.trim().replace(/\s+/g, ''); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    err.textContent = '';

    var id = idIn.value.trim();
    var d  = normDob(dob.value);

    if (!checked) { err.textContent = 'Please verify you are human.'; return; }
    if (!id || !d) { err.textContent = 'Please fill in both fields.'; return; }

    if (id === VALID_ID && VALID_DOB.indexOf(d) !== -1) {
      // store who we are (so result page could greet by id) then go.
      // sessionStorage can throw on the file:// protocol, so never let it block navigation.
      try { sessionStorage.setItem('lu_student', id); } catch (e) {}
      window.location.href = 'result.html';
    } else {
      err.textContent = 'No result found for the given Student ID and Date of Birth.';
    }
  });
})();
