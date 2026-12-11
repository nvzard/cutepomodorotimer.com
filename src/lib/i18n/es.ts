import type { TranslationKey } from './en';

const es: Record<TranslationKey, string> = {
	'brand.title': 'Cute Pomodoro',
	'brand.homeAria': 'Inicio de Cute Pomodoro Timer',
	'topbar.langAria': 'Cambiar idioma',
	'topbar.themeAria': 'Cambiar a modo oscuro',
	'topbar.settingsAria': 'Abrir ajustes',
	'topbar.enterFs': 'Entrar en pantalla completa',
	'topbar.exitFs': 'Salir de pantalla completa',

	'lang.menuAria': 'Elegir idioma',
	'lang.current': 'Idioma',

	'timer.cycleAria': 'Progreso del ciclo pomodoro',
	'timer.modeAria': 'Modo del temporizador',
	'timer.focus': 'Enfoque',
	'timer.short': 'Descanso corto',
	'timer.long': 'Descanso largo',
	'timer.resetAria': 'Reiniciar temporizador',
	'timer.skipAria': 'Saltar a la siguiente fase',
	'phase.focus': '¡Hora de enfocarte!',
	'phase.short': '¡Hora del snack!',
	'phase.long': '¡Hora de la siesta! ♡',
	'btn.start': 'Iniciar',
	'btn.pause': 'Pausar',
	'btn.resume': 'Continuar',
	'todo.tapAdd': 'Toca para añadir una tarea ♡',

	'settings.dialogAria': 'Ajustes del temporizador',
	'settings.title': 'Ajustes',
	'settings.closeAria': 'Cerrar ajustes',
	'settings.durations': 'Duraciones',
	'settings.focus': 'Enfoque',
	'settings.short': 'Descanso corto',
	'settings.long': 'Descanso largo',
	'settings.minusFocus': 'Reducir minutos de enfoque',
	'settings.plusFocus': 'Aumentar minutos de enfoque',
	'settings.minusShort': 'Reducir minutos de descanso corto',
	'settings.plusShort': 'Aumentar minutos de descanso corto',
	'settings.minusLong': 'Reducir minutos de descanso largo',
	'settings.plusLong': 'Aumentar minutos de descanso largo',
	'settings.autoBreaks': 'Iniciar descansos automáticamente',
	'settings.chime': 'Sonido al terminar',
	'settings.notify': 'Notificaciones del navegador',

	'todo.panelAria': 'Lista de tareas',
	'todo.title': 'Mis tareas',
	'todo.closeAria': 'Cerrar lista de tareas',
	'todo.inputPlaceholder': '¿En qué te vas a enfocar…',
	'todo.inputAria': 'Nueva tarea',
	'todo.add': 'Añadir',
	'todo.empty': 'Aún no hay tareas — añade una pequeña cosa para enfocarte ♡',
	'todo.markDone': 'Marcar como hecha',
	'todo.markNotDone': 'Marcar como no hecha',
	'todo.deleteAria': 'Eliminar tarea',

	'dock.regionAria': 'Tareas y música lo-fi',
	'dock.todoAria': 'Abrir lista de tareas',
	'dock.playMusic': 'Reproducir música lo-fi',
	'dock.pauseMusic': 'Pausar música lo-fi',
	'dock.track0': 'cafetería',
	'dock.track1': 'beats lofi',
	'dock.switchTrack': 'cambiar pista lo-fi',
	'dock.volumeAria': 'Volumen de la música',
	'dock.muteAria': 'Silenciar música',
	'dock.spotifyVolumeHint': 'Spotify controla su propio volumen: usa el volumen dentro del reproductor de Spotify.',
	'dock.spotifyTrack': 'Spotify',
	'dock.spotifyAria': 'Abrir la lista de reproducción de Spotify',
	'dock.uploadAria': 'Subir tu propia música',
	'dock.removeCustomAria': 'Quitar la pista subida',
	'dock.custom': 'mi música',

	/* Spotify */
	'spotify.panelAria': 'Lista de concentración de Spotify',
	'spotify.title': 'Lista de concentración',
	'spotify.closeAria': 'Cerrar el reproductor de música',
	'spotify.apply': 'Reproducir',
	'spotify.urlAria': 'Enlace de Spotify',
	'spotify.urlPlaceholder': 'Pega un enlace de Spotify…',
	'spotify.urlError': 'Eso no parece un enlace de Spotify: prueba con un enlace de canción, álbum o lista.',
	'spotify.ownHint': 'Pega cualquier enlace de Spotify (canción, álbum o lista) para reproducirlo en lugar de la lista predefinida.',
	'spotify.reset': 'Restablecer',
	'spotify.signIn':
		'Las canciones completas requieren iniciar sesión gratis en Spotify; si no, Spotify reproduce vistas previas cortas. O sube tus propias canciones en la barra.',
	'spotify.login': 'Iniciar sesión en Spotify',

	'title.focus': 'Enfoque',
	'title.short': 'Descanso corto',
	'title.long': 'Descanso largo',
	'title.app': 'Cute Timer',
	'title.seo': 'Cute Timer — Temporizador Pomodoro cute en línea para estudiar',

	'notify.focusComplete': '¡Enfoque completado!',
	'notify.snackMessage': '¡Yupi! Hora de un descanso para el snack ♡',
	'notify.napMessage': '¡Yupi! Hora de un descanso para la siesta ♡',
	'notify.breakOver': 'Descanso terminado',
	'notify.breakMessage': '¿Ronda dos? ¡Tú puedes! ♡',

	'shortcut.light': 'modo claro',
	'shortcut.dark': 'modo oscuro',

	'page.skip': 'Saltar al temporizador',
	'page.h1': 'Cute Timer — Temporizador Pomodoro cute gratis en línea para estudiar y concentrarte',
	'page.hintStart': 'iniciar',
	'page.hintReset': 'reiniciar',
	'page.hintMusic': 'música',
	'page.hintFullscreen': 'pantalla completa',
	'page.aboutEyebrow': 'Sobre el Cute Timer',
	'page.sec1Title': '¿Qué es el Cute Timer?',
	'page.sec1Body':
		'Bienvenido al Cute Timer — un lindo temporizador en línea que hace que concentrarse se sienta amigable. Si has estado buscando un lindo temporizador para estudiar que sea tan adorable como útil, lo has encontrado. Este sitio web de lindos temporizadores combina un temporizador pomodoro rosa kawaii con música lo-fi suave, una mascota tomate sonrojada y un diseño pastel de ensueño. Ya sea que quieras un temporizador tan lindo que lo dejes abierto todo el día, un lindo temporizador rosa para tus sesiones de escritorio o un temporizador pomodoro estético que convierta el trabajo profundo en un pequeño ritual, esta cuenta regresiva de lindo temporizador lo hace todo — justo en tu navegador, sin registrarte y sin descargas.',
	'page.sec2Title': 'Un lindo temporizador para estudiar que te mantiene en flujo',
	'page.sec2Body':
		'Estudiantes y trabajadores remotos recurren a un lindo temporizador para estudiar porque convierte la técnica Pomodoro clásica en algo que de verdad esperas con ganas. Un temporizador pomodoro estándar divide tu trabajo en sprints de enfoque separados por descansos cortos — normalmente 25 minutos de enfoque y luego un descanso de cinco minutos. Después de cuatro rondas, te ganas un descanso más largo para recargar energías. El lindo temporizador pomodoro registra cada ronda completada con pequeños puntos de corazón, así tu progreso se ve de un vistazo. Mientras trabajas, los beats lo-fi integrados, el amigo tomate parpadeante y las suaves campanitas te acompañan sin romper tu concentración. Es el temporizador pomodoro estético que hace que el trabajo profundo se sienta acogedor en lugar de agotador.',
	'page.sec3Title': 'Un sitio web de lindos temporizadores, con montones de ajustes útiles',
	'page.sec3Body':
		'No todas las tareas merecen un bloque de 25 minutos, así que esta app de lindo temporizador te deja elegir la cuenta regresiva perfecta para cualquier trabajo. ¿Necesitas un lindo temporizador de 10 minutos para un estiramiento rápido, ordenar tu espacio o calentar antes de una tarea grande? Listo. ¿Prefieres un lindo temporizador de 15 minutos para lectura enfocada, tarjetas de estudio o un sprint de examen? Un toque. La mayoría elige un lindo temporizador de 30 minutos para sesiones de trabajo profundo, y puedes configurar un lindo temporizador de 30 minutos con descansos automáticos para mantener el ritmo. Cada opción se sincroniza con tu reloj de lindo temporizador para rutinas de estudio, así tu día fluye sin problemas de una tarea a la siguiente. Son apps de lindo temporizador como esta las que por fin hacen que la gestión del tiempo se sienta divertida.',
	'page.sec4Title': 'Más que una app de lindo temporizador — un kit completo de concentración',
	'page.sec4Body':
		'A diferencia de un temporizador pomodoro simple, este temporizador pomodoro gratis es un kit completo de concentración. Añade tareas a la lista de pendientes y tu objetivo actual aparece justo debajo de la cuenta regresiva, para que nunca pierdas de vista lo que importa. Cambia entre enfoque, descanso corto y descanso largo cuando quieras, o deja que los descansos automáticos tomen el control. Activa el sonido, habilita las notificaciones del navegador y deja que el lindo temporizador rosa te cuide mientras trabajas. También puedes subir tu propia música — recorta tu canción favorita con un <a href="https://mp3editoronline.com" class="text-[var(--tomato-deep)] dark:text-[var(--tomato)] underline decoration-2 underline-offset-4 transition-colors hover:text-ink">editor de mp3 online</a> y úsala como tu banda sonora personal para concentrarte. La estética del lindo temporizador lo acompaña todo — el anillo pastel, las chispas brillantes y los corazones flotantes — tanto en modo claro como en modo oscuro. Como vive en el navegador, un lindo temporizador para estudiar funciona igual en laptops, tabletas y teléfonos. Es un sitio web de lindos temporizadores, una app de lindo temporizador y una app de temporizador pomodoro, todo en uno.',
	'page.sec5Title': 'Un temporizador pomodoro gratis en línea que de verdad querrás usar',
	'page.sec5Body':
		'Lo mejor de todo: este temporizador pomodoro gratis no cuesta absolutamente nada. No hay registro ni tienda de apps — solo abre la página y presiona iniciar. Si has estado buscando un temporizador pomodoro estético o un temporizador pomodoro cute que combine con tu vibra, guarda esta página y hazla tu compañera diaria de concentración. Ya sea que necesites un lindo temporizador de 10 minutos, un lindo temporizador de 15 minutos o un lindo temporizador de 30 minutos para un gran proyecto, siempre hay un lindo temporizador listo cuando lo estés. Presiona iniciar, deja que el temporizador más lindo de la web te acompañe y haz las cosas — una linda cuenta regresiva a la vez.',
	'page.faqEyebrow': 'Preguntas frecuentes de Pomodoro',
	'page.faqTitle': 'Preguntas frecuentes del temporizador Pomodoro',
	'page.faq0q': '¿Qué es un temporizador Pomodoro?',
	'page.faq0a':
		'Un temporizador Pomodoro es una herramienta que aplica la técnica Pomodoro, un método de gestión del tiempo donde trabajas en ráfagas cortas y enfocadas — clásicamente 25 minutos — separadas por descansos cortos. El nombre viene de Francesco Cirillo, quien inventó la técnica a finales de los años 80 usando un temporizador de cocina con forma de tomate (pomodoro significa "tomate" en italiano).',
	'page.faq1q': '¿Pomodoro son solo 25 minutos?',
	'page.faq1a':
		'No — 25 minutos es solo el valor clásico por defecto. La técnica funciona con cualquier duración de enfoque que se adapte a tu tarea y a tu capacidad de atención, como 10, 15, 30, 40, 50 o 60 minutos, siempre que cada bloque de trabajo vaya acompañado de un descanso proporcional. En el Cute Timer puedes elegir ajustes de 10, 15 o 30 minutos o configurar una cuenta regresiva totalmente personalizada.',
	'page.faq2q': '¿Funciona Pomodoro para el TDAH?',
	'page.faq2a':
		'Muchas personas con TDAH encuentran la técnica Pomodoro realmente útil porque divide las tareas abrumadoras en pedazos pequeños y cortos con un final claro y una recompensa incluida (el descanso). Los intervalos más cortos, como de 10–15 minutos, suelen ser más fáciles de iniciar y mantener. No es un tratamiento, pero como estructura combina bien con medicación, rutinas y listas de tareas.',
	'page.faq3q': '¿Es mejor Pomodoro 50/10 o 25/5?',
	'page.faq3a':
		'Ninguno es objetivamente mejor — depende de la tarea y de tu resistencia de enfoque. 25/5 es ideal para principiantes, tareas cortas y cambios rápidos de tarea, mientras que 50/10 se adapta al trabajo profundo y extenso como programar o escribir una vez que ya estás en ritmo. Prueba ambos: si puedes mantener el enfoque durante los 50 minutos completos sin fatiga, quédate con 50/10; si no, empieza con 25/5 y alarga tus bloques gradualmente.',
	'page.faq4q': '¿Es bueno el pomodoro 60/15?',
	'page.faq4a':
		'Sí, 60/15 es un buen ritmo para las personas que pueden sostener sesiones largas de enfoque, como quienes trabajan en profundidad. Vale la pena notar que la concentración intensa suele empezar a decaer después de unos 50 minutos, por eso 50/10 es la opción más común en formato largo. Si 60 minutos de trabajo se sienten productivos y tomas un descanso real de 15 minutos, 60/15 funciona perfectamente.',
	'page.faq5q': '¿Es bueno el Pomodoro 40/10?',
	'page.faq5a':
		'Absolutamente — 40/10 es un punto ideal muy popular. Te da un bloque de trabajo más profundo que los clásicos 25 minutos mientras mantiene los descansos lo bastante cortos para conservar el ritmo. Muchos estudiantes y desarrolladores encuentran que 40/10 equilibra la productividad y la fatiga mejor que 25/5 o 50/10.',
	'page.faq6q': '¿Está Pomodoro científicamente probado?',
	'page.faq6a':
		'La técnica en sí no ha sido validada por grandes ensayos controlados, así que no está “probada” en el sentido científico estricto. Sin embargo, se apoya en investigaciones bien establecidas: los descansos frecuentes reducen la fatiga mental, dividir las tareas grandes en pedazos más pequeños baja la barrera para empezar y planificar con anticipación reduce la procrastinación. Por eso tantos expertos en productividad la recomiendan.',
	'page.faq7q': '¿Cómo funciona un temporizador pomodoro?',
	'page.faq7a':
		'Un temporizador Pomodoro ejecuta un bucle simple: elige una tarea, inicia una cuenta regresiva de enfoque (normalmente 25 minutos), trabaja sin interrupciones hasta que suena y luego toma un descanso corto (normalmente 5 minutos). Después de cuatro rondas completadas tomas un descanso más largo de 15–30 minutos. La cuenta regresiva en marcha crea urgencia y los descansos le dan a tu cerebro tiempo para reiniciarse antes del siguiente sprint.',
	'page.faq8q': '¿Cómo usar un temporizador pomodoro?',
	'page.faq8a':
		'Elige una tarea, configura el temporizador de enfoque y trabaja en esa única tarea hasta que suene el temporizador. Cuando suene, detente — incluso a mitad de un pensamiento — y toma tu descanso corto. Registra cada ronda terminada y, después de cuatro rondas, toma un descanso más largo. Cierra primero las pestañas y apps que distraen y anota cualquier pensamiento suelto para poder atenderlo durante tu descanso.',
	'page.faq9q': '¿Cómo usar las apps de temporizador pomodoro de forma efectiva?',
	'page.faq9a':
		'Deja que la app se encargue del reloj por ti: elige una duración de enfoque, activa los descansos automáticos y habilita sonidos o notificaciones. Elige tu tarea de una lista de pendientes antes de empezar, trabaja en una sola cosa por ronda y resiste la tentación de “solo terminar” antes del descanso. Usa el descanso para descansar de verdad — levántate, estírate o aléjate de la pantalla.',
	'page.faq10q': '¿Cuáles son los errores comunes de Pomodoro?',
	'page.faq10a':
		'Los errores más comunes son saltarse los descansos o hacerlos demasiado cortos, trabajar más allá del temporizador para terminar una tarea, dejar que las notificaciones interrumpan una ronda, mirar el teléfono durante los descansos y abordar varias tareas dentro de un solo pomodoro. Elegir una duración de enfoque que no coincida con la tarea también complica las cosas. Corregir estos hábitos es lo que hace que la técnica funcione de verdad.',

	'page.linkAboutDesc': 'Nuestra historia, la misión y el tomate detrás de la ternura.',
	'page.linkContactDesc': '¿Preguntas o comentarios? Saluda al equipo de Cute Timer.',
	'page.linkPrivacyDesc': 'Cómo mantenemos tus datos a salvo — spoiler: se quedan en tu navegador.',
	'page.linkTermsDesc': 'Las reglas justas y amables para usar el temporizador gratuito.',
	'page.linksTitle': 'Explora el Cute Timer',
	'page.linksAria': 'Enlaces del sitio',
	'page.skipContent': 'Saltar al contenido',

	'footer.home': 'Inicio',
	'footer.about': 'Sobre nosotros',
	'footer.embed': 'Insertar en Notion, WordPress y sitios web',
	'footer.privacy': 'Política de privacidad',
	'footer.terms': 'Términos y condiciones',
	'footer.contact': 'Contacto',
	'footer.github': 'GitHub',
	'footer.links': 'Enlaces del sitio',
	'footer.linksAria': 'Enlaces del pie de página',
	'footer.tagline': 'Un temporizador pomodoro bonito y gratuito para estudiar y concentrarse — hecho con ♡.',
	'footer.rights': 'Todos los derechos reservados.',

	'meta.homeDesc':
		'Un lindo temporizador gratis en línea — un temporizador pomodoro rosa estético para estudiar con música lo-fi, una mascota adorable y cuentas regresivas de 10, 15 y 30 minutos. Empieza ahora.',

	'about.eyebrow': 'Sobre el Cute Timer ♡',
	'about.title': 'Sobre nosotros',
	'about.metaTitle': 'Sobre nosotros — Cute Timer | Temporizador Pomodoro cute para estudiar',
	'about.metaDesc':
		'Conoce Cute Timer, el temporizador pomodoro rosa estético y gratuito para estudiar y concentrarte. Nuestra historia, nuestra misión y el tomate detrás de la ternura.',
	'contact.eyebrow': 'Di hola ♡',
	'contact.title': 'Contacto',
	'contact.metaTitle': 'Contacto — Cute Timer | Temporizador Pomodoro cute',
	'contact.metaDesc':
		'Ponte en contacto con el equipo de Cute Timer. Preguntas, comentarios o solo saludar a Pommy el tomate — nos encantaría saber de ti.',
	'terms.eyebrow': 'Justo y amable ♡',
	'terms.title': 'Términos y condiciones',
	'terms.metaTitle': 'Términos y condiciones — Cute Timer | Temporizador Pomodoro cute',
	'terms.metaDesc':
		'Los términos y condiciones de uso de Cute Timer, el temporizador pomodoro bonito y gratuito para estudiar. Reglas simples y justas para una herramienta simple y gratuita.',
	'privacy.eyebrow': 'Tu privacidad importa ♡',
	'privacy.title': 'Política de privacidad',
	'privacy.metaTitle': 'Política de privacidad — Cute Timer | Temporizador Pomodoro cute',
	'privacy.metaDesc':
		'Lee la política de privacidad de Cute Timer. No recopilamos datos personales — todo lo que configuras se queda en el almacenamiento local de tu navegador. Simple, privado y gratuito.',

	/* Shared */
	'page.lastUpdated': 'Última actualización:',
	'page.lastUpdatedDate': '9 de agosto de 2026',

	/* About body */
	'about.intro':
		'Cute Timer es un lindo temporizador gratuito en línea creado para estudiantes, trabajadores remotos y cualquiera que quiera concentración profunda sin sentir que lo están evaluando. Creemos que la productividad no debería ser fría ni castigadora — debería sentirse como un pequeño ritual acogedor que de verdad esperas con ganas.',
	'about.sec1Title': 'Por qué lo creamos',
	'about.sec1Body':
		'Hay muchas aplicaciones de temporizador pomodoro por ahí, pero la mayoría parecen hojas de cálculo con un cronómetro. Queríamos un lindo temporizador pomodoro que combine la técnica Pomodoro clásica con colores pastel suaves, música lo-fi tranquila, una mascota tomate sonrojada y pequeños puntos de corazón que celebran cada ronda completada. Un temporizador que te alegre mantener abierto todo el día en tu escritorio.',
	'about.sec2Title': 'Nuestra misión',
	'about.sec2Body':
		'Nuestra misión es simple: hacer que el trabajo enfocado se sienta amigable. Ya sea que necesites un lindo temporizador de 10 minutos para un orden rápido, un lindo temporizador de 15 minutos para tarjetas de estudio, o un lindo temporizador de 30 minutos para trabajo profundo, queremos que cada sesión termine con una pequeña sensación de logro — y un descanso que de verdad tomes.',
	'about.sec3Title': 'El pequeño tomate',
	'about.sec3Body':
		'Nuestra mascota es un pequeño tomate sonrojado llamado Pommy. Pommy asiente mientras te enfocas, parpadea durante los descansos y celebra cuando completas tu ronda. Es un recordatorio suave de que el pomodoro original era solo un temporizador de cocina con forma de tomate — y que la concentración no tiene que ser seria todo el tiempo.',
	'about.sec4Title': 'Nuestros valores',
	'about.sec4Body':
		'Gratis para siempre. Sin registro, sin cuentas. Todo lo que configures — tus duraciones de temporizador, tu lista de tareas, tu preferencia de música — se guarda solo en tu propio navegador, para que tengas el control. Construimos a la vista, mantenemos la interfaz simple y siempre ponemos tu concentración primero.',
	'about.thanksTitle': 'Gracias, gente encantadora ♡',
	'about.thanksBody':
		'Cada día alguien abre el Cute Timer, y algunos de ustedes van un paso más allá — sugiriendo funciones útiles, compartiendo comentarios y ayudándonos a hacer la concentración un poco más amable. Gracias, de parte de todos nosotros. Le alegran el día a este pequeño tomate.',
	'about.thanksNamesLabel': 'Un agradecimiento especial a quienes ayudan a dar forma al Cute Timer:',

	/* Privacy body */
	'privacy.introAfterDate':
		'Esta política de privacidad explica cómo Cute Timer («nosotros») maneja la información cuando usas nuestro sitio web en',
	'privacy.sec1Title': 'La versión corta',
	'privacy.sec1Body':
		'No recopilamos, almacenamos ni compartimos ninguna información personal tuya. Sin cuentas, sin perfiles de seguimiento, sin datos vendidos a nadie — nunca. Cute Timer es una aplicación del lado del cliente: todo ocurre en tu navegador.',
	'privacy.sec2Title': 'Solo almacenamiento local',
	'privacy.sec2Body':
		'Para que el temporizador se sienta personal, guardamos algunos ajustes en el almacenamiento local de tu navegador: las duraciones de temporizador que elegiste, la preferencia de descansos automáticos, los ajustes de sonido y notificaciones, tu lista de tareas, la pista lo-fi que te gustó, el volumen y tus preferencias de tema e idioma. Estos datos nunca salen de tu dispositivo y nunca se envían a nuestros servidores. Puedes borrarlos en cualquier momento limpiando los datos del sitio en tu navegador.',
	'privacy.sec3Title': 'Analítica y cookies',
	'privacy.sec3Body':
		'Cute Timer no usa cookies de seguimiento, cookies publicitarias ni scripts de analítica de terceros. No tenemos ningún interés en seguirte por internet.',
	'privacy.sec4Title': 'Servicios de terceros',
	'privacy.sec4Body':
		'Nuestras páginas cargan la fuente Baloo 2 desde Google Fonts y, cuando reproduces música, transmiten dos archivos de audio lo-fi desde nuestro propio alojamiento. Estos servicios pueden procesar tu dirección IP como parte del tráfico normal de internet. No controlamos sus prácticas de privacidad y te animamos a revisar sus políticas.',
	'privacy.sec5Title': 'Notificaciones',
	'privacy.sec5Body':
		'Si activas las notificaciones del navegador, es tu navegador quien gestiona el permiso y la entrega localmente. Nunca recibimos tus datos de notificación.',
	'privacy.sec6Title': 'Privacidad de los niños',
	'privacy.sec6Body':
		'Como no recopilamos ningún dato personal, Cute Timer es seguro para todos, incluidos los niños. Si crees que tu hijo nos ha compartido información personal a través de un mensaje de contacto, por favor escríbenos y la eliminaremos rápidamente.',
	'privacy.sec7Title': 'Cambios a esta política',
	'privacy.sec7Body':
		'Podemos actualizar esta política de vez en cuando. Cuando lo hagamos, revisaremos la fecha de «última actualización» de arriba. Vuelve a esta página para ver la versión más reciente.',
	'privacy.sec8Title': 'Contacto',
	'privacy.sec8Prefix': '¿Preguntas sobre privacidad? Nos encantaría escucharte en',

	/* Terms body */
	'terms.introAfterDate': 'Al acceder o usar',
	'terms.introSuffix':
		'«Cute Timer», «el Servicio»), aceptas estos términos. Si no estás de acuerdo, por favor no uses el Servicio.',
	'terms.sec1Title': '1. Uso del Servicio',
	'terms.sec1Body':
		'Cute Timer es una herramienta gratuita proporcionada para tu uso personal y no comercial. Puedes usarla para ejecutar temporizadores, gestionar una lista de tareas y escuchar nuestras pistas lo-fi mientras trabajas. Aceptas no hacer un mal uso del Servicio, no intentar interrumpirlo ni usarlo para ningún fin ilegal.',
	'terms.sec2Title': '2. Sin cuentas, sin datos',
	'terms.sec2Body':
		'El Servicio funciona por completo en tu navegador. No creamos cuentas ni almacenamos tu lista de tareas o ajustes en nuestros servidores. Tus datos viven en el almacenamiento local de tu navegador y eres responsable de respaldarlos (o simplemente dejarlos ir) como mejor te parezca.',
	'terms.sec3Title': '3. Propiedad intelectual',
	'terms.sec3Body':
		'El nombre Cute Timer, el logotipo, la mascota («Pommy»), las ilustraciones y todo el contenido de este sitio son nuestra propiedad o la de sus respectivos dueños. No puedes copiar, modificar, distribuir ni revender ninguna parte del Servicio o de su diseño sin permiso.',
	'terms.sec4Title': '4. El Servicio se proporciona «tal cual»',
	'terms.sec4Body':
		'Cute Timer se proporciona de forma gratuita y «tal cual», sin garantías de ningún tipo, expresas o implícitas. No garantizamos que el Servicio sea ininterrumpido, sin errores o esté disponible en todo momento. Usas el Servicio bajo tu propio riesgo.',
	'terms.sec5Title': '5. Limitación de responsabilidad',
	'terms.sec5Body':
		'En la máxima medida permitida por la ley, Cute Timer y sus creadores no serán responsables de daños indirectos, incidentales o consecuentes derivados de tu uso — o tu imposibilidad de usar — el Servicio. Esto incluye plazos incumplidos, productividad perdida o una siesta inesperada que duró demasiado.',
	'terms.sec6Title': '6. Cambios a estos términos',
	'terms.sec6Body':
		'Podemos actualizar estos términos de vez en cuando. Continuar usando el Servicio después de que se publiquen cambios significa que aceptas los términos actualizados.',
	'terms.sec7Title': '7. Contacto',
	'terms.sec7Prefix': '¿Tienes una pregunta sobre estos términos? Escríbenos a',

	/* Contact body */
	'contact.intro':
		'¿Preguntas, ideas de funciones, o solo quieres decirle a Pommy el tomate que está haciendo un gran trabajo? Nos encantaría saber de ti de verdad.',
	'contact.nameLabel': 'Tu nombre',
	'contact.namePlaceholder': 'Pommy el Tomate',
	'contact.emailLabel': 'Tu correo electrónico',
	'contact.emailPlaceholder': 'tu@ejemplo.com',
	'contact.messageLabel': 'Tu mensaje',
	'contact.messagePlaceholder': 'Cuéntanos qué tienes en mente…',
	'contact.submit': 'Enviar mensaje ♡',
	'contact.sending': 'Enviando…',
	'contact.success': '¡Enviado! Gracias por tu mensaje ♡',
	'contact.error': 'Algo salió mal. Inténtalo de nuevo.',
	'contact.directTitle': '¿Prefieres escribirnos directamente?',
	'contact.directPrefix': 'Siempre puedes escribirnos a',
	'contact.directSuffix': 'Leemos cada mensaje y respondemos en cuanto Pommy nos deja tomar un descanso.',
	'contact.copyEmail': 'Copiar dirección de correo',
	'contact.copied': '¡Copiado!',
	'contact.subjectFrom': 'Mensaje de',
	'contact.subjectFallback': 'un visitante amigable',
	'contact.bodyName': 'Nombre',
	'contact.bodyEmail': 'Correo electrónico',
};

export default es;
