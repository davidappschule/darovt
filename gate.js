/* Einfache Passwort-Sperre, solange die Seite noch nicht öffentlich ist.
   Hinweis: Das ist nur ein Vorhang gegen zufällige Besucher, kein echter Schutz. */
(function () {
  var H = "abf098a7b15a4674863ffece62c4355b05e915a257c83d877737199aaaa5450f", K = "darovt_zugang";
  try { if (localStorage.getItem(K) === H) return; } catch (e) {}
  document.documentElement.className += " gate";
  function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join(""); }
  document.addEventListener("DOMContentLoaded", function () {
    var box = document.createElement("div");
    box.className = "gatebox";
    box.innerHTML = '<form><span class="logo">Da<span>Ro</span> VT</span><p>Diese Seite ist noch nicht öffentlich.</p>' +
      '<input type="password" placeholder="Passwort" autocomplete="current-password" aria-label="Passwort" required>' +
      '<button class="btn gold" type="submit">Öffnen</button><div class="err" role="alert"></div></form>';
    document.body.appendChild(box);
    var f = box.querySelector("form"), inp = box.querySelector("input"), err = box.querySelector(".err");
    inp.focus();
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      crypto.subtle.digest("SHA-256", new TextEncoder().encode(inp.value)).then(function (d) {
        if (hex(d) === H) {
          try { localStorage.setItem(K, H); } catch (e) {}
          box.remove();
          document.documentElement.className = document.documentElement.className.replace(" gate", "");
        } else { err.textContent = "Passwort falsch"; inp.select(); }
      });
    });
  });
})();
