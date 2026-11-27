# Brief: Portafolio Jorge Sanvicente — robot 3D light

Reescritura del brief "Nova Agent" como **portafolio profesional real**. Se conserva **todo** el sistema visual, la composición, el robot, la tipografía, la paleta y las animaciones del original. Solo cambia el contenido y el significado de las secciones: de producto ficticio on-chain a portafolio de soporte técnico, redes y desarrollo web.

## Cambio de enfoque

| Original (ficticio) | Portafolio (real) |
|---|---|
| Producto NOVA AGENT / token $NOVA | Jorge Sanvicente Lugo — Web & Soporte Técnico |
| Intro = venta de un agente IA | Intro = perfil + consola de tareas reales |
| Product = features del agente | Experiencia = áreas de trabajo + trayectoria |
| Reviews = testimonios inventados | Contacto = canales reales (correo, teléfono, GitHub, ubicación) |
| "Thinking Machines" | "Sistemas / que funcionan" |
| "Your Gateway To Web3 AI" | "Tu soporte / de confianza" |
| $NOVA, comunidad, launch | CV, habilidades, cursos, contacto |

Nada de marcas, tokens, testimonios ni personas inventadas. Todos los datos provienen de `CV_Jorge_2026.pdf`.

## Sistema visual (sin cambios)

- Fondo papel `#efece6`, tinta `#141414`, texto tenue `rgba(20,20,20,.5)`, líneas `rgba(20,20,20,.09)`.
- Guías verticales de 1px al 17 %, 50 % y 83 %.
- Gradiente de marca `conic-gradient(from 200deg, #ffb347, #ff8a3d 18%, #ff5a5f 34%, #ff3d8b 50%, #ff5a5f 66%, #ff8a3d 82%, #ffb347)`.
- Sans **Schibsted Grotesk**; mono **IBM Plex Mono** 300/400/500, mayúsculas, tracking .04–.06em.
- Fuentes latin woff2 embebidas en base64. Sin imágenes ni vídeos: robot, anillo y pantalla generados en código; avatar en SVG inline.

## Chrome fijo

- **Barra superior:** 30px, mono 11px, "NUEVO: PORTAFOLIO 2026 — 15 AÑOS RESOLVIENDO TI ↗" con ×. Se oculta al pasar 40px de scroll (0.5s, `cubic-bezier(.6,0,.2,1)`) o al pulsar ×.
- **Nav:** 52px, columnas `17% 1fr 12% 17%`, papel al 86 % + blur 8px, hairline inferior. Logo C-shape con gradiente y dos ojos + "JORGE SANVICENTE" 18px. Menú: Perfil, Experiencia▾, Habilidades, Servicios▾, Cursos, Contacto. Celda pad: "Descargar CV ↗" (enlaza al PDF). Botón: "•• HABLEMOS" (mailto) de 30px con borde degradado parcial y clip-path.
- **Rail derecho:** 270px, 14 puntos, etiqueta flotante con icono de dial que dice **PERFIL / EXPERIENCIA / CONTACTO** y se desliza a 0 %, 31 % y 62 %. Debajo "≡ MENÚ".

## Sección 1 — Perfil (100vh)

- **Consola de tareas** (sustituye al prompt box) al 17 %, top 30 %, ancho 24.4 %: pestaña cuadrada de 42px con comilla serif, caja de 1px con texto mono 11px que se autoescribe y caret de 6×11px; esquinas de 7px por fuera. Debajo, la siguiente tarea en tinta tenue.
- **Tareas reales del CV** (38ms/carácter, hold 2.6s, borrado 2 caracteres/14ms, pausa 250ms):
  1. "Diagnostica por qué un punto de red dejó de responder."
  2. "Instala y configura Windows 11 en las estaciones de trabajo."
  3. "Recupera la información de un disco y deja el equipo operando."
  4. "Arma el cableado estructurado de un área nueva."
  5. "Deja listo el audio y el wifi para un evento escolar."
- **Regla** desde la consola hasta la guía derecha, a la altura del top de la caja.
- **Lista de capacidades** alineada a la guía del 83 %, 23 % de ancho, filas de 27px con hairline y punto al 18 %: SOPORTE TÉCNICO / REDES Y CABLEADO / CCTV Y SEGURIDAD / DESARROLLO WEB / Y MUCHO MÁS (tenue).
- **Superior izquierda:** "MÁS DE 15 AÑOS EN" (mono 12px) sobre el titular **"Sistemas / que funcionan"** (`clamp(42px,5.25vw,92px)`, peso 400), cada línea en caja con borde degradado de 2px y sin relleno; "Sistemas" con esquina inferior derecha cortada a 45°.
- **Sub línea:** "Soporte técnico, redes y desarrollo web. Tu operación, siempre en línea." 14.5px, bottom 3.6 %, left 62 % + 18px.
- **Scroll:** "SCROLL" + flecha en corchetes, rebote de 4px cada 2s.
- **Regla inferior** del 50 % al borde derecho, bottom 14 %.

## Sección 2 — Experiencia (100vh)

- **Fila de datos** sobre las pestañas, mono 10.5px: izquierda "EXPERIENCIA · SALUD · EDUCACIÓN · SECTOR PÚBLICO"; derecha "15+ AÑOS · 3 ORGANIZACIONES · SOPORTE EN SITIO Y REMOTO".
- **Carrusel de pestañas** a 74px, desde el 17 %: 8 pestañas de 33vw (celda de número de 68px + etiqueta) que avanzan una cada 2.4s (0.9s, `cubic-bezier(.65,0,.2,1)`):
  1. Soporte técnico
  2. Redes y cableado
  3. Sistemas Windows
  4. Desarrollo web
  5. CCTV y seguridad
  6. Servidores locales
  7. Atención a usuarios
  8. Git y versiones
  La pestaña activa lleva marco de 1px y corchetes; las posteriores quedan al 14 % y las pasadas se desvanecen.
- **Titular** abajo izquierda (`clamp(30px,3.05vw,54px)`): mono "··", "Tu soporte" en caja redondeada de 1px y "de confianza" debajo.
- **Nota** abajo derecha, alineada al 83 %, 17 % de ancho, 14px: "Soporte en sitio y remoto para un hospital, un centro cultural universitario y el Instituto Juventud del Estado de México. Reduje 70% el abandono en la atención de incidencias." con hairline superior, más una línea mono con la formación (ETAC, diplomado y Platzi).

## Sección 3 — Contacto (100vh)

- **Franja superior** de 60px con hairline: "CONTACTO", el número de canal "01" entre corchetes, avatar SVG de 56px (figura frente a muro de ladrillo), punto, "Jorge Sanvicente Lugo" y "WEB & SOPORTE TÉCNICO" en mono tenue.
- **Texto grande** a la izquierda, top 26 %, 23vw, `clamp(20px,2.3vw,40px)`, line-height 1.19; debajo el canal con regla de 1px a la izquierda.
- **Canales** (flechas ← → abajo izquierda; fundido de 0.45s con caída de 10px):
  1. "Hablemos de tu próximo proyecto." — salj8009@gmail.com (Clic aquí)
  2. "Disponible para soporte en sitio y remoto." — 55 6308 4431 (Llamar)
  3. "El código y los proyectos están abiertos." — github.com/salj8009 (Clic aquí)
  4. "Base en Naucalpan, cobertura en sitio y remoto." — Grosellas 31, Lomas de San Mateo (Ver mapa)
  5. "La trayectoria completa, en PDF." — Descargar CV (PDF)
- **Ghost:** el siguiente canal al 10 % de tinta a la derecha de la guía del 83 %.
- **Footer** 30vh: "JORGE SANVICENTE · 2026", "NAUCALPAN, ESTADO DE MÉXICO" y "HECHO A MANO CON HTML, CSS Y THREE.JS".

## Robot (three.js 0.160.0, canvas fijo transparente)

Idéntico al original: mismas luces, materiales, geometría, pedestal, anillo cónico 512px, pantalla de 512px con ojos que parpadean y comilla en Contacto.

- Estados de cámara: **Perfil** z 11.6 / y 1.1 / look .55 / yaw -.42, cabeza -.6/.16/.22; **Experiencia y Contacto** z 6.9 / y 1.95 / look 1.72 / yaw -.2, cabeza -.06/.04/0.
- `p = scrollY / innerHeight` (0–2), suavizado 8 %/frame; mezcla ease-in-out cúbica. Comilla cuando p > 1.55.
- Puntero suavizado 6 %/frame: cámara ±.25 x y ∓.1 y; cuerpo +.12 yaw; cabeza +.45 yaw y +.18 pitch.
- Idle: cuerpo ±.02 (sin 1.4t), cabeza pitch/roll, brazos.
- < 900px: cámara z × 1.25, se ocultan guías, menú, pad, rail, lista y ghost; respaldos de papel al 88 % para el texto.

## Revelado

Cada bloque `.rv` entra al 15 % de visibilidad: opacidad 0 → 1 y translateY 26px → 0 en 1s (`cubic-bezier(.2,.7,.2,1)`), escalonado .1/.2/.3/.4s.

## Nota

Todo el contenido es verificable contra el CV adjunto. No hay testimonios, clientes ni métricas inventadas: el "70 %" y los "15 años" salen del CV; el resto son datos de contacto y formación.
