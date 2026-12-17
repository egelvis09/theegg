# Design System — MAGO (Backoffice Go!)

Extraído de `MAGO-548 · Crear orden con archivo · Alias de ruta.html` para reutilizar en prototipos del Backoffice Go! / MAGO.

## Archivos
- [tokens.css](tokens.css): variables CSS oficiales (`Public Sans`, `--surface-*`, `--text-*`, `--border-*`, `--primary: #568C13`, `--mailgreen: #76BD1D`, `--radius-*`, `--shadow-*` y soporte `[data-mode="dark"]`).
- [sidebar.css](sidebar.css): estilos de layout `.app` / `.col`, sidebar colapsable (`.sb`, `.sb.mini`), `.topbar`, `.main`, `.page`, `.card`, `.btn`, `.alert`, `.modal`.
- [sidebar.js](sidebar.js): componente `MAGO_DESIGN_SYSTEM.renderSidebar(...)` con el logo SVG de Go!, íconos, menú lateral y toggle de modo compacto.

## Uso rápido en HTML
```html
<link href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../design-system/MAGO/tokens.css">
<link rel="stylesheet" href="../design-system/MAGO/sidebar.css">

<div class="app">
  <nav class="sb" id="sb" aria-label="Menú principal"></nav>
  <div class="col">
    <header class="topbar"><b>Sucursales</b></header>
    <main class="main"><div class="page">...</div></main>
  </div>
</div>

<script src="../design-system/MAGO/sidebar.js"></script>
<script>
  MAGO_DESIGN_SYSTEM.renderSidebar({
    containerId: "sb",
    orgName: "Agentes Argentina",
    activeItem: "Sucursales",
    user: { initials: "AV", name: "Admin Vea Argentina", email: "admin@mailamericas.com" }
  });
</script>
```
