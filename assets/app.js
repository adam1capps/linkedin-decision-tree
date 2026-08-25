(function () {
    var KEY = 'outreach-ladder-v1';
    var store = {};
    try { store = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { store = {}; }

    var fields = document.querySelectorAll('.mine');
    Array.prototype.forEach.call(fields, function (el) {
      var k = el.getAttribute('data-key');
      if (store[k]) { el.textContent = store[k]; }
      el.addEventListener('input', function () {
        store[k] = el.textContent;
        try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* storage unavailable */ }
      });
    });

    var buttons = document.querySelectorAll('button[data-copy]');
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener('click', function () {
        var src = document.getElementById(btn.getAttribute('data-copy'));
        if (!src) { return; }
        var text = src.textContent;
        var done = function () {
          var was = btn.textContent;
          btn.textContent = 'Copied';
          setTimeout(function () { btn.textContent = was; }, 1400);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () { btn.textContent = 'Select it'; });
        } else {
          btn.textContent = 'Select it';
        }
      });
    });
  })();
