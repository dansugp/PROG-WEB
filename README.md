# Preguntas del README

1. **¿Qué ventajas tiene usar React frente a trabajar solo con JavaScript puro para interfaces web?**

- Permiten la reutilización y mantenimiento del código mediante el uso de componentes, los cuales agilizan la creación de una interfaz sensible a cualquier cambio en un sitio web o una aplicación de cualquier complejidad.
- A difetencia de Javascript que tiene que actualizar el DOM completo cada que se realiza un cambio, React crea un DOM Virtual y solo actualiza la parte de los componentes que se modificó.

2. **¿Qué beneficios ofrece Next.js al trabajar sobre React?**
* Permite el renderizado del lado del servidor (SSR). Con esto el contenido se genera en el servidor y se envía listo para ser mostrado en el navegador.
* También soporta la generación estática (SSG), una técnica en la que las páginas se pre-renderizan en el momento de la construcción de la aplicación. Esto significa que los usuarios pueden acceder a versiones estáticas de las páginas, lo cual es útil para sitios con contenido que apenas cambia.
* Tiene ruteo automatico lo que significa que no hay necesida de configurar el react-router.
* Tiene optimización automática de imágenes con `next/image`, reduciente asi el tamaño de los archivos.

3. **¿Qué significa que Next.js tenga un App Router y por qué se recomienda usarlo?**

* App Router es una nueva forma que tiene de estructurar y renderizar las aplicaciones usando el directorio `/app`. Se recomienda usarlo porque reemplaza el antiguo Page Router y ofrece nuevas caracteristicas nuevas como lo son los archivos especiales -> `page` que carga solo la información que se va a usar o el `layout` que permite compartir la interfaz de usuario entre multiples páginas y evita tener que rerenderizar.
* Tambien tiene un sistema de streaming integrado, lo que permite dividir una ruta en chunks más pequeños y transmitirlos progresivamente desde el servidor al cliente a medida que están listos.

4. **¿Qué diferencia hay entre client components y server components en Next.js?**

* Server Components: Se renderizan en el servidor antes de enviarse al navegador. No incluyen JavaScript adicional en el cliente, por lo tanto, cargan más rápido y son ideales para mostrar datos estáticos o provenientes de una base de datos.
* Client Components: Se ejecutan en el navegador y permiten la interactividad (eventos, formularios, hooks como useState o useEffect).
Next.js combina ambos tipos para optimizar el rendimiento, usando server components por defecto y client components solo donde sean necesarios.

5. **¿Por qué crees que en desarrollo profesional se usan repositorios públicos o privados en GitHub en lugar de solo trabajar en carpetas locales?**

* Porque en el ámbito profesional, varios desarrolladores suelen trabajar simultáneamente sobre un mismo proyecto. Si solo se utilizaran carpetas locales, habría discrepancias entre las versiones del código que cada persona tiene en su propio equipo. Esto generaría conflictos y pérdida de sincronización cuando un programador realiza cambios que los demás desconocen. Además, trabajar de forma local impide llevar un control adecuado de las modificaciones y, en caso de pérdida de información, no existiría una forma segura de recuperarla. En cambio, al usar repositorios en plataformas como GitHub, es posible mantener un control de versiones, colaborar de manera coordinada y restaurar el código en caso de errores o eliminaciones accidentales.