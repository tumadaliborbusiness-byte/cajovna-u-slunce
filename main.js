{
  // otevírací doba, index 0 = neděle
  const hrs = [[14, 20], [14, 21], [14, 21], [14, 21], [14, 21], [14, 22], [14, 22]];
  const names = ["Neděle", "Pondělí", "Úterý", "Středa", "Čtvrtek", "Pátek", "Sobota"];
  const order = [1, 2, 3, 4, 5, 6, 0];
  const now = new Date();
  const d = now.getDay();

  for (const tb of document.querySelectorAll(".hours-full")) {
    tb.innerHTML = order.map(i =>
      `<tr${i === d ? ' class="today"' : ""}><td>${names[i]}</td><td>${hrs[i][0]}:00 – ${hrs[i][1]}:00</td></tr>`).join("");
  }
  for (const tb of document.querySelectorAll(".hours-short")) {
    tb.innerHTML =
      `<tr><td>Po – Čt</td><td>14 – 21</td></tr>` +
      `<tr><td>Pá – So</td><td>14 – 22</td></tr>` +
      `<tr><td>Neděle</td><td>14 – 20</td></tr>`;
  }

  const t = document.getElementById("nowt");
  const dot = document.getElementById("dot");
  if (t && dot) {
    const h = now.getHours() + now.getMinutes() / 60;
    const [o, c] = hrs[d];
    if (h >= o && h < c) {
      t.textContent = `Teď máme otevřeno, dnes do ${c}:00`;
    } else if (h < o) {
      t.textContent = `Dnes otevíráme ve ${o}:00`;
      dot.classList.add("off");
    } else {
      t.textContent = `Teď je zavřeno, zítra otevíráme ve ${hrs[(d + 1) % 7][0]}:00`;
      dot.classList.add("off");
    }
  }

  const b = document.getElementById("burger");
  const m = document.getElementById("menu");
  if (b && m) {
    b.addEventListener("click", () => {
      const open = m.classList.toggle("open");
      b.setAttribute("aria-expanded", open);
      b.textContent = open ? "Zavřít" : "Menu";
    });
  }
}
