// Visor de diagramas: cada imagen con la clase "diagrama" y cada diagrama Mermaid
// se puede ver completo, ampliado (con desplazamiento) o a pantalla completa.
(function () {
  function montar(dibujo, bloque, ancho, opciones) {
    var visor = document.createElement('div'), marco = document.createElement('div'), mandos = document.createElement('div');
    visor.className = 'visor'; marco.className = 'visor-marco'; mandos.className = 'visor-mandos';
    if (opciones.entero) marco.classList.add('entero');
    marco.tabIndex = 0; marco.setAttribute('role', 'region'); marco.setAttribute('aria-label', opciones.titulo);
    bloque.replaceWith(visor); marco.append(bloque); visor.append(marco, mandos);

    var estrecho = ancho < marco.clientWidth * 1.3, grande;
    var boton = document.createElement('button'); boton.type = 'button'; boton.className = 'btn';
    function poner(g) {
      grande = g;
      var alto = opciones.svg && estrecho;           // PBS y WBS: más altas que anchas
      dibujo.style.width = g ? (alto && ancho > marco.clientWidth ? '100%' : ancho + 'px') : alto ? 'auto' : '100%';
      dibujo.style.height = !g && alto ? '75vh' : 'auto';
      boton.textContent = g ? 'Ver completo' : 'Ampliar';
    }
    boton.onclick = function () { poner(!grande); };
    mandos.append(boton);
    if (marco.requestFullscreen) {
      var pantalla = document.createElement('button'); pantalla.type = 'button'; pantalla.className = 'btn'; pantalla.textContent = 'Pantalla completa';
      pantalla.onclick = function () { marco.requestFullscreen(); };
      mandos.append(pantalla);
    }
    if (!opciones.svg) {
      var enlace = document.createElement('a'); enlace.href = dibujo.src; enlace.textContent = 'Abrir la imagen';
      mandos.append(enlace);
    }
    poner(opciones.svg ? estrecho : opciones.grande);
  }

  document.querySelectorAll('img.diagrama').forEach(function (img) {
    var p = img.closest('p') || img;
    montar(img, p, +img.dataset.ancho, { titulo: img.alt, grande: 'grande' in img.dataset, entero: 'entero' in img.dataset });
    p.style.margin = 0;
  });

  document.querySelectorAll('.language-mermaid').forEach(function (codigo) {
    if (codigo.querySelector('.language-mermaid')) return;
    // Mermaid rehace el SVG varias veces: se espera a que deje de cambiar
    var espera, obs = new MutationObserver(function () { clearTimeout(espera); espera = setTimeout(listo, 150); });
    function listo() {
      var svg = codigo.querySelector('svg');
      if (!svg || !svg.viewBox.baseVal || !svg.viewBox.baseVal.width) return;
      obs.disconnect();
      svg.removeAttribute('height');
      var titulo = document.querySelector('h1').textContent.trim();
      svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', titulo);
      montar(svg, codigo.closest('pre') || codigo, Math.round(svg.viewBox.baseVal.width), { svg: true, titulo: titulo });
    }
    obs.observe(codigo, { childList: true, subtree: true, attributes: true });
  });
})();
