# Portafolio — Jorge Sanvicente Lugo

Landing page de tres secciones con robot 3D, construida a partir del brief de Nova Agent pero reenfocada a **portafolio profesional real**. La estética (paleta papel, tipografía, guías, chrome, robot y animaciones) se conserva; el contenido sale íntegramente de `CV_Jorge_2026.pdf`.

## Ver la página

Opción recomendada (evita restricciones de módulos en algunos navegadores):

```bash
cd portfolio-jorge
python -m http.server 8765
```

Abre `http://localhost:8765/`.

También puedes abrir `index.html` directamente; el robot carga three.js 0.160.0 desde unpkg, así que necesita conexión a internet.

## Archivos

| Archivo | Uso |
|---|---|
| `index.html` | **Entrega final**: un solo archivo con fuentes, CSS, UI y escena embebidos. |
| `src/index.html` | Estructura y textos. |
| `src/styles.css` | Sistema visual y responsive. |
| `src/ui.js` | Consola de tareas, pestañas, rail, canales de contacto. |
| `src/scene.js` | Robot three.js, cámara, mirada, parpadeo y comillas. |
| `build.py` | Compila `src/` + fuentes base64 en `index.html`. |
| `fonts/` | IBM Plex Mono 300/400/500 y Schibsted Grotesk. |
| `CV_Jorge_2026.pdf` | CV enlazado desde la página. |
| `CV_Jorge_2022.pdf` | Versión anterior del CV, conservada como respaldo. |

Para cambiar textos edita `src/index.html` y `src/ui.js`; después:

```bash
python build.py
```

## Contenido verificado contra el CV

- Nombre, teléfono (55 6308 4431), correo, GitHub y domicilio (Grosellas 31, Lomas de San Mateo, 53200 Naucalpan).
- "15 años" de trayectoria y reducción del 70% en abandono de atención de incidencias.
- Instituto Juventud del Estado de México, Hospital San José Satélite y Centro Cultural Universitario Justo Sierra.
- Windows, cableado estructurado (voz y datos), VNC/AnyDesk/TeamViewer, CCTV y acces points, servidores, HTML5/CSS, Git.
- Formación: ETAC (Ingeniería en Redes, trunca), diplomado de operación de microcomputadoras y cursos de Platzi.

No hay testimonios, clientes, marcas ni métricas inventadas.

## Notas

- El robot es geometría generada en código; no hay imágenes ni vídeos.
- La comilla de la pantalla aparece al entrar en Contacto.
- En móvil se ocultan guías, menú, rail y lista de capacidades, y los textos llevan respaldo de papel para leerse sobre el robot.
- Tipografía: el mono se subió a 10.5–12.5px con tracking reducido y contrastes más altos, y el cuerpo a 14–16px.
- Si cambias el nombre del CV, actualiza los enlaces en `src/index.html` y `src/ui.js`.
