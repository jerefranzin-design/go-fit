(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const link = (a, t) => { a.href = `https://wa.me/5515981616210?text=${encodeURIComponent(t)}`; a.target = "_blank"; a.rel = "noopener"; };
  $$("[data-wa]").forEach((a) => link(a, "Olá! Vim pelo site e quero conhecer a Go Fit."));
  $$("[data-mod]").forEach((a) => link(a, `Olá! Vim pelo site e quero saber os horários de ${a.dataset.mod}.`));
  $("[data-year]").textContent = new Date().getFullYear();
  setTimeout(() => document.body.classList.add("ready"), 100);
  const nav = $(".nav"), bg = $(".nav__burger"), menu = (o) => { nav.classList.toggle("open", o); bg.setAttribute("aria-expanded", o); };
  bg.onclick = () => menu(!nav.classList.contains("open"));
  $$(".nav__mobile a").forEach((a) => a.addEventListener("click", () => menu(false)));
  const raias = $(".raias"); let q = false;
  const sc = () => { q = false; nav.classList.toggle("solid", scrollY > innerHeight * 0.4); if (!reduce) raias.style.setProperty("--rx", (scrollY * -0.25).toFixed(1) + "px"); };
  addEventListener("scroll", () => { if (!q) { q = true; requestAnimationFrame(sc); } }, { passive: true }); sc();
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add("in"); $$("[data-count]", e.target).forEach(count); }), { threshold: 0.2 });
  $$(".rv").forEach((el) => { const i = [...el.parentElement.children].filter((x) => x.classList.contains("rv")).indexOf(el); el.style.setProperty("--dl", i * 0.08 + "s"); io.observe(el); });
  $$(".raia").forEach((el) => io.observe(el));
  function count(el) {
    if (reduce) return;
    const to = +el.dataset.count, d = +(el.dataset.dec || 0), t0 = performance.now();
    const go = (t) => { const p = Math.min(1, Math.max(0, (t - t0) / 1300)); el.textContent = (to * (1 - (1 - p) ** 4)).toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d }); if (p < 1) requestAnimationFrame(go); };
    requestAnimationFrame(go);
  }
  // Relógio de piscina com a hora de Sorocaba e "aberta agora"
  const fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
  const S = [null, [5, 23], [5, 23], [5, 23], [5, 23], [5, 23], [8, 16]], N = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const rot = (s, a) => $(s).setAttribute("transform", `rotate(${a} 200 200)`);
  function clock() {
    const p = Object.fromEntries(fmt.formatToParts(new Date()).map((v) => [v.type, v.value])), h = +p.hour, m = +p.minute, s = +p.second, d = N.indexOf(p.weekday), t = h + m / 60, o = S[d];
    rot("[data-s]", s * 6); rot("[data-m]", m * 6 + s / 10); rot("[data-h]", (h % 12) * 30 + m / 2);
    const on = !!o && t >= o[0] && t < o[1], n = (d + 1) % 7;
    $("[data-status]").textContent = on ? `Aberta agora, até as ${o[1]}h` : o && t < o[0] ? `Fechada agora, abre hoje às ${o[0]}h` : S[n] ? `Fechada agora, abre amanhã às ${S[n][0]}h` : "Fechada agora, abre segunda às 5h";
    $(".hor__s").classList.toggle("on", on);
    $$("[data-g]").forEach((e) => e.classList.toggle("hoje", e.dataset.g === (d > 0 && d < 6 ? "s" : String(d))));
  }
  clock(); setInterval(clock, 1000);
})();
