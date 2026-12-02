# Cuestiones finales

1. **¿Qué responsabilidad tiene GameService?**
   Construir y realizar las consultas HTTP a JSON Server (URL, parámetros, `observe`) y devolver Observables. Centraliza el acceso a datos.

2. **¿Por qué AppComponent no debería utilizar directamente HttpClient?**
   Por separación de responsabilidades: el componente solo recoge eventos y mantiene el estado de la interfaz. Si el acceso HTTP está en el servicio, se reutiliza, se prueba más fácil y si cambia la API solo se toca el servicio.

3. **Diferencia entre `GET /games` y `GET /games/5`**
   `/games` devuelve la colección completa (un array). `/games/5` devuelve un único recurso, el videojuego con `id = 5` (un objeto).

4. **¿Qué representa `?genre=RPG`?**
   Un parámetro de consulta (query string): pide a JSON Server solo los juegos cuyo campo `genre` sea `RPG`. El filtrado lo hace el servidor.

5. **¿Qué evento DOM genera un `<select>` al cambiar su selección?**
   El evento `change`.

6. **¿Cómo se captura en Angular?**
   Con event binding: `(change)="metodo(...)"`.

7. **¿Qué representa `$event`?**
   El objeto del evento DOM que se ha producido (en este caso un `Event`, cuyo `target` es el `<select>`).

8. **Ventaja de usar la referencia `#genreSelect`**
   Da acceso directo al elemento HTML en la plantilla, así se pasa `genreSelect.value` directamente como `string` sin tener que hacer `event.target as HTMLSelectElement`.

9. **Diferencia entre `title_like=Dragon` y `q=Dragon`**
   `title_like` busca coincidencias parciales solo en el campo `title`. `q` es una búsqueda global en todos los campos (por eso `q=PC` encuentra juegos por su plataforma y `q=RPG` por su género).

10. **¿Para qué sirven `_page` y `_limit`?**
    Para paginar: `_limit` indica cuántos elementos por página y `_page` qué página se quiere.

11. **¿Por qué `this.http.get<Game[]>(url)` no permite acceder a las cabeceras?**
    Porque por defecto HttpClient usa `observe: 'body'` y el Observable emite solo el cuerpo ya convertido desde JSON (el `Game[]`), descartando cabeceras y estado.

12. **¿Qué conseguimos con `observe: 'response'`?**
    Que el Observable emita la respuesta HTTP completa, un `HttpResponse<Game[]>`, con `body`, `headers` y `status`.

13. **¿Dónde están los videojuegos en un `HttpResponse<Game[]>`?**
    En `response.body` (puede ser `null`, por eso `response.body ?? []`).

14. **¿Dónde están las cabeceras HTTP?**
    En `response.headers`, se leen con `response.headers.get('Nombre')`.

15. **¿Qué información proporciona `X-Total-Count`?**
    El número total de registros que cumplen la consulta realizada (con sus filtros), no los que vienen en la página actual.

16. **¿Por qué convertir `X-Total-Count` a number?**
    Porque `headers.get()` devuelve `string | null`; para hacer cálculos (dividir, comparar) necesitamos un número: `Number(... ?? 0)`.

17. **¿Cómo calculamos el número total de páginas?**
    `Math.ceil(totalItems / pageSize)`. Ej.: 17 / 5 = 3.4 → 4 páginas.

18. **¿Por qué volver a la página 1 al modificar un filtro?**
    Porque con el nuevo filtro puede haber menos resultados y la página actual podría no existir (estar en la página 3 y que solo haya 2 juegos RPG). Reiniciar a 1 garantiza una petición válida.


---

# Actividad — Gestión de videojuegos (Template-Driven): cuestiones finales

1. **¿Qué proporciona FormsModule?**
   Las directivas de los formularios Template-Driven: ngModel, ngForm, ngSubmit y los validadores declarativos del HTML (required, minlength, maxlength, min, max).

2. **¿Qué función tiene `[(ngModel)]`?**
   Hace two-way data binding: el valor del modelo se muestra en la vista y lo que escribe el usuario actualiza el modelo. Además registra el campo como control del formulario para que Angular lo valide.

3. **¿Por qué es necesario utilizar `name`?**
   Porque ngModel dentro de un <form> se registra en el ngForm usando name como identificador del control. Sin name, Angular lanza un error.

4. **¿Qué representa `#gameForm="ngForm"`?**
   Una referencia a la directiva NgForm. Permite consultar el estado global del formulario (valid, invalid, dirty, submitted) y usar métodos como resetForm().

5. **¿Qué representa `#title="ngModel"`?**
   Una referencia al control concreto de ese campo. Permite consultar su estado (valid, dirty, touched) y sus errores (errors).

6. **¿Qué diferencia existe entre `valid` e `invalid`?**
   valid: el campo cumple todas las reglas de validación. invalid: existe al menos un error de validación.

7. **¿Qué diferencia existe entre `pristine` y `dirty`?**
   pristine: el usuario todavía no ha modificado el valor. dirty: el usuario ya lo ha cambiado.

8. **¿Qué diferencia existe entre `untouched` y `touched`?**
   untouched: el usuario todavía no ha entrado y salido del campo (blur). touched: ya ha interactuado con él y lo ha abandonado.

9. **¿Qué información contiene `errors`?**
   Un objeto con los errores de validación activos, por ejemplo { required: true } o { minlength: { requiredLength: 3, actualLength: 2 } }. Es null si no hay errores.

10. **¿Por qué utilizamos normalmente `invalid && (dirty || touched)` para mostrar errores?**
   Para no mostrar errores en un formulario recién abierto. Solo aparecen cuando el campo es inválido y el usuario ya ha interactuado con él (lo ha modificado o ha salido del campo).

11. **¿Por qué los mensajes desaparecen automáticamente al corregir un dato?**
   Porque ngModel actualiza el modelo al escribir, Angular vuelve a ejecutar los validadores, errors cambia y el @if se reevalúa automáticamente, ocultando el mensaje.

12. **¿Por qué el botón puede habilitarse automáticamente cuando cambia el formulario?**
   Porque [disabled]="gameForm.invalid" está enlazado al estado del formulario, que Angular recalcula cada vez que cambia un campo. Al volverse válido, el botón se habilita solo.

13. **¿Qué ventaja tiene utilizar `ngSubmit` frente a escuchar únicamente el click de un botón?**
   ngSubmit responde a cualquier envío del formulario (también con la tecla Enter), mantiene la semántica del <form> y evita depender de un click concreto en un botón.

14. **¿Qué operación HTTP se utiliza para crear un videojuego?**
   POST (POST /games).

15. **¿Qué operación se utiliza para actualizarlo?**
   PUT (PUT /games/:id).

16. **¿Por qué utilizamos `gameForm.resetForm()` después de guardar?**
   Porque vaciar el objeto no devuelve los controles a pristine y untouched. resetForm() restaura los valores iniciales y el estado lógico y visual del formulario, de modo que no aparezcan errores en el formulario vacío.

17. **¿Qué diferencia existe entre la validación reactiva utilizada en esta actividad y los Reactive Forms de Angular?**
   En esta práctica (Template-Driven) el estado lo mantiene ngModel y los validadores se declaran sobre todo en el HTML, de forma que la plantilla reacciona al estado. En Reactive Forms el modelo se define explícitamente en TypeScript con FormControl/FormGroup y Validators.

---

# Actividad — Migración a Reactive Forms: autoevaluación final

1. **¿Dónde se encuentra ahora la fuente de verdad de los valores del formulario?**
   En el `FormGroup` (`formularioVideojuego`) declarado en TypeScript: cada `FormControl` guarda su valor, su estado y sus validadores. Ya no existe el objeto `videojuego` enlazado con `[(ngModel)]`; los datos se obtienen con `getRawValue()`.

2. **¿Por qué `formControlName` no necesita `[(ngModel)]`?**
   Porque el valor ya vive en el `FormControl`. `formControlName` enlaza el campo HTML con el control del `FormGroup` por su nombre y sincroniza vista y control directamente, sin un modelo intermedio en el componente.

3. **¿Qué diferencia hay entre `invalid`, `touched` y `dirty`?**
   `invalid`: hay al menos una regla de validación incumplida. `touched`: el usuario ha entrado en el campo y ha salido (blur). `dirty`: el usuario ha cambiado el valor. Son independientes: un campo puede estar `touched` sin ser `dirty`.

4. **¿Qué aportan Git, la Pull Request y el despliegue Preview antes de fusionar `main`?**
   Git (la rama) aísla el cambio y mantiene `main` operativo. La Pull Request permite revisar las diferencias y comparar ambas soluciones sin fusionar. El Preview publica la rama en una URL propia para probarla antes de tocar producción.

---

# Actividad — Angular Router: rutas, parámetros, redirecciones y lazy loading

**Diferencia entre `routerLink="materiales"` y `routerLink="/materiales"`.**
`materiales` es relativo: se resuelve desde la ruta del componente donde está escrito (dentro de Aula lleva a `/aula/materiales`). `/materiales` es absoluto: parte de la raíz de la aplicación y apunta a `/materiales`, que no existe y acabaría en la página no encontrada.

**Diferencia entre `snapshot.paramMap` y `paramMap`.**
`snapshot.paramMap` es una foto de los parámetros al crear el componente y se lee una sola vez; si Angular reutiliza el componente al pasar de `/aula/materiales/7` a `/aula/materiales/12`, no se actualiza. `paramMap` es un Observable que emite cada vez que cambian los parámetros, así que con `async` la plantilla siempre muestra el identificador actual.

**Sustituir, combinar y conservar parámetros de consulta.**
Sustituir (por defecto): los `queryParams` del enlace reemplazan a los existentes. Combinar (`queryParamsHandling="merge"`): se añaden o actualizan los del enlace y se mantienen los demás. Conservar (`queryParamsHandling="preserve"`): se mantienen los actuales y se ignoran los del enlace; útil al cambiar de ruta sin perderlos.

**Qué devuelve `import()` y en qué se diferencia de una importación estática.**
Devuelve una `Promise` que se resuelve con el módulo cuando termina de descargarse. La importación estática se resuelve al compilar y su código va en el bundle inicial; `import()` genera un chunk aparte que solo se descarga cuando hace falta.

**Diferencia entre `component` y `loadComponent`.**
`component` recibe la clase ya importada (bundle inicial). `loadComponent` recibe una función que carga el componente la primera vez que se visita la ruta, y su código queda en un chunk diferido.

**Qué archivo define cada nivel de la jerarquía de rutas.**
`app.routes.ts` define el primer nivel (redirecciones, inicio, ayuda, aula con `loadChildren`, comodín) y se pinta en el `router-outlet` de `app.component.html`. `aula.routes.ts` define el nivel de Aula (raíz `path: ''` con `AulaComponent` y sus `children`: redirección, `materiales`, `materiales/:id` y `avisos`), que se pintan en el `router-outlet` de `aula.component.html`.

**Diagrama.** `docs/rutas-angular-router.excalidraw` (editable en excalidraw.com) y su imagen `docs/rutas-angular-router.png`.
