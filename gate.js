/* Einfache Passwort-Sperre, solange die Seite noch nicht öffentlich ist.
   Hinweis: Das ist nur ein Vorhang gegen zufällige Besucher, kein echter Schutz. */
(function () {
  var H = "abf098a7b15a4674863ffece62c4355b05e915a257c83d877737199aaaa5450f", K = "darovt_zugang";
  try { if (localStorage.getItem(K) === H) return; } catch (e) {}
  document.documentElement.className += " gate";
  // Eigene Stile, damit die Sperre auch mit einer alten style.css aus dem Zwischenspeicher funktioniert
  var st = document.createElement("style");
  st.textContent = "html.gate body>*:not(.gatebox){display:none!important}" +
    ".gatebox{min-height:100vh;display:grid;place-items:center;padding:24px;background:#fbf8f3;color:#24211c;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif}" +
    ".gatebox form{width:100%;max-width:340px}" +
    ".gatebox .logo{font-weight:800;font-size:30px;letter-spacing:-.02em;display:block;margin-bottom:6px}.gatebox .logo span{color:#c48a1e}" +
    ".gatebox p{color:#575148;font-size:16px;margin:0 0 22px}" +
    ".gatebox input{box-sizing:border-box;width:100%;font:inherit;font-size:17px;padding:12px 14px;border:1px solid #e4dccf;border-radius:8px;background:#fff;color:#24211c}" +
    ".gatebox button{box-sizing:border-box;width:100%;margin-top:10px;cursor:pointer;font:inherit;font-size:16px;font-weight:600;padding:12px 20px;border-radius:8px;border:1px solid #c48a1e;background:#c48a1e;color:#1f1709}" +
    ".gatebox .err{color:#b3261e;font-size:15px;min-height:22px;margin-top:8px}";
  document.head.appendChild(st);
  function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join(""); }
  document.addEventListener("DOMContentLoaded", function () {
    var box = document.createElement("div");
    box.className = "gatebox";
    box.innerHTML = '<form><span class="logo">Da<span>Ro</span> VT</span><p>Diese Seite ist noch nicht öffentlich.</p>' +
      '<input type="password" placeholder="Passwort" autocomplete="current-password" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Passwort" required>' +
      '<button class="btn gold" type="submit">Öffnen</button><div class="err" role="alert"></div></form>';
    document.body.appendChild(box);
    var f = box.querySelector("form"), inp = box.querySelector("input"), err = box.querySelector(".err");
    inp.focus();
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      crypto.subtle.digest("SHA-256", new TextEncoder().encode(inp.value.trim())).then(function (d) {
        if (hex(d) === H) {
          try { localStorage.setItem(K, H); } catch (e) {}
          box.remove();
          document.documentElement.className = document.documentElement.className.replace(" gate", "");
        } else { err.textContent = "Passwort falsch"; inp.select(); }
      });
    });
  });
})();
