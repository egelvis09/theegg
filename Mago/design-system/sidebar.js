(function (global) {
  const MAGO_ICONS = {
    empresa: "M4 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17M14 9h5a1 1 0 0 1 1 1v11M3 21h18M8 7h2M8 11h2M8 15h2",
    eventos: "M3 3v16a2 2 0 0 0 2 2h16M7 15l4-4 3 3 6-7",
    panel: "M12 14l4-4M3.34 19a10 10 0 1 1 17.32 0",
    dep: "M12 3l4 2.3v4.4L12 12 8 9.7V5.3zM6 12l4 2.3v4.4L6 21l-4-2.3v-4.4zM18 12l4 2.3v4.4L18 21l-4-2.3v-4.4z",
    dev: "M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11",
    rec: "M14 18V6a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v11h2M14 18h-4M14 9h4l4 4v4h-2M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
    paq: "M21 8l-9-5-9 5v8l9 5 9-5zM3.3 7.5L12 12.5l8.7-5M12 22V12.5",
    norm: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    plan: "M6 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 19h4.5a3.5 3.5 0 0 0 0-7h-8a3.5 3.5 0 0 1 0-7H12",
    crear: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4M14 2v4a2 2 0 0 0 2 2h4M2 15h10M9 18l3-3-3-3",
    ord: "M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM22 6l-10 7L2 6",
    chev: "M6 9l6 6 6-6",
    dbl: "M11 17l-5-5 5-5M18 17l-5-5 5-5",
    lang: "M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6",
    out: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"
  };

  function ico(path, size) {
    const s = size || 16;
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  }

  const LOGO =
    '<svg class="logo-full" width="55" height="24" viewBox="0 0 55 24" fill="none" role="img" aria-label="GO!"><path class="grn" d="M3.97223 6.65307L6.4943 4H19.8611L17.0869 6.65307H3.97223Z"/><path class="ink" d="M19.8611 4V17.2392L17.0869 19.8744V6.65307L19.8611 4Z"/><path class="grn" d="M4.47662 11.7982L6.99869 9.14514H14.6909L11.9167 11.7982H4.47662Z"/><path class="ink" d="M14.6909 9.14514V17.3647L11.9167 20V11.7982L14.6909 9.14514Z"/><path class="ink" d="M29.6325 17.9261C26.0362 17.9261 24.1842 15.6954 24.771 11.9643L24.7723 11.9563C25.3491 8.28873 27.9087 6.07387 31.4383 6.07387C34.3337 6.07387 36.0507 7.67746 36.1129 9.82881C36.1168 9.88584 36.0643 9.93994 36.0052 9.93994H33.6792C33.6265 9.93994 33.5839 9.90862 33.5713 9.86056C33.3455 8.74916 32.4871 8.10614 31.127 8.10614C29.1411 8.10614 27.7281 9.50332 27.346 11.9325L27.3448 11.9405C26.954 14.4252 27.9913 15.8939 29.9939 15.8939C31.6377 15.8939 32.9102 14.965 33.1993 13.552C33.2181 13.4613 33.1568 13.3853 33.0649 13.3853H31.3843C30.885 13.3853 30.5431 12.9854 30.6207 12.4922C30.6983 11.999 31.1659 11.5991 31.6652 11.5991H34.9679C35.5202 11.5991 35.8984 12.0414 35.8126 12.587L35.7607 12.9169C35.27 16.0368 32.9869 17.9261 29.6325 17.9261Z"/><path class="ink" d="M40.5421 17.9023C37.8219 17.9023 36.3723 16.2432 36.8081 13.4726L36.8106 13.4567C37.2413 10.7179 39.2571 9.04289 41.9272 9.04289C44.6057 9.04289 46.1053 10.702 45.6721 13.4567L45.6696 13.4726C45.2326 16.2511 43.2456 17.9023 40.5421 17.9023ZM40.8364 16.0844C42.0213 16.0844 42.9304 15.1318 43.1914 13.4726L43.1939 13.4567C43.4523 11.8134 42.8262 10.8608 41.6413 10.8608C40.4648 10.8608 39.5473 11.8134 39.2888 13.4567L39.2863 13.4726C39.0241 15.1397 39.6348 16.0844 40.8364 16.0844Z"/><path class="ink" d="M48.6997 13.8775C48.1575 13.8775 47.7812 13.4507 47.8513 12.9153L48.5885 7.28588C48.6612 6.73043 49.1851 6.27233 49.7476 6.27233H50.1981C50.7606 6.27233 51.1404 6.73043 51.0384 7.28588L50.0047 12.9153C49.9064 13.4507 49.3959 13.8775 48.8537 13.8775H48.6997ZM48.1561 17.8229C47.3968 17.8229 46.8822 17.2752 46.9921 16.5766C47.1019 15.878 47.7889 15.3302 48.5482 15.3302C49.3075 15.3302 49.8221 15.878 49.7123 16.5766C49.6024 17.2752 48.9155 17.8229 48.1561 17.8229Z"/></svg>' +
    '<svg class="logo-mark" width="24" height="24" viewBox="2 2 20 20" fill="none" role="img" aria-label="Go"><path class="grn" d="M3.97223 6.65307L6.4943 4H19.8611L17.0869 6.65307H3.97223Z"/><path class="ink" d="M19.8611 4V17.2392L17.0869 19.8744V6.65307L19.8611 4Z"/><path class="grn" d="M4.47662 11.7982L6.99869 9.14514H14.6909L11.9167 11.7982H4.47662Z"/><path class="ink" d="M14.6909 9.14514V17.3647L11.9167 20V11.7982L14.6909 9.14514Z"/></svg>';

  const DEFAULT_MENU = [
    {
      sec: "Empresa",
      items: [
        { t: "Empresa", i: MAGO_ICONS.empresa, ch: 1 },
        { t: "Configuración", i: MAGO_ICONS.empresa },
        { t: "Sucursales", i: MAGO_ICONS.empresa },
        { t: "Grupos", i: MAGO_ICONS.empresa },
        { t: "Usuarios", i: MAGO_ICONS.empresa },
        { t: "Conductores", i: MAGO_ICONS.rec },
        { t: "Control de eventos", i: MAGO_ICONS.eventos }
      ]
    },
    {
      sec: "Operación",
      items: [
        { t: "Panel", i: MAGO_ICONS.panel },
        { t: "Depósito", i: MAGO_ICONS.dep, ch: 1 },
        { t: "Devoluciones", i: MAGO_ICONS.dev, ch: 1 },
        { t: "Recolección", i: MAGO_ICONS.rec },
        { t: "Paquetes", i: MAGO_ICONS.paq },
        { t: "Normalización", i: MAGO_ICONS.norm },
        { t: "Planificación", i: MAGO_ICONS.plan },
        { t: "Crear orden", i: MAGO_ICONS.crear },
        { t: "Órdenes", i: MAGO_ICONS.ord }
      ]
    }
  ];

  function renderMagoSidebar(opts) {
    const cfg = opts || {};
    const el = document.getElementById(cfg.containerId || "sb");
    if (!el) return;

    let mini = Boolean(cfg.mini);
    const orgName = cfg.orgName || "Agentes Argentina";
    const activeItem = cfg.activeItem || "Sucursales";
    const user = cfg.user || { initials: "JP", name: "Juan Pérez", email: "jperez@gmail.com" };
    const menu = cfg.menu || DEFAULT_MENU;

    function draw() {
      el.className = "sb" + (mini ? " mini" : "");
      let html =
        `<div class="hd"><div class="top">${LOGO}<button class="ibtn col-b" id="mago-colb" aria-label="${mini ? "Expandir menú" : "Contraer menú"}">${ico(MAGO_ICONS.dbl, 24)}</button></div><div class="orgname">${orgName}</div></div><div class="mn">`;

      menu.forEach((sec) => {
        html += `<div class="sec"><h5>${sec.sec}</h5><div class="list">`;
        sec.items.forEach((it) => {
          const isSel = it.t === activeItem;
          html += `<button class="it${isSel ? " sel" : ""}" data-nav="${it.t}" title="${it.t}"${isSel ? ' aria-current="page"' : ""}>${ico(it.i)}<span class="tx">${it.t}</span>${it.ch ? `<span class="ch">${ico(MAGO_ICONS.chev, 20)}</span>` : ""}</button>`;
        });
        html += `</div></div>`;
      });

      html += `</div><div class="dv"></div><div class="bt"><div class="us"><span class="av">${user.initials}</span><div><b>${user.name}</b><span>${user.email}</span></div></div><div class="ac"><button class="ibtn" aria-label="Idioma">${ico(MAGO_ICONS.lang, 20)}</button><button class="ibtn x" aria-label="Cerrar sesión">${ico(MAGO_ICONS.out, 20)}</button></div></div>`;
      el.innerHTML = html;

      const colBtn = document.getElementById("mago-colb");
      if (colBtn) {
        colBtn.onclick = function () {
          mini = !mini;
          draw();
        };
      }
      if (typeof cfg.onSelect === "function") {
        el.querySelectorAll("[data-nav]").forEach((btn) => {
          btn.onclick = () => cfg.onSelect(btn.getAttribute("data-nav"));
        });
      }
    }

    draw();
  }

  global.MAGO_DESIGN_SYSTEM = {
    ICONS: MAGO_ICONS,
    LOGO,
    renderSidebar: renderMagoSidebar
  };
})(window);
