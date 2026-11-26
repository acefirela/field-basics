// Topics and cards. Every text is [English, Spanish].
const TOPICS = [
  { id: 'sprinkler', icon: 'pendent',   n: ['Sprinkler parts', 'Partes de rociadores'],            b: ['Heads, valves and what is on the riser', 'Rociadores, válvulas y lo que hay en el riser'] },
  { id: 'alarm',     icon: 'pull',      n: ['Fire alarm parts', 'Partes de la alarma'],            b: ['The panel and the devices that report to it', 'El panel y los dispositivos conectados'] },
  { id: 'tools',     icon: 'pipewrench',n: ['Tools', 'Herramientas'],                              b: ['What is in the truck and what it is for', 'Lo que hay en la camioneta y para qué sirve'] },
  { id: 'standpipe', icon: 'hosevalve', n: ['Standpipes and pumps', 'Standpipes y bombas'],        b: ['Hose valves, PRVs, fire pumps and hydrants', 'Válvulas de manguera, PRV, bombas e hidrantes'] },
  { id: 'lights',    icon: 'exitsign',  n: ['Emergency and exit lights', 'Luces de emergencia y salida'], b: ['Fixtures, batteries and the test button', 'Lámparas, baterías y el botón de prueba'] },
  { id: 'words',     icon: 'psi',       n: ['Trade words', 'Palabras del oficio'],                 b: ['Abbreviations and terms you will hear every day', 'Abreviaturas y términos que oirás todos los días'] },
  { id: 'safety',    icon: 'hardhat',   n: ['Safety basics', 'Seguridad básica'],                  b: ['Gear and habits that keep you safe on site', 'Equipo y hábitos para trabajar seguro'] }
];

const CARDS = [];
// Part or tool: id, topic, English name, Spanish name, what it does (en, es), memory tip (en, es)
function C(id, t, en, es, den, des, men, mes) {
  CARDS.push({ id, t, n: [en, es], d: [den, des], m: men ? [men, mes] : null });
}
// Word: id, tile text, term (en, es), short meaning (en, es), explanation (en, es)
function W(id, ab, en, es, xen, xes, den, des) {
  CARDS.push({ id, t: 'words', ab, n: [en, es], x: [xen, xes], d: [den, des], m: null });
}

/* ---------- sprinkler parts ---------- */
C('pendent', 'sprinkler', 'Pendent sprinkler head', 'Rociador colgante (pendent)',
  'Hangs down from the pipe. The plate at the bottom spreads the water in a circle. Common in finished ceilings.',
  'Cuelga de la tubería. El plato de abajo reparte el agua en círculo. Común en techos terminados.',
  'Pendent sounds like pendant, a necklace. It hangs.', 'Pendent suena a pendiente, como un collar. Cuelga.');
C('upright', 'sprinkler', 'Upright sprinkler head', 'Rociador montante (upright)',
  'Stands on top of the pipe. Water shoots up, hits the plate and falls like an umbrella. You see it where the pipe is exposed, like garages.',
  'Va parado encima de la tubería. El agua sube, pega en el plato y cae como paraguas. Se ve donde la tubería está expuesta, como en estacionamientos.',
  'Plate on top, pipe below. It stands up.', 'Plato arriba, tubería abajo. Va parado.');
C('sidewall', 'sprinkler', 'Sidewall sprinkler head', 'Rociador de pared (sidewall)',
  'Mounted on a wall near the ceiling. It throws water out across the room. Common in hallways and small rooms.',
  'Va en la pared, cerca del techo. Lanza el agua hacia el cuarto. Común en pasillos y cuartos chicos.',
  'It sticks out of the side of a wall.', 'Sale de un lado, de la pared.');
C('concealed', 'sprinkler', 'Concealed sprinkler head', 'Rociador oculto (concealed)',
  'Hidden above the ceiling behind a flat cover plate. Heat makes the plate fall off, then the head drops down and sprays.',
  'Está escondido arriba del techo, detrás de una tapa plana. Con el calor la tapa se cae, el rociador baja y rocía.',
  'A painted or caulked cover plate is a deficiency. It may not fall off.', 'Una tapa pintada o sellada es una deficiencia. Puede no caerse.');
C('escutcheon', 'sprinkler', 'Escutcheon', 'Escudo (escutcheon)',
  'The trim ring that covers the hole in the ceiling or wall around a sprinkler head.',
  'El aro que tapa el hueco del techo o la pared alrededor del rociador.',
  'Say it es-KUH-chun. Missing ones get written up.', 'Se dice es-CÁ-chon. Si falta, se anota en el reporte.');
C('bulb', 'sprinkler', 'Glass bulb and fusible link', 'Bulbo de vidrio y fusible',
  'The part that feels the heat. The liquid in the bulb expands and breaks the glass, or the solder in the link melts. Only the heads that get hot open, not all of them.',
  'La parte que siente el calor. El líquido del bulbo se expande y rompe el vidrio, o la soldadura del fusible se derrite. Solo se abren los rociadores que se calientan, no todos.',
  'Red bulb is the most common, about 155°F. Never bump a bulb.', 'El bulbo rojo es el más común, unos 155°F. Nunca golpees un bulbo.');
C('riser', 'sprinkler', 'System riser', 'Columna principal (riser)',
  'The main vertical pipe that feeds the sprinkler system. The control valve, gauges, main drain and flow switch are usually here.',
  'El tubo vertical principal que alimenta el sistema de rociadores. Aquí suelen estar la válvula de control, los manómetros, el drenaje principal y el interruptor de flujo.',
  'Find the riser first on every sprinkler job.', 'En cada trabajo de rociadores, primero encuentra el riser.');
C('osy', 'sprinkler', 'OS&Y gate valve', 'Válvula de compuerta OS&Y',
  'A control valve that shuts off the water to the system. OS&Y means Outside Screw and Yoke.',
  'Una válvula de control que corta el agua del sistema. OS&Y significa Outside Screw and Yoke (tornillo exterior y yugo).',
  'Stem sticking out = open. Stem in = closed.', 'Vástago salido = abierta. Vástago metido = cerrada.');
C('butterfly', 'sprinkler', 'Butterfly valve', 'Válvula mariposa',
  'A control valve with a disc inside that turns. The indicator on top shows OPEN or SHUT. Most have a tamper switch built in.',
  'Una válvula de control con un disco que gira por dentro. El indicador de arriba dice OPEN o SHUT. Casi todas traen el tamper integrado.',
  'Read the indicator, not the wheel.', 'Lee el indicador, no el volante.');
C('check', 'sprinkler', 'Check valve', 'Válvula de retención (check)',
  'Lets water flow one way only, toward the sprinklers. It keeps system water from going back into the supply.',
  'Deja pasar el agua en un solo sentido, hacia los rociadores. Evita que el agua del sistema regrese al suministro.',
  'The arrow on the body shows the flow direction.', 'La flecha en el cuerpo marca el sentido del flujo.');
C('gauge', 'sprinkler', 'Pressure gauge', 'Manómetro',
  'Shows the water pressure in PSI. A riser usually has one for the supply side and one for the system side.',
  'Muestra la presión del agua en PSI. Un riser suele tener uno del lado del suministro y otro del lado del sistema.',
  'Check the date. Gauges are replaced or tested every 5 years.', 'Revisa la fecha. Los manómetros se cambian o se prueban cada 5 años.');
C('maindrain', 'sprinkler', 'Main drain valve', 'Válvula de drenaje principal',
  'Drains the system. In the main drain test you open it all the way and watch the supply gauge to see if the water supply is still good.',
  'Vacía el sistema. En la prueba de drenaje principal se abre por completo y se observa el manómetro del suministro para ver si el suministro de agua sigue bien.',
  'Know where the water goes before you open it.', 'Antes de abrirla, averigua a dónde va el agua.');
C('itv', 'sprinkler', "Inspector's test valve", 'Válvula de prueba del inspector',
  'A small valve that lets out about as much water as one sprinkler head. You open it to prove the flow switch sends the alarm.',
  'Una válvula chica que suelta más o menos el agua de un solo rociador. Se abre para comprobar que el interruptor de flujo manda la alarma.',
  'One head of water, one alarm.', 'Agua de un rociador, una alarma.');
C('flowswitch', 'sprinkler', 'Water flow switch', 'Interruptor de flujo (flow switch)',
  'A paddle inside the pipe. When water moves, the paddle moves and the switch sends an alarm to the fire alarm panel.',
  'Una paleta dentro del tubo. Cuando el agua corre, la paleta se mueve y el interruptor manda una alarma al panel.',
  'Flow = fire alarm.', 'Flujo = alarma de incendio.');
C('tamper', 'sprinkler', 'Tamper switch', 'Interruptor de supervisión (tamper)',
  'Watches a control valve. If someone starts to close the valve, it sends a supervisory signal to the panel.',
  'Vigila una válvula de control. Si alguien empieza a cerrarla, manda una señal de supervisión al panel.',
  'Tamper = someone touched the valve.', 'Tamper = alguien movió la válvula.');
C('fdc', 'sprinkler', 'Fire department connection (FDC)', 'Conexión para bomberos (FDC)',
  'Hose inlets on the outside of the building. The fire engine pumps extra water into the sprinklers or standpipes here.',
  'Entradas para manguera por fuera del edificio. Aquí el camión de bomberos mete más agua a los rociadores o standpipes.',
  'Caps on, nothing blocking it, sign readable.', 'Con tapas, sin nada que estorbe y con el letrero legible.');
C('piv', 'sprinkler', 'Post indicator valve (PIV)', 'Válvula de poste indicador (PIV)',
  'A control valve on a post outside. The window reads OPEN or SHUT. It controls the underground pipe feeding the building.',
  'Una válvula de control en un poste, afuera. La ventanita dice OPEN o SHUT. Controla el tubo subterráneo que alimenta el edificio.',
  'Read the window on the post.', 'Lee la ventanita del poste.');
C('bell', 'sprinkler', 'Water flow bell', 'Campana de flujo de agua',
  'Rings outside the building when water is flowing in the sprinkler system.',
  'Suena afuera del edificio cuando corre agua en el sistema de rociadores.',
  null, null);
C('cabinet', 'sprinkler', 'Spare head cabinet', 'Gabinete de rociadores de repuesto',
  'A box near the riser with spare sprinkler heads for the building and the wrench that fits them.',
  'Una caja cerca del riser con rociadores de repuesto para el edificio y la llave que les queda.',
  'Count the spares and check that the wrench is there.', 'Cuenta los repuestos y revisa que esté la llave.');

/* ---------- fire alarm parts ---------- */
C('facp', 'alarm', 'Fire alarm control panel (FACP)', 'Panel de control de alarma (FACP)',
  'The brain of the fire alarm. Every device reports here. It shows alarm, supervisory and trouble, turns on the horns and signals the monitoring company.',
  'El cerebro de la alarma. Todos los dispositivos reportan aquí. Muestra alarma, supervisión y falla, activa las bocinas y avisa a la compañía de monitoreo.',
  'People just say "the panel".', 'Todos le dicen "el panel".');
C('annunciator', 'alarm', 'Annunciator', 'Anunciador',
  'A second screen for the panel, usually at the main entrance, so firefighters can see where the alarm is.',
  'Una segunda pantalla del panel, casi siempre en la entrada principal, para que los bomberos vean dónde está la alarma.',
  'It announces what the panel says.', 'Anuncia lo que dice el panel.');
C('pull', 'alarm', 'Pull station', 'Estación manual (pull station)',
  'A person pulls the handle to start the fire alarm by hand. Found near exits. You reset it with a key.',
  'Una persona jala la palanca para activar la alarma a mano. Está cerca de las salidas. Se restablece con una llave.',
  null, null);
C('smoke', 'alarm', 'Smoke detector', 'Detector de humo',
  'Senses smoke and tells the panel. It is part of the building system. Tested with test smoke.',
  'Detecta humo y le avisa al panel. Es parte del sistema del edificio. Se prueba con humo de prueba.',
  'Detector = reports to the panel.', 'Detector = reporta al panel.');
C('heat', 'alarm', 'Heat detector', 'Detector de calor',
  'Senses high heat instead of smoke. Used where smoke detectors would false alarm, like kitchens, garages and attics.',
  'Detecta calor alto en vez de humo. Se usa donde un detector de humo daría falsas alarmas, como cocinas, estacionamientos y áticos.',
  null, null);
C('duct', 'alarm', 'Duct detector', 'Detector de ducto',
  'Mounted on an air duct. It samples the air inside and shuts the fan down so smoke does not spread through the building.',
  'Va montado en un ducto de aire. Toma muestras del aire de adentro y apaga el ventilador para que el humo no se riegue por el edificio.',
  'Look for it on the roof units and in mechanical rooms.', 'Búscalo en las unidades del techo y en cuartos mecánicos.');
C('hornstrobe', 'alarm', 'Horn strobe', 'Bocina con luz (horn strobe)',
  'Warns people. The horn makes the sound and the strobe flashes for people who cannot hear it.',
  'Avisa a la gente. La bocina hace el sonido y la luz destella para quien no puede oírla.',
  'Horn = sound. Strobe = flash.', 'Horn = sonido. Strobe = destello.');
C('smokealarm', 'alarm', 'Smoke alarm (stand-alone)', 'Alarma de humo (independiente)',
  'The unit inside an apartment. It has its own sounder and battery and usually does not report to the building panel.',
  'La unidad dentro de un apartamento. Tiene su propia sirena y batería y normalmente no reporta al panel del edificio.',
  'A detector reports to the panel. An alarm works alone.', 'El detector reporta al panel. La alarma trabaja sola.');
C('batteries', 'alarm', 'Backup batteries', 'Baterías de respaldo',
  'Keep the panel running when building power fails. Usually two 12-volt batteries wired together to make 24 volts.',
  'Mantienen el panel funcionando cuando se va la luz. Normalmente son dos baterías de 12 voltios conectadas para dar 24 voltios.',
  'Look for the date written on them.', 'Busca la fecha escrita en ellas.');
C('communicator', 'alarm', 'Communicator', 'Comunicador',
  "Sends the panel's signals to the monitoring company by cellular, internet or phone line.",
  'Manda las señales del panel a la compañía de monitoreo por celular, internet o línea telefónica.',
  null, null);
C('module', 'alarm', 'Monitor module', 'Módulo monitor',
  'A small device that lets the panel watch a switch, like a flow switch or a tamper switch.',
  'Un dispositivo chico que le permite al panel vigilar un interruptor, como el de flujo o el tamper.',
  null, null);
C('doorholder', 'alarm', 'Magnetic door holder', 'Retenedor magnético de puerta',
  'A magnet that holds a fire door open. On alarm it lets go and the door swings shut.',
  'Un imán que mantiene abierta una puerta contra incendios. Con la alarma la suelta y la puerta se cierra.',
  null, null);

/* ---------- tools ---------- */
C('pipewrench', 'tools', 'Pipe wrench', 'Llave Stillson (para tubo)',
  'Teeth bite into round pipe and grip harder as you pull. Use a second wrench to hold back the other side.',
  'Los dientes muerden el tubo redondo y aprietan más al jalar. Usa una segunda llave para detener el otro lado.',
  'Never on a sprinkler head.', 'Nunca en un rociador.');
C('headwrench', 'tools', 'Sprinkler head wrench', 'Llave para rociadores',
  'Made to fit one model of sprinkler head. It grabs the flat sides of the head, not the frame or the bulb.',
  'Hecha para un modelo de rociador. Agarra las caras planas del rociador, no el marco ni el bulbo.',
  'Wrong wrench can damage the head. Use the one that fits.', 'Una llave equivocada puede dañar el rociador. Usa la que le queda.');
C('channellock', 'tools', 'Channel-lock pliers', 'Pinzas de extensión (Channellock)',
  'Pliers with a jaw that slides to different sizes. For caps, nuts and small fittings.',
  'Pinzas con una quijada que se ajusta a varios tamaños. Para tapas, tuercas y conexiones chicas.',
  null, null);
C('adjwrench', 'tools', 'Adjustable wrench', 'Llave ajustable (perico)',
  'Smooth jaws that open and close with a thumb screw. For nuts, bolts and fittings with flat sides.',
  'Quijadas lisas que abren y cierran con un tornillo. Para tuercas, tornillos y conexiones con caras planas.',
  'Flat sides: adjustable wrench. Round pipe: pipe wrench.', 'Caras planas: perico. Tubo redondo: Stillson.');
C('tape', 'tools', 'Thread seal tape', 'Cinta de teflón',
  'Wraps around pipe threads so the joint does not leak.',
  'Se enrolla en la rosca del tubo para que la unión no gotee.',
  'Wrap in the same direction you screw the fitting on.', 'Enróllala en el mismo sentido en que enroscas la conexión.');
C('multimeter', 'tools', 'Multimeter', 'Multímetro',
  'Measures voltage, resistance and continuity. Used to check batteries and alarm circuits.',
  'Mide voltaje, resistencia y continuidad. Sirve para revisar baterías y circuitos de alarma.',
  null, null);
C('smoketester', 'tools', 'Smoke detector tester', 'Probador de detectores de humo',
  'A pole with a cup that fits over the detector and sprays test smoke, so you can test from the floor.',
  'Un tubo con una copa que cubre el detector y suelta humo de prueba, para probar desde el piso.',
  null, null);
C('magnet', 'tools', 'Test magnet', 'Imán de prueba',
  'Held against the marked spot on some detectors to set them off for a test.',
  'Se acerca al punto marcado de algunos detectores para activarlos en una prueba.',
  null, null);
C('dbmeter', 'tools', 'Decibel meter', 'Decibelímetro (sonómetro)',
  'Measures how loud the horns are, in decibels (dB).',
  'Mide qué tan fuerte suenan las bocinas, en decibeles (dB).',
  null, null);
C('pitot', 'tools', 'Pitot gauge', 'Tubo pitot',
  'You hold the tip in a stream of water and the gauge reads its pressure. Used in hydrant and fire pump flow tests.',
  'Se pone la punta en el chorro de agua y el manómetro marca su presión. Se usa en pruebas de flujo de hidrantes y bombas.',
  'Say it PEE-toe.', 'Se dice PI-tó.');
C('hose', 'tools', 'Drain hose', 'Manguera de drenaje',
  'Carries water from a drain or test valve to a safe place, like a floor drain or outside.',
  'Lleva el agua de un drenaje o válvula de prueba a un lugar seguro, como una coladera o afuera.',
  null, null);
C('ladder', 'tools', 'Step ladder', 'Escalera de tijera',
  'Gets you up to heads, detectors and lights.',
  'Para alcanzar rociadores, detectores y luces.',
  'Open it fully and lock the spreaders.', 'Ábrela por completo y asegura los tirantes.');
C('screwdriver', 'tools', 'Multi-bit screwdriver', 'Destornillador multipunta',
  'Opens panels, device covers and light fixtures.',
  'Abre paneles, tapas de dispositivos y lámparas.',
  null, null);

/* ---------- standpipes and pumps ---------- */
C('standpipe', 'standpipe', 'Standpipe', 'Tubería vertical (standpipe)',
  'A vertical pipe, usually in the stairwell, with a hose valve on each floor. Firefighters connect to it instead of dragging hose up from the street.',
  'Un tubo vertical, casi siempre en la escalera, con una válvula para manguera en cada piso. Los bomberos se conectan ahí en vez de subir manguera desde la calle.',
  'A water pipe that stands in the stairs.', 'Un tubo de agua parado en la escalera.');
C('hosevalve', 'standpipe', 'Hose valve', 'Válvula para manguera',
  'The outlet on a standpipe where firefighters connect a 2½-inch hose. The cap stays on.',
  'La salida del standpipe donde los bomberos conectan una manguera de 2½ pulgadas. La tapa se queda puesta.',
  null, null);
C('prv', 'standpipe', 'Pressure reducing valve (PRV)', 'Válvula reductora de presión (PRV)',
  'Lowers the water pressure at the outlet so a hose is safe to handle. Common on the lower floors of tall buildings.',
  'Baja la presión del agua en la salida para que la manguera se pueda manejar con seguridad. Común en los pisos bajos de edificios altos.',
  'Big pressure in, safe pressure out.', 'Entra mucha presión, sale presión segura.');
C('hosecabinet', 'standpipe', 'Hose cabinet', 'Gabinete de manguera',
  'A wall cabinet holding a hose valve, and sometimes a hose or an extinguisher.',
  'Un gabinete de pared con una válvula para manguera y, a veces, una manguera o un extintor.',
  null, null);
C('roofmanifold', 'standpipe', 'Roof manifold', 'Cabezal de azotea (roof manifold)',
  'Hose outlets on the roof at the top of the standpipe. Used for flow tests.',
  'Salidas para manguera en la azotea, en la punta del standpipe. Se usan para pruebas de flujo.',
  null, null);
C('firepump', 'standpipe', 'Fire pump', 'Bomba contra incendios',
  'Boosts water pressure for the sprinklers and standpipes when city pressure is not enough. It starts by itself when pressure drops.',
  'Sube la presión del agua para rociadores y standpipes cuando la presión de la ciudad no alcanza. Arranca sola cuando baja la presión.',
  null, null);
C('controller', 'standpipe', 'Fire pump controller', 'Controlador de la bomba',
  'The cabinet that starts the fire pump automatically. It also has buttons to start and stop it by hand.',
  'El gabinete que arranca la bomba contra incendios en automático. También tiene botones para arrancarla y pararla a mano.',
  null, null);
C('jockey', 'standpipe', 'Jockey pump', 'Bomba jockey',
  'A small pump that tops off system pressure after tiny leaks, so the big fire pump does not start for nothing.',
  'Una bomba chica que repone la presión del sistema por fugas pequeñas, para que la bomba grande no arranque por nada.',
  'Small jockey, big horse: the fire pump.', 'Jockey chico, caballo grande: la bomba principal.');
C('hydrant', 'standpipe', 'Fire hydrant', 'Hidrante',
  'An outlet on the underground water main where the fire engine gets water. Hydrants on private property get tested too.',
  'Una salida de la tubería subterránea donde el camión de bomberos toma agua. Los hidrantes en propiedad privada también se prueban.',
  null, null);

/* ---------- emergency and exit lights ---------- */
C('exitsign', 'lights', 'Exit sign', 'Letrero de salida',
  'Shows the way out. It stays lit all the time and has a battery inside for power failures.',
  'Marca la salida. Está prendido todo el tiempo y tiene una batería adentro para cuando se va la luz.',
  null, null);
C('emlight', 'lights', 'Emergency light', 'Luz de emergencia',
  'Lamp heads that turn on by themselves when the power goes out. They must stay on for 90 minutes.',
  'Lámparas que se prenden solas cuando se va la luz. Deben durar prendidas 90 minutos.',
  'People call it a bug-eye.', 'Le dicen "bug-eye" (ojos de insecto).');
C('combo', 'lights', 'Combo unit', 'Unidad combinada (combo)',
  'An exit sign and emergency lights in one fixture.',
  'Un letrero de salida y luces de emergencia en una sola unidad.',
  null, null);
C('testbutton', 'lights', 'Test button', 'Botón de prueba',
  'Press it and the fixture switches to battery. A quick press checks the lamps. The yearly test runs on battery for 90 minutes.',
  'Al presionarlo, la unidad cambia a batería. Una presión rápida revisa las lámparas. La prueba anual corre con batería 90 minutos.',
  null, null);
C('lightbattery', 'lights', 'Fixture battery', 'Batería de la lámpara',
  'The rechargeable battery inside an exit sign or emergency light. If the lights die early in the test, this is usually why.',
  'La batería recargable dentro de un letrero de salida o luz de emergencia. Si las luces se apagan antes de tiempo en la prueba, casi siempre es por esto.',
  null, null);

/* ---------- safety basics ---------- */
C('hardhat', 'safety', 'Hard hat', 'Casco',
  'Protects your head from pipe, fittings and low ceilings. Wear it wherever the site asks for it.',
  'Protege tu cabeza de tubos, conexiones y techos bajos. Úsalo donde el sitio lo pida.',
  null, null);
C('glasses', 'safety', 'Safety glasses', 'Lentes de seguridad',
  'Keep rust, water and debris out of your eyes. Wear them any time you open a valve or work overhead.',
  'Evitan que te caiga óxido, agua o basura en los ojos. Úsalos siempre que abras una válvula o trabajes hacia arriba.',
  null, null);
C('gloves', 'safety', 'Work gloves', 'Guantes de trabajo',
  'Protect your hands from sharp threads, hot pipe and dirty water.',
  'Protegen tus manos de roscas filosas, tubos calientes y agua sucia.',
  null, null);
C('ear', 'safety', 'Hearing protection', 'Protección auditiva',
  'Horns and pump rooms are loud. Wear it during alarm and pump tests.',
  'Las bocinas y los cuartos de bombas son muy ruidosos. Úsala en pruebas de alarma y de bombas.',
  null, null);
C('vest', 'safety', 'Safety vest', 'Chaleco reflectante',
  'Makes you easy to see in parking garages and near the street.',
  'Hace que te vean fácil en estacionamientos y cerca de la calle.',
  null, null);
C('threepoints', 'safety', 'Three points of contact', 'Tres puntos de contacto',
  'On a ladder, keep two hands and one foot, or two feet and one hand, on it at all times.',
  'En una escalera, mantén siempre dos manos y un pie, o dos pies y una mano, en contacto.',
  'Tools go up in a pouch or on a rope, not in your hand.', 'Las herramientas suben en una bolsa o con cuerda, no en la mano.');
C('wetfloor', 'safety', 'Wet floor sign', 'Letrero de piso mojado',
  'Put it out before you drain or test where water can reach a walkway.',
  'Ponlo antes de drenar o probar donde el agua pueda llegar a un pasillo.',
  null, null);
C('tag', 'safety', 'Out-of-service tag', 'Etiqueta de fuera de servicio',
  'Hangs on a valve or device that is shut off or not working, so nobody thinks the system is ready.',
  'Se cuelga en una válvula o dispositivo que está cerrado o no funciona, para que nadie crea que el sistema está listo.',
  null, null);
C('ontest', 'safety', 'Put the system on test', 'Poner el sistema en prueba',
  'Before testing, the monitoring company is told, so they do not send the fire department. When you finish, the system goes back in service.',
  'Antes de probar se le avisa a la compañía de monitoreo, para que no mande a los bomberos. Al terminar, el sistema regresa a servicio.',
  'Ask your lead who makes the call.', 'Pregunta a tu líder quién hace la llamada.');
C('valvesopen', 'safety', 'Valves open before you leave', 'Válvulas abiertas antes de irte',
  'A closed valve means no water in a fire. Before leaving, every control valve is open and the panel is normal.',
  'Una válvula cerrada significa que no hay agua en un incendio. Antes de irte, todas las válvulas de control quedan abiertas y el panel en normal.',
  'Last look: valves open, panel normal.', 'Última mirada: válvulas abiertas, panel normal.');

/* ---------- trade words ---------- */
W('reg4', 'REG 4', 'Regulation 4', 'Regulación 4',
  'LAFD rule for testing building fire systems', 'Regla del LAFD para probar los sistemas contra incendios de un edificio',
  "The Los Angeles Fire Department rule that says a building's fire protection equipment must be tested on a schedule by a certified tester.",
  'La regla del Departamento de Bomberos de Los Ángeles que exige probar el equipo contra incendios de un edificio cada cierto tiempo con un probador certificado.');
W('title19', 'T-19', 'Title 19', 'Título 19',
  'California state fire safety regulations', 'Reglamento estatal de California sobre seguridad contra incendios',
  'State regulations from the State Fire Marshal. They cover how often sprinkler systems are inspected and tested.',
  'Reglamento estatal del State Fire Marshal. Indica cada cuánto se inspeccionan y prueban los sistemas de rociadores.');
W('nfpa25', 'NFPA 25', 'NFPA 25', 'NFPA 25',
  'Standard for testing sprinklers, standpipes and fire pumps', 'Norma para probar rociadores, standpipes y bombas',
  'The national standard for inspecting, testing and maintaining water-based fire protection systems.',
  'La norma nacional para inspeccionar, probar y mantener los sistemas contra incendios a base de agua.');
W('nfpa72', 'NFPA 72', 'NFPA 72', 'NFPA 72',
  'The national fire alarm code', 'El código nacional de alarmas contra incendios',
  'The national code for fire alarm systems, including how they are tested.',
  'El código nacional para sistemas de alarma contra incendios, incluyendo cómo se prueban.');
W('lafd', 'LAFD', 'LAFD', 'LAFD',
  'Los Angeles Fire Department', 'Departamento de Bomberos de Los Ángeles',
  'The fire department for the City of Los Angeles. It enforces Regulation 4.',
  'El departamento de bomberos de la Ciudad de Los Ángeles. Hace cumplir la Regulación 4.');
W('ahj', 'AHJ', 'AHJ', 'AHJ',
  'Authority Having Jurisdiction', 'Autoridad competente (Authority Having Jurisdiction)',
  'The agency that enforces the fire rules where the building is. In the City of Los Angeles that is the LAFD.',
  'La agencia que hace cumplir las reglas contra incendios donde está el edificio. En la Ciudad de Los Ángeles es el LAFD.');
W('psi', 'PSI', 'PSI', 'PSI',
  'Pounds per square inch', 'Libras por pulgada cuadrada',
  'How pressure is measured. It is what the gauges read.',
  'Así se mide la presión. Es lo que marcan los manómetros.');
W('gpm', 'GPM', 'GPM', 'GPM',
  'Gallons per minute', 'Galones por minuto',
  'How flow is measured: how much water is moving.',
  'Así se mide el flujo: cuánta agua está pasando.');
W('static', 'STATIC', 'Static pressure', 'Presión estática',
  'Pressure with no water flowing', 'Presión sin agua corriendo',
  'The gauge reading while everything is closed and still.',
  'Lo que marca el manómetro cuando todo está cerrado y quieto.');
W('residual', 'RESIDUAL', 'Residual pressure', 'Presión residual',
  'Pressure while water is flowing', 'Presión mientras corre el agua',
  'The gauge reading with the drain or outlet open. It is lower than static.',
  'Lo que marca el manómetro con el drenaje o la salida abierta. Es más baja que la estática.');
W('sigalarm', 'ALARM', 'Alarm signal', 'Señal de alarma',
  'Fire: smoke, heat, a pull station or water flow', 'Incendio: humo, calor, estación manual o flujo de agua',
  'The panel thinks there is a fire. The horns sound and the fire department is called.',
  'El panel cree que hay un incendio. Suenan las bocinas y se llama a los bomberos.');
W('supervisory', 'SUPV', 'Supervisory signal', 'Señal de supervisión',
  'Part of the fire system is not in its normal position', 'Una parte del sistema no está en su posición normal',
  'Example: a control valve is being closed. It needs attention but it is not a fire.',
  'Ejemplo: se está cerrando una válvula de control. Necesita atención, pero no es un incendio.');
W('trouble', 'TROUBLE', 'Trouble signal', 'Señal de falla (trouble)',
  'A problem with the alarm system itself', 'Un problema del propio sistema de alarma',
  'Example: a broken wire, a low battery or lost power.',
  'Ejemplo: un cable roto, batería baja o falta de corriente.');
W('deficiency', 'DEFICIENCY', 'Deficiency', 'Deficiencia',
  'Something that fails the test or does not meet code', 'Algo que no pasa la prueba o no cumple el código',
  'It goes in the report with a photo and has to be repaired.',
  'Va en el reporte con foto y se tiene que reparar.');
W('impairment', 'IMPAIRMENT', 'Impairment', 'Sistema fuera de servicio (impairment)',
  'A system, or part of one, that is shut off or will not work', 'Un sistema, o una parte, que está cerrado o no funciona',
  'The building has less protection until it is fixed.',
  'El edificio tiene menos protección hasta que se arregle.');
W('wet', 'WET', 'Wet pipe system', 'Sistema de tubería húmeda',
  'Sprinkler pipes that are always full of water', 'Tubería de rociadores que siempre está llena de agua',
  'The most common sprinkler system. Water comes out as soon as a head opens.',
  'El sistema de rociadores más común. El agua sale en cuanto se abre un rociador.');
W('dry', 'DRY', 'Dry pipe system', 'Sistema de tubería seca',
  'Sprinkler pipes that hold air until a head opens', 'Tubería de rociadores que tiene aire hasta que se abre un rociador',
  'Used where pipes could freeze. The air goes out first, then the water follows.',
  'Se usa donde la tubería se podría congelar. Primero sale el aire y luego llega el agua.');
W('central', 'CENTRAL', 'Central station', 'Estación central (monitoreo)',
  'The company that watches the alarm signals 24 hours a day', 'La compañía que vigila las señales de alarma las 24 horas',
  "When a signal comes in, they call the fire department and the building's contacts.",
  'Cuando llega una señal, llaman a los bomberos y a los contactos del edificio.');
