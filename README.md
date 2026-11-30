# Sergio Echaiz Gamboa · CV y portafolio

Sitio estático bilingüe. Abre `index.html` directamente para revisarlo. Los estilos, gráficos y currículos están incluidos en la carpeta.

## Publicación en GitHub Pages

1. En el repositorio `sergioechaiz/sergioechaiz.github.io`, crea una rama de publicación (por ejemplo, `portfolio`) y conserva la rama que contiene la web anterior. Para aislar el nuevo sitio, utiliza una rama con solo los archivos de este paquete.
2. Sube el **contenido** de esta carpeta a la raíz de esa rama, incluido `.nojekyll`. Si partes del ZIP, extráelo primero. Comprueba que `index.html`, `en/`, `assets/` y `cv/` queden en la raíz.
3. En **Settings → Pages → Build and deployment**, elige **Deploy from a branch**, selecciona esa rama y **/(root)** y guarda.
4. Cuando finalice el despliegue de Pages, abre las dos direcciones y comprueba las descargas.

- Castellano: https://sergioechaiz.github.io/
- English: https://sergioechaiz.github.io/en/

Los botones de redes comparten esas direcciones públicas. La tarjeta social utiliza `assets/share.jpg`. [Configuración de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Editar la web

| Archivo | Contenido |
| --- | --- |
| `index.html` | Perfil, proyectos, experiencia, formación y contacto en castellano |
| `en/index.html` | Versión inglesa |
| `assets/site.css` | Tipografía, colores, impresión y diseño adaptable |
| `assets/*.webp, assets/*.jpg` | Ilustraciones y portada para redes |
| `cv/` | PDF original en inglés |

Para añadir un proyecto, duplica un bloque `<article class="card" data-topic="cloud">` dentro de `id="proyectos"` en cada idioma. Indica la tecnología, el problema y tu contribución. Dentro de `<details>` describe las decisiones técnicas y el resultado. Añade un enlace al repositorio o a la demo cuando esté disponible. Para un proyecto en curso, indica su estado explícitamente. Guarda las imágenes en `assets/` y usa `../assets/` desde la página inglesa.

Ambas páginas descargan el mismo PDF original en inglés. El formulario valida los campos y abre un borrador en Gmail. El enlace alternativo abre la aplicación de correo del visitante. Los enlaces sociales proceden de la web anterior de Sergio.

La categoría de cada ficha está en `data-topic`. Para crear un filtro nuevo, añade un botón con el mismo valor en `data-show` en las dos páginas. La web muestra todos los casos cuando JavaScript está desactivado.

La composición sigue el portafolio de [Anna-Lena Popkes](https://alpopkes.com/). El retrato procede del CV de Sergio. La escena de Madrid y las imágenes de los proyectos son ilustraciones fotográficas generadas con ImageGen.

