const cities = [
  {
    "id": "porto",
    "name": "Oporto",
    "en": "PORTO",
    "dates": "09.12 — 09.14",
    "nights": 3,
    "color": "#e7cb83",
    "symbol": "♡",
    "stay": "Bolhão／São Bento",
    "intro": "Oporto es una ciudad portuaria en la desembocadura del río Duero y la segunda ciudad más grande de Portugal. Colinas, techos de tejas rojas, tejas azules y blancas y un paseo marítimo relajado definen su carácter. Su centro histórico fue declarado Patrimonio de la Humanidad por la UNESCO en 1996."
  },
  {
    "id": "lisbon",
    "name": "Lisboa",
    "en": "LISBON",
    "dates": "09.15 — 09.17",
    "nights": 3,
    "color": "#bacfd7",
    "symbol": "≈",
    "stay": "Baixa/Chiado, dar prioridad a los que están cerca del metro",
    "intro": "Lisboa es la capital de Portugal y, como Roma, es conocida como la Ciudad de las Siete Colinas. Los tranvías amarillos, funiculares y ascensores ayudan a recorrer sus pendientes. Sus callejuelas históricas invitan a caminar sin prisas. Dedica un día a Sintra y elige los puntos que más te interesen entre Belém y el casco antiguo."
  },
  {
    "id": "algarve",
    "name": "Algarve",
    "en": "ALGARVE",
    "dates": "09.18 — 09.19",
    "nights": 2,
  "car": true,
    "color": "#b7d5cf",
    "symbol": "≈",
    "stay": "Lagos/Portimão (cerca del muelle de salida del tour en barco)",
    "intro": "Quédese dos noches, con un día completo para un viaje en barco por la costa de Benagil."
  },
  {
    "id": "seville",
    "name": "Sevilla",
    "en": "SEVILLE",
    "dates": "09.20 — 09.21",
    "nights": 2,
    "color": "#c7d1af",
    "symbol": "❋",
    "stay": "Santa Cruz／Centro",
    "intro": "Sevilla encabezó la lista de ciudades Best in Travel 2018 de Lonely Planet. Su oficina de turismo describe unos 300 días de sol al año; El Alcázar y la Plaza de España han aparecido en Juego de Tronos y Star Wars: Episodio II. El Alcázar, la catedral y Santa Cruz están muy juntos en el casco antiguo. La Plaza de España se encuentra fuera de ella; utilizar el transporte cuando esté cansado. Después de cruzar desde el sur de Portugal, concéntrate en el palacio y la catedral."
  },
  {
    "id": "granada",
    "name": "Granada",
    "en": "GRANADA",
    "dates": "09.22 — 09.23",
    "nights": 2,
    "color": "#e8ad95",
    "symbol": "✿",
    "stay": "Área centro／catedral",
    "intro": "Viaja directamente desde Sevilla y reserva un día completo para la Alhambra."
  },
  {
    "id": "madrid",
    "name": "Madrid",
    "en": "MADRID",
    "dates": "09.24 — 09.26",
    "nights": 3,
    "color": "#f4bd4b",
    "symbol": "☀",
    "stay": "Las Letras／Alrededores de Retiro",
    "intro": "Deje tiempo para el Palacio Real, los museos de arte y Toledo."
  },
  {
    "id": "barcelona",
    "name": "Barcelona",
    "en": "BARCELONA",
    "dates": "09.27 — 09.30",
    "nights": 3,
    "color": "#d9ad83",
    "symbol": "✺",
    "stay": "Eixample／cerca del metro",
    "intro": "Termina con la arquitectura de Gaudí y el Mediterráneo.",
    "caution": "En el metro, Sants, Las Ramblas, el Barrio Gótico, la Sagrada Familia y la Barceloneta, lleva el bolso cerrado y delante del cuerpo. No dejes el móvil sobre la mesa ni lo guardes en el bolsillo trasero. Si alguien te distrae, protege primero tus pertenencias. Lleva el pasaporte original en un bolsillo interior cerrado o una riñonera oculta, separado del móvil y la cartera. Guarda también una copia digital y otra en el alojamiento."
  }
];
const plan = [
  [
    "transit",
    "Salida de Taipei hacia Portugal",
    "Viaje al aeropuerto de Taoyuan para realizar el check-in y dejar el equipaje.",
    "Vuela desde Taipei hacia Oporto; Las conexiones dependen del billete reservado.",
    "Vuelo nocturno o traslado; planeo llegar al día siguiente.",
    ""
  ],
  [
    "porto",
    "Llegada a Oporto: orilla del río y paseo opcional por Gaia",
    "Traslado desde el Aeropuerto de Oporto, dejar equipaje y descansar. No reserve una visita programada a la bodega el día de su llegada.",
    "Si su vuelo llega temprano y se siente bien, camine desde Ribeira a través de la plataforma inferior del puente hasta el distrito de bodegas de Gaia. Una degustación sencilla sin cita previa es opcional; No agregue subidas a la torre.",
    "Cena cerca de tu alojamiento o del río. Si está cansado, tome el transporte de regreso y evite cruzar el puente.",
    "Quédate en Oporto. El descanso es lo primero; Gaia y degustación son opcionales. Cancelarlos después de retrasos en lugar de obligarlos a hacerlo mañana."
  ],
  [
    "porto",
    "Casco antiguo y Librería Lello; Atardecer en el Jardim do Morro",
    "Reserve la primera plaza adecuada en la Livraria Lello. Luego vea la cercana Iglesia del Carmo y la Torre de los Clérigos; Subir a la torre es opcional.",
    "Visite la estación São Bento y la catedral de Oporto, luego almuerce y descanse. Elija como máximo una iglesia o cafetería con azulejos adicional si está en su camino.",
    "Cruza la plataforma superior del puente o toma el Metro D hasta Jardim do Morro para ver el atardecer. Utilice el transporte de regreso si es necesario; no agregue sótanos u otro circuito frente al mar inferior.",
    "Quédate en Oporto. Dividido hoy entre las vistas del casco antiguo y la puesta de sol, con aproximadamente 4 a 6 km de caminata reducibles en metro. El barrio de las bodegas es ahora una opción para el día de llegada."
  ],
  [
    "porto",
    "Valle del Duero: un día completo entre viñedos",
    "Únase a una excursión de un día desde Oporto al valle del Duero, con tiempo para fotografías del valle y los viñedos.",
    "Visite su bodega reservada previamente y almuerce; un breve crucero por el río depende del paquete turístico.",
    "Regrese a Oporto para una cena sencilla y haga las maletas para mañana.",
    "Un recorrido de día completo el martes 14 de septiembre, que durará entre 9 y 11 horas. No agregue visitas turísticas a la ciudad. Confirmar que la bodega abre los martes; Las actividades de cosecha están sujetas a la bodega y la temporada. Los no bebedores pueden solicitar alternativas."
  ],
  [
    "lisbon",
    "Tren matinal a Lisboa",
    "Elija un servicio matutino CP Alfa Pendular o Intercidades desde Porto Campanhã a Lisboa.",
    "Calcula entre 3 y 3,5 horas en tren, más los traslados en ambos extremos. Deja tu equipaje, almuerza y ​​descansa.",
    "Explore Baixa y Chiado a un ritmo tranquilo por la tarde, seguido de la cena.",
    "Salida de Oporto el 15 de septiembre después de tres noches, del 12 al 14 de septiembre. Elige un servicio de mañana cuando se abra el horario; no se supone una salida exacta."
  ],
  [
    "lisbon",
    "Belém y el sabor de la vieja Lisboa",
    "Visite el Monasterio de los Jerónimos a la hora reservada y luego haga una parada para tomar un pastel de Belém.",
    "Dependiendo de la energía, elija el paseo marítimo de Belém, incluidos los exteriores del Monumento a los Descubrimientos y la Torre de Belém, O regrese a Alfama y el mirador de Santa Luzia. Ambas áreas son opcionales, no obligatorias.",
    "Descanse en su alojamiento. Para el fado, reserve un lugar pequeño donde pueda cenar y escuchar, y evite quedarse muy tarde.",
    "Quédate en Lisboa. Concéntrese en lugares seleccionados, dejando tiempo para el almuerzo, los traslados y el descanso. El monasterio normalmente cierra los lunes; esta visita es el jueves 16 de septiembre. El Museo Nacional del Azulejo permanece cerrado por obras; manténgalo fuera del itinerario de visita obligada y no compre boletos con anticipación."
  ],
  [
    "lisbon",
    "Sintra: palacios en la colina",
    "Tome el tren hasta Sintra. Reserve una visita programada al Palacio de Pena y organice el traslado cuesta arriba.",
    "Después del almuerzo, elige Quinta da Regaleira o un paseo por el casco antiguo según tus energías.",
    "Regrese a Lisboa y haga las maletas para el viaje de mañana hacia el sur.",
    "Quédate en Lisboa. Regala el 17 de septiembre a Sintra, con el Palacio de Pena como visita principal y la Regaleira opcional. No agregues Cabo da Roca a este día completo."
  ],
  [
    "algarve",
    "Al sur del Algarve, luego una tarde costera tranquila",
    "Tome un temprano CP Alfa Pendular o Intercidades hasta Tunes, luego un tren local o un taxi hasta Lagos o Portimão. Se estima que solo el tramo ferroviario Lisboa-Tunes dura entre 2,5 y 3,5 horas.",
    "Calcular medio día incluyendo conexiones, traslado al hotel y equipaje; aproximadamente de 3,5 a 5 horas o más puerta a puerta. Elija un paseo por la playa cercana. Solo si es temprano y tiene energía, tome un taxi hasta una sección corta del Sendero de los Siete Valles Colgantes.",
    "Deje los senderos de los acantilados antes de que oscurezca, coma cerca de su hotel y consulte las actualizaciones del muelle, el mar y los términos de cancelación de mañana.",
    "Opción de coche: alquila un coche en Lagos o Portimão durante dos días (recogida la tarde del 18/9, devolución la mañana del 20/9) para unir los Siete Valles Colgantes, Benagil y la Praia da Marinha sin esperar traslados. Añade el dispositivo de peaje electrónico al alquilar y lleva el permiso internacional de conducir con el carné taiwanés. Quédese en Lagos o Portimão, no en Faro. Hoy no habrá un segundo viaje a la cueva. El sendero es opcional y requiere transporte de regreso y luz natural. Pasar el viaje en barco sencillo a hoy sólo si llegas temprano, estás instalado y el operador lo recomienda para las condiciones de mañana; No reservar ambos días."
  ],
  [
    "algarve",
    "Una excursión a Benagil, con tiempo de costa opcional.",
    "Realice el recorrido en barco con licencia por la mañana si las condiciones lo permiten. La mañana no garantiza aguas más tranquilas ni mejor luz. Reserva solo una actividad en la cueva.",
    "Espere entre 1,5 y 2 horas en el agua más el check-in y los traslados. Añade Praia da Marinha sólo si el muelle real y tu energía lo permiten; Los muelles de Lagos o Portimão no se encuentran a pocos pasos de la playa.",
    "Regrese a su alojamiento, descanse y haga las maletas para el cruce fronterizo de mañana.",
    "Con coche de alquiler, conduce hasta el punto de encuentro de Benagil o Carvoeiro y sigue a la Praia da Marinha después del barco; en septiembre los aparcamientos de las playas son pequeños, así que llega temprano. El plan principal sigue siendo un paseo en barco. Un recorrido en kayak es una alternativa solo si lo permiten las reglas vigentes y está dirigido por un operador autorizado; Confirmar clima, punto de encuentro y precio. No se permite remar de forma independiente, nadar en la cueva o desembarcar en su playa. Si se cancela, elija el horario de costa terrestre, no un recorrido de reemplazo el 20 de septiembre."
  ],
  [
    "seville",
    "Día fronterizo: autocar por la mañana o traslado privado.",
    "No hay ningún tren transfronterizo directo desde el sur de Portugal a Andalucía. Opción A: consulte primero los autobuses matutinos a Sevilla desde cerca de su alojamiento; de lo contrario, conéctese a través de Faro o Albufeira para ALSA o FlixBus.",
    "Para la opción A, calcule aproximadamente entre 2,5 y 4 horas en el autobús Faro-Sevilla, dependiendo de las paradas, más los traslados al hotel y la espera. La opción B es un traslado privado de hotel a hotel: planifique unas 3 a 4 horas o más desde Lagos/Portimão, no la estimación más corta de Faro.",
    "Regístrese, dé un breve paseo local para tomar tapas y descansar. Hoy no hay entradas turísticas ni visitas fijas.",
    "Si alquilas coche, devuélvelo por la mañana en Lagos o Portimão y toma el autobús; no entres en España con él, así evitas la tarifa de devolución en otro país. Consultar conexiones, equipaje y horarios locales: España va una hora por delante. Obtenga una cotización de vehículo con todo incluido antes de elegir un traslado privado; dividir por los pasajeros reales. Reemplazar los costos de conexión local y autobús fronterizo en lugar de agregar ambas opciones."
  ],
  [
    "seville",
    "Mañana Alcázar y catedral; al atardecer en la Plaza de España",
    "Reserve el primer turno en el Real Alcázar y luego visite la catedral a última hora de la mañana o cerca del mediodía. Espere entre 30 y 45 minutos entre ellos para salir, caminar, hacer colas y seguridad.",
    "Almuerce y haga un descanso interior adecuado. No llenes el mediodía con Triana ni paseando por el parque.",
    "Visite la Plaza de España por la noche y luego cene.",
    "Quédate en Sevilla. Si las plazas de la catedral no encajan, acorte los jardines del palacio y proteja ambos tiempos de reserva. Sáltese las paradas opcionales antes de sacrificar el descanso."
  ],
  [
    "granada",
    "Un desayuno lento en Sevilla y luego directo a Granada.",
    "Después de un desayuno tranquilo, tome un Renfe Avant directo a Granada, normalmente entre 2,5 y 3 horas. Confirmar servicios 2027; No hagas escala en Córdoba.",
    "Dejar equipaje, comer y descansar. Visite la Catedral de Granada si su horario de apertura es adecuado y luego dé un breve paseo por las calles del mercado de la Alcaicería.",
    "Disfrute de una cena central sencilla y duerma temprano antes de la Alhambra.",
    "Se elimina la parada de Córdoba, la consigna de equipaje y el estrés de los dos billetes. Directo significa que no hay cambio de tren, ni necesariamente paradas intermedias. Si el tren no te conviene, compara con el autobús ALSA directo, unas 3-4 horas. Vea solo el exterior de la catedral si llega tarde o es agotador."
  ],
  [
    "granada",
    "Alhambra: un día para el palacio rojo",
    "Visite los Palacios Nazaríes a la hora exacta que figura en su billete; traer el pasaporte original correspondiente.",
    "Espere entre 4 y 5 horas para llegar al complejo de la Alhambra. Programe secciones de jardín en función del calor y la hora de su palacio.",
    "Si todavía tienes energía, haz una breve visita al Albaicín o al mirador en la tarde más fresca.",
    "Quédate en Granada. La hora del Palacio Nazarí prima sobre la evitación del calor. Mantenga los jardines al aire libre y los paseos por las laderas en períodos más frescos cuando sea posible; hidratarse y descansar."
  ],
  [
    "madrid",
    "Llegada a Madrid: Prado y un corto paseo por el parque",
    "Tome un tren Granada-Madrid por la mañana, con una duración estimada de 3,5 a 4,5 horas. Permita tiempo adicional para los traslados a la estación y el equipaje antes de comenzar la tarde.",
    "Realice la única visita interior principal del Prado de hoy, con una reserva paga por la tarde. Si la llegada transcurre sin problemas, agregue después una corta caminata por las cercanías del Retiro, no un recorrido completo por el parque.",
    "Alternativamente, el período libre actual de lunes a sábado es de 18:00 a 20:00, sujeto a confirmación de 2027 y colas; omita el parque si usa esta opción posterior. Come y descansa.",
    "Hoy no hay interior de palacio. Prado no aparecerá hasta el 24 de septiembre, no volverá a aparecer mañana. La entrada gratuita no significa que no haya cola. Después de retrasos, acorte o salte el museo/parque en lugar de sobrecargar automáticamente el 25 de septiembre."
  ],
  [
    "madrid",
    "Palacio Real, luego barrio literario y Puerta del Sol",
    "Reserva la primera entrada disponible al Palacio Real y dedica entre 2 y 3 horas a la visita.",
    "Almorzar en el Mercado de San Miguel sólo si ha reabierto; Los avisos actuales mencionan la restauración. De lo contrario comer cerca de la Plaza Mayor. Pasee hasta la Puerta del Sol y Las Letras según lo permita la energía.",
    "Cena en un barrio que te guste y luego descansa. No repitas el Prado ni el Retiro.",
    "Quédate en Madrid. El palacio y las calles centrales son suficientes. Confirmar el estado del mercado para 2027; El Crystal Palace pertenece únicamente al paseo opcional por el parque del día anterior."
  ],
  [
    "madrid",
    "Toledo: una página de la Edad Media",
    "Tome el tren a Toledo y camine primero por el casco antiguo y el barrio judío.",
    "Visite la catedral según el horario de visita del domingo; Almuerzo apto alrededor de la hora de entrada confirmada.",
    "Regreso a Madrid para cenar y hacer las maletas para Barcelona.",
    "Quédate en Madrid. El domingo, no asuma la visita matutina a la catedral. Un desvío al mirador es opcional; utilice un taxi si está cansado."
  ],
  [
    "barcelona",
    "Llegada a Barcelona: casco antiguo y el Palau",
    "Tome un tren Madrid Puerta de Atocha-Barcelona Sants temprano, normalmente entre 2,5 y 3,5 horas. Revisa tu billete, luego deja el equipaje y almuerza.",
    "Explora el Barrio Gótico y el exterior de la Catedral de Barcelona. Reserva una visita al Palau de la Música lo suficientemente tarde, unos 50 minutos, sólo una vez que la conexión en tren sea realista. Evite otra entrada a la catedral programada.",
    "Disfrute de una cena sencilla en el casco antiguo y descanse; No agregue Passeig de Gràcia hoy.",
    "El Palau se traslada del 29 al 27 de septiembre. Consulte los términos de cambio de boleto y deje un generoso margen de llegada. Si prefiere no arriesgarse con las entradas el día de su llegada, reserve el Palau el 29 de septiembre en lugar del interior de una casa de Gaudí; Nunca lo reserve dos veces."
  ],
  [
    "barcelona",
    "Mañana Sagrada Familia; más tarde Parque Güell",
    "Elija una entrada disponible a la Sagrada Familia o un horario de visita guiada entre las 09:00 y las 10:30. Reserva de 2 a 3 horas para la visita; Las 10:30 no es una hora de salida obligatoria.",
    "Coma y descanse, luego elija un horario para visitantes generales del Parque Güell más tarde para evitar el calor máximo. Deja al menos cuatro horas entre las horas de entrada de entradas, y más si la visita guiada o el transporte lo requiere.",
    "Si te apetece, tómate un café y cena después en Gràcia; de lo contrario regrese a su hotel.",
    "Reservar por separado. No apresures la visita sólo por el efecto de iluminación prometido; la luz varía según el clima, la estación y la posición. Llega temprano a la Sagrada Familia y trae tu pasaporte, auriculares y ropa adecuada."
  ],
  [
    "barcelona",
    "Passeig de Gràcia y una despedida mediterránea",
    "Entra en la Casa Batlló y contempla la Casa Milà desde fuera. Si prefieres Casa Milà, sustituye Batlló uno por uno en lugar de comprar dos entradas interiores.",
    "Pasee por Passeig de Gràcia, tómese un descanso y luego visite la playa de la Barceloneta si tiene energía. No repetir la visita a Palau.",
    "Elija una cena de despedida junto al mar o local, tal vez arroz con mariscos, y empaquete para casa.",
    "Quédate en Barcelona. Normalmente el Palau estará terminado el 27 de septiembre. Si se traslada a la actualidad para evitar el riesgo del día de llegada, reemplaza el interior de la casa de Gaudí; elige uno. Vigila tus pertenencias en la playa y consulta los menús y raciones de los restaurantes."
  ],
  [
    "barcelona",
    "Salida de Barcelona hacia Taipei",
    "Salida y viaje al Aeropuerto de Barcelona según el horario de su vuelo.",
    "Deje tiempo para los trámites de check-in, seguridad y salida.",
    "Vuele o haga conexión durante la noche hacia Taiwán.",
    "Elija un vuelo que llegue a Taiwán el 1 de octubre."
  ],
  [
    "return",
    "Llegar a casa en Taiwán",
    "",
    "Llegue al aeropuerto de Taoyuan, pase inmigración y recoja el equipaje.",
    "Vuelve a casa, descansa y adáptate a la diferencia horaria.",
    ""
  ]
];
const dayPlaces = [
  [],
  [
    "ribeira",
    "luis",
    "gaia"
  ],
  [
    "lello",
    "clerigos",
    "sao-bento",
    "porto-cathedral",
    "morro"
  ],
  [
    "douro"
  ],
  [
    "baixa",
    "chiado"
  ],
  [
    "jeronimos",
    "discoveries",
    "belem",
    "alfama",
    "santa-luzia"
  ],
  [
    "pena",
    "regaleira"
  ],
  [],
  [
    "benagil",
    "marinha"
  ],
  [],
  [
    "alcazar",
    "seville-cathedral",
    "giralda",
    "plaza-espana"
  ],
  [
    "granada-cathedral"
  ],
  [
    "nasrid",
    "alcazaba",
    "generalife",
    "albaicin",
    "san-nicolas"
  ],
  [
    "prado",
    "retiro"
  ],
  [
    "royal-madrid",
    "sol",
    "plaza-mayor",
    "letras"
  ],
  [
    "toledo-cathedral",
    "toledo-jewish",
    "toledo-view"
  ],
  [
    "gothic",
    "barcelona-cathedral",
    "palau"
  ],
  [
    "sagrada",
    "guell",
    "gracia"
  ],
  [
    "batllo",
    "mila",
    "passeig",
    "barceloneta"
  ],
  [],
  []
];
const dayEffort = [
  [
    "0–1",
    "Camino llano del aeropuerto/sedentario",
    "Bajo"
  ],
  [
    "1–3",
    "Principalmente frente al mar; Cruce de puente opcional. Sáltelo después de un vuelo agotador.",
    "Bajo"
  ],
  [
    "4–6",
    "Pistas y escaleras del casco antiguo; El metro puede acortar el viaje al atardecer.",
    "moderado"
  ],
  [
    "2–4",
    "Pendientes en terrazas; largo viaje",
    "moderado"
  ],
  [
    "2–4",
    "Carretera a nivel de estación y pendiente urbana suave",
    "Bajo"
  ],
  [
    "4–7",
    "El camino es llano junto al río; si eliges Alfama, hay una fuerte pendiente.",
    "Moderado-alto"
  ],
  [
    "5–8",
    "Ladera, Escaleras del Palacio",
    "Alto"
  ],
  [
    "1–3",
    "Traslados a estaciones y un breve paseo costero opcional. Los caminos de acantilados aumentan el esfuerzo.",
    "Bajo-moderado"
  ],
  [
    "2–4",
    "Escalones del muelle, barcos meciéndose; Diferencias de nivel en los paseos costeros.",
    "moderado"
  ],
  [
    "1–3",
    "Los traslados de larga distancia, arrastrar equipaje y estar sentado durante largos periodos de tiempo cansan aunque no camines mucho.",
    "Alto (fatiga del tráfico)"
  ],
  [
    "5–8",
    "De pie en el interior del palacio durante mucho tiempo, en la calle de la plaza por la noche.",
    "Moderado-alto"
  ],
  [
    "2–4",
    "Un tren, luego el centro de Granada; La entrada a la catedral depende de la llegada.",
    "Bajo-moderado"
  ],
  [
    "6–9",
    "Pendientes, escaleras y castillos de montaña en el parque.",
    "Alto"
  ],
  [
    "2–4",
    "Museo en pie después del viaje en tren; sólo un corto paseo opcional por el parque.",
    "moderado"
  ],
  [
    "4–6",
    "Palacio y paseo flexible por el centro de la ciudad.",
    "moderado"
  ],
  [
    "5–8",
    "Ciudad de montaña con pendiente pronunciada y camino de piedra",
    "Alto"
  ],
  [
    "3–5",
    "Camino urbano plano, losas de piedra de la ciudad vieja",
    "moderado"
  ],
  [
    "5–8",
    "Estacione cuesta arriba y escaleras.",
    "Moderado-alto"
  ],
  [
    "4–7",
    "La avenida y la costa son generalmente planas.",
    "moderado"
  ],
  [
    "1–3",
    "Camino llano del aeropuerto/sedentario",
    "Bajo"
  ],
  [
    "0–2",
    "Camino llano del aeropuerto/sedentario",
    "Bajo"
  ]
];
const bookingCatalog = {
  "royal-madrid": [
    "Palacio Real de Madrid",
    "https://tickets.patrimonionacional.es/en/tickets/palacio-real-de-madrid",
    "2-3 horas",
    "Los eventos estatales pueden causar cierres; Consulta el calendario de visitantes.",
    "Visita la mañana del 25 de septiembre. No está prevista ninguna visita al interior del palacio para el día de llegada, el 24 de septiembre. Confirme los cierres de eventos estatales y los espacios disponibles."
  ],
  "prado": [
    "Museo del Prado",
    "https://www.museodelprado.es/en/visit-the-museum",
    "2,5 a 3 horas",
    "Generalmente abre todos los días; Consulta cierres festivos y calendario oficial.",
    "Visita sólo el 24 de septiembre. Prefiera un horario pagado por la tarde para una entrada predecible. El horario gratuito actual de lunes a sábado es de 18:00 a 20:00; verifique las reglas y colas de 2027, y omita Retiro si lo usa. No duplicar el 25 de septiembre."
  ],
  "cordoba-mosque": [
    "Mezquita-Catedral de Córdoba",
    "https://tickets.mezquita-catedraldecordoba.es/",
    "1,5 a 2 horas",
    "El 22 de septiembre es miércoles. Los servicios religiosos pueden restringir las visitas, incluidos los domingos por la mañana; Consulta el calendario del día.",
    "Confirme primero el almacenamiento de equipaje y ambos trenes. Calcula sólo unas tres horas en Córdoba; si fallan las conexiones, cancelar la parada y viajar directamente a Granada."
  ],
  "nasrid": [
    "Alhambra / Palacios Nazaríes",
    "https://tickets.alhambra-patronato.es/en/",
    "Todo el parque 4-5 horas",
    "Normalmente abierto todos los días; consultar días festivos y eventos especiales.",
    "Consulta ahora el calendario oficial de reservas. Las páginas oficiales de turismo dan diferentes plazos de venta anticipada (tres meses y un año), así que no esperen una presunta apertura de ventas en junio. Priorice la entrada programada a los Palacios Nazaríes con los datos del pasaporte coincidentes."
  ],
  "alcazar": [
    "Real Alcázar de Sevilla",
    "https://www.alcazarsevilla.org/",
    "2-3 horas",
    "Los eventos estatales y fechas especiales pueden cambiar el acceso; Consulta el calendario de reservas.",
    "Elija el horario más temprano, el 21 de septiembre, seguido de una visita a la catedral a última hora de la mañana. Deje entre 30 y 45 minutos entre reservas."
  ],
  "seville-cathedral": [
    "Catedral de Sevilla / Giralda",
    "https://www.catedraldesevilla.es/en/",
    "1,5 a 2 horas",
    "Los servicios religiosos restringen las visitas turísticas; El acceso de visitantes los domingos normalmente comienza más tarde.",
    "Visita a última hora de la mañana o cerca del mediodía del 21 de septiembre después del Alcázar. Mantén un margen de transferencia y entrada, descansa al mediodía y sube a la Giralda sólo si te apetece."
  ],
  "jeronimos": [
    "Monasterio de los Jerónimos",
    "https://mosteirojeronimos.torrebelem.gov.pt/en/visitar",
    "1,5 a 2 horas",
    "Normalmente cerrado los lunes y días festivos específicos; Los acontecimientos estatales también pueden afectar el acceso.",
    "La visita prevista es el jueves 16 de septiembre, pero consulta el calendario de apertura y reservas de 2027."
  ],
  "pena": [
    "Palacio de la Peña",
    "https://www.parquesdesintra.pt/en/parks-monuments/park-and-national-palace-of-pena/",
    "2-3 horas",
    "Normalmente abierto todos los días; El clima severo u otras restricciones de seguridad pueden alterar el acceso.",
    "Reserve una entrada programada al palacio. Deje suficiente tiempo para el traslado cuesta arriba y la caminata desde la entrada del parque hasta el palacio."
  ],
  "regaleira": [
    "Quinta da Regaleira (opcional)",
    "https://www.regaleira.pt/en/",
    "1,5 a 2 horas",
    "Consulta el calendario oficial de festivos y cierres excepcionales.",
    "Elige Regaleira O un paseo por el casco antiguo según tu energía. Confirme primero la reserva del Pena Palace."
  ],
  "sagrada": [
    "Sagrada Familia",
    "https://sagradafamilia.org/en/sagrada-familia-and-guided-tour",
    "2-3 horas",
    "Normalmente abierto todos los días; Los eventos religiosos pueden cambiar el horario de visitas.",
    "El 28 de septiembre, elija un horario de entrada o visita guiada entre las 09:00 y las 10:30 y espere entre 2 y 3 horas. Elija un idioma de viaje que comprenda; traer auriculares. Salga al menos cuatro horas antes de la entrada al Park Güell, lo que aumentará el margen de duración del recorrido y el transporte.",
    "Reserva con antelación · Se recomienda visita guiada"
  ],
  "guell": [
    "Parque Güell",
    "https://parkguell.barcelona/en/buy-tickets/",
    "1,5 a 2 horas",
    "Normalmente abierto todos los días; Los visitantes generales tienen horarios de reserva específicos.",
    "El 28 de septiembre, reserve una plaza para visitantes generales por la tarde después de la Sagrada Familia, el almuerzo y el descanso. La reserva oficial actual se abre con hasta tres meses de anticipación: comience a verificar alrededor del 28 de junio de 2027, no a fines de julio."
  ],
  "batllo": [
    "Casa Batlló (elige una casa)",
    "https://www.casabatllo.es/en/online-tickets/",
    "1,5 a 2 horas",
    "Normalmente abierto todos los días; verifique los cambios de horario relacionados con el evento.",
    "Elija Casa Batlló o Casa Milà para una visita interior, evitando duplicar presupuestos de entradas."
  ],
  "mila": [
    "Casa Milà / La Pedrera (elige una casa)",
    "https://www.lapedrera.com/en/visits",
    "1,5 a 2 horas",
    "Normalmente abierto todos los días; Consulta la programación de eventos especiales.",
    "Elija Casa Milà o Casa Batlló para una visita interior."
  ],
  "lello": [
    "Librería Lello (opcional)",
    "https://www.livrarialello.pt/en/",
    "45 a 60 minutos",
    "La referencia de planificación actual es de 09:00 a 19:00 todos los días, verificada en diciembre de 2026; reconfirmar antes de visitar.",
    "Reserve la primera plaza adecuada, el 13 de septiembre. Lello es la principal visita pagada de la ciudad; Evite agregar el Palácio da Bolsa o una visita programada a la bodega al mismo día completo. Consulta las condiciones de crédito para billetes/reservas."
  ],
  "douro": [
    "Tour de día completo por el valle del Duero",
    "https://www.visitportugal.com/en/content/portugal-vindima-experience",
    "9 a 11 horas (incluido ida y vuelta)",
    "Cada bodega establece sus propios días de cierre y actividades de vendimia.",
    "El 14 de septiembre es martes. Confirma que la bodega elegida abre ese día. Al reservar tours con transporte incluido, verifique si están incluidos el almuerzo, un crucero y actividades de cosecha."
  ],
  "toledo-cathedral": [
    "Catedral de Toledo",
    "https://www.catedralprimada.es/",
    "1,5 a 2 horas",
    "Los servicios dominicales afectan las horas de turismo; Confirmar entrada por la tarde.",
    "La visita cae el domingo 26 de septiembre. Primero explore el casco antiguo y luego ingrese a la hora oficialmente disponible por la tarde."
  ],
  "benagil": [
    "Paseo en barco por la cueva de Benagil",
    "https://www.visitportugal.com/en/content/praia-de-benagil",
    "El viaje en barco dura aproximadamente entre 1,5 y 2 horas; espere tiempo adicional para el traslado",
    "Las operaciones y el acceso a las cuevas dependen de las condiciones del mar y de los avisos portuarios; La entrada no está garantizada.",
    "Sólo una excursión, principalmente el 19 de septiembre. Pase al 18 de septiembre solo si el operador lo recomienda y llega con suficiente antelación; Nunca reserve dos tours. Confirme muelle, traslados, restricciones de cuevas y términos de cancelación. Las condiciones matutinas no están garantizadas."
  ],
  "palau": [
    "Palau de la Música Catalana",
    "https://www.palaumusica.cat/en/buy-tickets_1641072/",
    "visita de 50 minutos; espere de 1 a 1,5 horas incluida la entrada",
    "El acceso de visitantes depende de los ensayos, conciertos y del calendario oficial de reservas.",
    "Realice una visita a última hora de la tarde del 27 de septiembre, después del tren, la entrega de equipaje y el almuerzo, con un generoso margen de retraso. Si ese riesgo es inaceptable, muévalo al 29 de septiembre EN LUGAR DEL interior de la casa de Gaudí. Las visitas y conciertos son entradas separadas.",
    "Reserva con antelación"
  ],
  "granada-cathedral": [
    "Catedral de Granada",
    "https://catedraldegranada.com/precios-horarios-de-la-visita/",
    "Aproximadamente 1 hora",
    "Los servicios religiosos pueden restringir el acceso; Consulta el calendario oficial de visitantes.",
    "Previsto para la tarde del 22 de septiembre tras llegada y descanso. Si llega tarde o está cansado, vea sólo el exterior; La Alhambra mañana tiene prioridad."
  ]
};
const bookingDays = [
  [],
  [],
  [
    "lello"
  ],
  [
    "douro"
  ],
  [],
  [
    "jeronimos"
  ],
  [
    "pena",
    "regaleira"
  ],
  [],
  [
    "benagil"
  ],
  [],
  [
    "alcazar",
    "seville-cathedral"
  ],
  [
    "granada-cathedral"
  ],
  [
    "nasrid"
  ],
  [
    "prado"
  ],
  [
    "royal-madrid"
  ],
  [
    "toledo-cathedral"
  ],
  [
    "palau"
  ],
  [
    "sagrada",
    "guell"
  ],
  [
    "batllo"
  ],
  [],
  []
];
const hotelRates = {
  "porto": [
    [
      80,
      125
    ],
    [
      125,
      190
    ],
    [
      190,
      280
    ]
  ],
  "lisbon": [
    [
      90,
      140
    ],
    [
      140,
      220
    ],
    [
      220,
      330
    ]
  ],
  "seville": [
    [
      85,
      135
    ],
    [
      135,
      210
    ],
    [
      210,
      300
    ]
  ],
  "granada": [
    [
      70,
      110
    ],
    [
      110,
      170
    ],
    [
      170,
      250
    ]
  ],
  "madrid": [
    [
      90,
      140
    ],
    [
      140,
      210
    ],
    [
      210,
      320
    ]
  ],
  "barcelona": [
    [
      100,
      160
    ],
    [
      160,
      240
    ],
    [
      240,
      360
    ]
  ],
  "algarve": [
    [
      85,
      130
    ],
    [
      130,
      200
    ],
    [
      200,
      300
    ]
  ]
};
const transportCosts = [
  [
    "Aeropuerto de Oporto→ciudad",
    "Traslado al aeropuerto",
    3,
    12
  ],
  [
    "Oporto → Lisboa",
    "tren",
    20,
    45
  ],
  [
    "Lisboa→Alojamiento en Algarve",
    "Autobús/tren interurbano",
    25,
    45
  ],
  [
    "Alojamiento en Algarve → Traslado Faro",
    "Autobús/tren regional",
    8,
    18
  ],
  [
    "Conexión Benagil/costa en ambos extremos",
    "conexión local",
    15,
    35
  ],
  [
    "Sevilla → Granada (tren directo)",
    "Estimación de planificación; confirmar boleto 2027",
    35,
    65
  ],
  [
    "Granada→Madrid",
    "tren de alta velocidad",
    35,
    80
  ],
  [
    "Madrid→Barcelona",
    "tren de alta velocidad",
    45,
    100
  ],
  [
    "Barcelona ciudad → aeropuerto",
    "Traslado al aeropuerto",
    8,
    18
  ],
  [
    "Transporte en Oporto ciudad",
    "zona urbana",
    12,
    20
  ],
  [
    "Transporte en la ciudad de Lisboa",
    "zona urbana",
    15,
    30
  ],
  [
    "Transporte en Sevilla ciudad",
    "zona urbana",
    8,
    15
  ],
  [
    "transporte ciudad granada",
    "zona urbana",
    8,
    15
  ],
  [
    "transporte urbano madrileño",
    "zona urbana",
    15,
    25
  ],
  [
    "Transporte en Barcelona",
    "zona urbana",
    15,
    25
  ],
  [
    "Toledo ida y vuelta y traslados",
    "suburbios",
    25,
    45
  ],
  [
    "Ida y vuelta y traslado cuesta arriba desde Sintra.",
    "suburbios",
    15,
    30
  ]
];
const lodgingGuide = {
  "porto": {
    "area": "Se da prioridad a las zonas cercanas a la estación de metro Bolhão y hay opciones disponibles cerca de la estación de tren São Bento.",
    "why": "Las funciones de vida son buenas y es conveniente tomar el transporte público; la línea E del metro del aeropuerto va directamente a Bolhão y puedes caminar hasta la catedral y el río Ribeira. La estación de São Bento está en mitad de la pendiente. Tienes que subir y bajar en cualquier dirección. Es más fácil elegir Bolhão con equipaje; la mayoría de las excursiones de un día al valle del Duero se realizan en el centro de la ciudad.",
    "hotels": [
      {
        "name": "Grande Hotel do Porto Porto Grand Hotel",
        "query": "Grande Hotel do Porto",
        "note": "Dale a este una prioridad. La estación de metro de Bolhão está a 3 minutos a pie por carreteras en su mayoría planas. El precio de referencia es de aproximadamente NT$4.954 por noche."
      },
      {
        "name": "Mercure Porto Centro Aliados Mercure Porto Centro Aliados",
        "query": "Mercure Porto Centro Aliados",
        "note": "Cerca de la Avenida de Alliance, a 9 minutos a pie de Bolhão por carreteras mayoritariamente planas. El precio de referencia es de aproximadamente NT$4.362 por noche."
      },
      {
        "name": "262 Boutique Aliados",
        "query": "262 Boutique Aliados Porto",
        "note": "Al lado del ayuntamiento, a 6 minutos andando de la estación de metro Trindade, no es necesario hacer transbordo al aeropuerto. El precio de referencia es de aproximadamente NT$3.661 por noche."
      }
    ],
    "alt": "Si vives en el casco antiguo, puedes caminar hasta todos los lugares pintorescos; Si vives en la zona ribereña, lo que más te interesa es tener vistas al río Duero desde tu habitación. Antes de hacer la reserva, utiliza Google Maps Street View para caminar desde la estación hasta la entrada del hotel y ver claramente las pistas y escaleras. El paisaje a lo largo del río Ribeira es el mejor, pero las pendientes son empinadas y hay muchos caminos de piedra. Es difícil arrastrar equipaje y también hay más animación por la noche."
  },
  "lisbon": {
    "area": "Baja／Chiado",
    "why": "Baixa es una de las pocas zonas planas de Lisboa, cerca de la estación de metro Baixa-Chiado; Camine hasta la estación de Rossio para tomar el tren a Sintra, y el tranvía a Belém también está cerca.",
    "alt": "La Avenida da Liberdade/Restauradores también es plana y está cerca de Rossio; Alfama tiene buen ambiente pero tiene muchas pistas, por lo que no se recomienda facturar con equipaje grande."
  },
  "algarve": {
    "area": "Portimão o Lagos",
    "why": "Reserve primero el paseo en barco por Benagil y luego quédese cerca del puerto de salida: Portimão está más cerca de Benagil y el casco antiguo de Lagos es más interesante. Hay trenes y autobuses a Faro desde ambos lugares, y el viaje transfronterizo el 20/9 es relativamente sencillo.",
    "alt": "Elija un hotel o alojamiento a poca distancia de la estación de tren o de autobuses; Faro sólo ofrece traslados, no alojamiento."
  },
  "seville": {
    "area": "Santa Cruz／Centro",
    "why": "Está a poca distancia del palacio y la catedral, por lo que puedes entrar lo más temprano posible por la mañana y regresar a tu hotel para escapar del calor al mediodía.",
    "alt": "Los callejones de Santa Cruz son estrechos y no se puede acceder a ellos con automóviles. Si eliges un hotel en la Puerta de Jerez o en la Avenida Menéndez Pelayo, el taxi sólo podrá aparcar en la puerta; la zona del Arenal es una alternativa."
  },
  "granada": {
    "area": "Área centro／catedral",
    "why": "El terreno es llano y el minibús que va a la Alhambra sale de la Plaza Isabel la Católica en el centro de la ciudad. Es conveniente conectarse a la estación y comer.",
    "alt": "La Alhambra se puede ver en la parte baja del Albaicín (Paseo de los Tristes), pero hay mucha cuesta arriba; No se recomienda arrastrar equipaje y permanecer en la parte superior de la ladera."
  },
  "madrid": {
    "area": "Las Letras／Alrededores de Retiro",
    "why": "Se encuentra a poca distancia del Museo del Prado y del Parque del Retiro; está cerca de la estación de Atocha, desde donde salen los trenes hacia Toledo y Barcelona.",
    "alt": "Sol/Ópera está cerca del palacio y tiene muchos restaurantes, pero es ruidoso por la noche."
  },
  "barcelona": {
    "area": "Eixample (cerca de la estación de metro Passeig de Gràcia/Diagonal)",
    "why": "Las calles son amplias y tranquilas por la noche; Puedes caminar hasta la Casa Batlló y La Pedrera, y el metro va directamente a La Sagrada Familia (L2/L5) y la zona del Parque Güell (L3). El autobús del aeropuerto para en Plaça Catalunya.",
    "alt": "Evite la zona de La Rambla: hay muchos carteristas y es ruidosa por la noche; El Barrio Gótico tiene ambiente pero las callejuelas son estrechas y es incómodo arrastrar el equipaje."
  }
};
const placeNotes = {
  "lello": "La escalera curva roja, los tragaluces con vidrieras y las estanterías de madera tallada son hermosos y hay mucha gente. A menudo se escucha que fue la inspiración para Harry Potter, pero J.K. Rowling aclaró en 2020 que nunca lo había sido. Las entradas se pueden descontar para comprar libros.",
  "clerigos": "También traducida como Torre de los Clérigos, tiene unos 75 metros de altura y a menudo se puede ver cuando se mira hacia la ciudad vieja. Un edificio barroco del siglo XVIII diseñado por el arquitecto Nicolau Nasoni y terminado en 1763. Si compras una entrada, podrás subir a la cima para ver una vista de 360 ​​grados de la ciudad. Tienes que subir más de 200 escalones.",
  "ribeira": "En la pequeña plaza junto al río Duero, casas antiguas y coloridas rodean los asientos al aire libre y hay muchos restaurantes y tiendas. Es un buen lugar para pedir una bebida con vista al río y sentarse a relajarse.",
  "luis": "El puente de hierro de dos pisos que cruza el río Duero es transitable tanto en el nivel superior como en el inferior. Es un lugar clásico para contemplar las vistas del río y las puestas de sol. Hay dos tipos de paisajes durante el día y después de que se encienden las luces. Podrás verlos todos a la vez en la noche del 13 de septiembre.",
  "palau": "Sala de conciertos modernista con claraboya con vidrieras, mosaicos e interiores ricamente decorados. Visítelo a última hora de la tarde del 27 de septiembre con una generosa reserva de retrasos en los trenes; un concierto es una reserva separada."
};
const cityStories = {
  "lisbon": [
    {
      "title": "noche de fado",
      "lead": "Una guitarra, una voz para cantar, escúchala en la cena del 16/9.",
      "parts": [
        {
          "when": "Antecedentes",
          "title": "Canciones de soul portuguesas",
          "text": "El fado es una música tradicional portuguesa que se cantaba en los barrios antiguos de Lisboa en el siglo XIX. La cantante acompañó la guitarra portuguesa y cantó sobre la añoranza, el destino, el amor y el mar. Fue catalogado como patrimonio cultural inmaterial por la UNESCO en 2011."
        },
        {
          "when": "9/16 tarde",
          "title": "Encuentra una taberna y come y escucha.",
          "text": "Hay muchas tabernas y restaurantes de fado en las antiguas callejuelas de Alfama y Mouraria. Los espectáculos suelen empezar después de la cena. Primero haga reservaciones en restaurantes populares y pregunte sobre el horario del espectáculo, el bajo consumo y las tarifas de actuación. Al día siguiente voy a Sintra. Después de escuchar la parte anterior, regresaré al hotel. Hay muchas pendientes en las calles antiguas, así que puedo llamar a un taxi."
        },
        {
          "when": "Etiqueta de entrada",
          "title": "Cuando las luces se atenúan, no hables",
          "text": "Cuando el cantante empieza a cantar, todo el lugar queda en silencio. Por favor, deja de charlar y pedir comida, silencia tu celular, pregunta en la tienda antes de tomar fotografías, no enciendas el flash y aplaude después de cantar."
        },
        {
          "when": "Presentación",
          "title": "También puedes escucharlo en Oporto.",
          "text": "Oporto también cuenta con restaurantes de fado y pequeños espectáculos. Si todavía tienes suficiente energía después de ver la puesta de sol del 13/9, puedes escucharla en Oporto con antelación para descansar temprano el 16/9."
        }
      ]
    },
    {
      "title": "Lisboa Card · Calcula antes de comprar",
      "lead": "Transporte + acceso a atracciones designadas; No todas las atracciones son gratuitas y no es necesario comprarlas durante 72 horas.",
      "parts": [
        {
          "when": "Uso",
          "title": "24/48/72 horas, activado por primera vez",
          "text": "La tarjeta oficial de la ciudad de Lisboa incluye transporte gratuito o con descuento y algunas atracciones. Habilitado solo en el primer uso; Las horas consecutivas no son días naturales. Los precios para 2027/septiembre aún no se han anunciado. Consulte el sitio web oficial antes de comprar y no considere las tarifas actuales como cotizaciones de viaje.",
          "map": "https://www.google.com/maps/search/?api=1&query=Ask%20Me%20Lisboa",
          "source": "https://shop.visitlisboa.com/products/lisboa-card"
        },
        {
          "when": "Rango de tráfico",
          "title": "Transporte urbano y trenes de cercanías Sintra/Cascais",
          "text": "Aplicable al metro, autobuses y tranvías designados por CARRIS y CP a rutas suburbanas. El tren de Sintra no incluye entradas al Palacio de Pena, traslados de montaña ni todos los transportes; tampoco el autobús AP/IC de Oporto → Lisboa.",
          "map": "https://www.google.com/maps/search/?api=1&query=Lisboa%20Rossio%20train%20station",
          "source": "https://www.cp.pt/info/en/w/lisboa-card-benefits"
        },
        {
          "when": "Cómo elegir su itinerario actual",
          "title": "Compare primero los días de Belém 9/16 antes de decidir el horario",
          "text": "Primero sume los precios reales de los boletos de admisión y las tarifas de transporte, y luego compárelo con el precio de la tarjeta. Si simplemente estás comprando por las calles, comiendo tartas de huevo o mirando los exteriores de los edificios, no tienes que volver a las atracciones turísticas; 17/9 Sintra da prioridad a las entradas en horarios designados.",
          "map": "https://www.google.com/maps/search/?api=1&query=Belem%20Lisboa",
          "source": "https://shop.visitlisboa.com/products/lisboa-card"
        },
        {
          "when": "Restricciones de citas",
          "title": "Es posible que los titulares de tarjetas aún deban programar una cita",
          "text": "Actualmente, los funcionarios exigen que el Monasterio de los Jerónimos y la Torre de Belém reserven un horario diferente con un número de tarjeta física. El número de titulares de tarjetas es limitado y la compra de una tarjeta no garantiza la entrada. Los descuentos de Sintra Palace y las restricciones de preventa de entradas se comprobarán por separado. Primero confirme si puede coincidir con los boletos y luego decida si compra una tarjeta. El presupuesto no se sumará a los gastos ya cubiertos.",
          "map": "https://www.google.com/maps/search/?api=1&query=Mosteiro%20dos%20Jeronimos%20Lisboa",
          "source": "https://shop.visitlisboa.com/products/lisboa-card"
        }
      ]
    },
    {
      "title": "Pasear por Alto, Bica y Chiado",
      "lead": "En la tarde del 15/9, elige un pequeño tramo según tu hora de llegada; El café y la cena son candidatos, no todas las reservas.",
      "parts": [
        {
          "when": "atmósfera de la ciudad",
          "title": "Barrio Alto Alto",
          "text": "La ciudad alta está situada en la colina al noroeste de la ciudad baja, conectada con el barrio de Chiado. Durante el día se pueden ver las calles antiguas y pequeñas tiendas, y por la noche hay bares, restaurantes y cultura musical. Cuando esté cansado de caminar el día de su llegada, podrá regresar al hotel y no será necesario quedarse despierto hasta tarde para disfrutar de la vida nocturna.",
          "map": "https://www.google.com/maps/search/?api=1&query=Bairro%20Alto%20Lisboa",
          "source": "https://www.visitlisboa.com/en/places/bairro-alto"
        },
        {
          "when": "Transporte y fotografía · Opcional",
          "title": "Calle del teleférico de Bica",
          "text": "Se trata de un teleférico de montaña que discurre por una calle en pendiente. No es un tranvía cualquiera ni un teleférico aéreo. Consulte CARRIS el 15/12/2026: Bica, Glória, Lavra y Santa Justa siguen figurando como servicios suspendidos; Antes de la salida se debe comprobar si se restablecerán en 2027. Es opcional con apariencia Street View. No está preestablecido para montar. No camines por la pista para tomar fotografías.",
          "map": "https://www.google.com/maps/search/?api=1&query=Ascensor%20da%20Bica%20Lisboa",
          "source": "https://carris.pt/viaje/alteracoes-de-servico/ascensores-e-elevador-da-carris-temporariamente-encerrados/"
        },
        {
          "when": "Parada de café · Opcional",
          "title": "Un Café Brasileño Brasileira",
          "text": "Fundada en Chiado en 1905, es un lugar de encuentro histórico para los lisboetas y artistas. Hay una estatua de bronce de Pessoa fuera de la puerta. Podrás tomar café y contemplar la arquitectura durante la caminata; Mire el menú y espere una mesa primero, y no lo trate como una comida imprescindible.",
          "map": "https://www.google.com/maps/search/?api=1&query=Cafe%20A%20Brasileira%20Chiado%20Lisboa",
          "source": "https://www.visitportugal.com/pt-pt/content/cafe-a-brasileira-lisboa"
        },
        {
          "when": "Candidatos a la cena del 15 de septiembre",
          "title": "Café Buenos Aires Bistro Argentino",
          "text": "Situado en Calçada do Duque 31 B, es adecuado para pasear por Chiado. Si quieres ir allí, haz una reserva primero. El sitio web oficial actualmente lo indica como abierto de lunes a sábado por la noche y no acepta tarjetas de crédito ni débito. El negocio y los métodos de pago se confirmarán en 2027. Este es un restaurante candidato a cena, no un restaurante con espectáculo de fado del 16 de septiembre.",
          "map": "https://www.google.com/maps/search/?api=1&query=Cafe%20Buenos%20Aires%20Calcada%20do%20Duque%2031%20B%20Lisboa",
          "source": "https://www.cafebuenosaires.pt/en/"
        }
      ]
    },
    {
      "title": "Medio día en Belém · Monasterio, tarta de natillas y orilla del río",
      "lead": "16/9 Principalmente el monasterio + tarta de natillas; la orilla del río depende del nivel de energía, y el descanso y el fado no están comprimidos para los cuatro puntos.",
      "parts": [
        {
          "when": "Prioridad · Según horario de admisión",
          "title": "Monasterio de los Jerónimos",
          "text": "La principal atracción turística del distrito de Belem, fue catalogada como Patrimonio de la Humanidad en 1983 junto con la Torre de Belem. De acuerdo con el tipo de boleto confirmado, el período de tiempo y el horario de apertura del día, diríjase a la tienda de tartas de natillas cercana después de la visita.",
          "map": "https://www.google.com/maps/search/?api=1&query=Mosteiro%20dos%20Jeronimos%20Lisboa",
          "source": "https://whc.unesco.org/en/list/263",
          "photo": "jeronimos"
        },
        {
          "when": "Postres en el camino",
          "title": "Pastéis de Belém, una tienda centenaria de tartas de huevo",
          "text": "La tienda elabora tartas de Huevo Belém desde 1837 y está situada cerca del convento. Elija entre comida para llevar o cenar. Si la cola es demasiado larga, tu estancia se acortará y no tendrás que hacer cola para una segunda sucursal.",
          "map": "https://www.google.com/maps/search/?api=1&query=Pasteis%20de%20Belem%20Lisboa",
          "source": "https://pasteisdebelem.pt/en/history/"
        },
        {
          "when": "Opciones de ribera · La apariencia es el foco principal",
          "title": "monumento a los descubridores",
          "text": "Camine desde el monasterio hacia la orilla del río para experimentar la historia marítima de Portugal; El día se centrará en la apariencia y las vistas del río, y no hay ningún plan para subir a la cima. Para llegar a la orilla del río, es necesario cruzar carreteras y vías de ferrocarril según los pasos peatonales legales, y no se puede cruzar directamente según el diagrama.",
          "map": "https://www.google.com/maps/search/?api=1&query=Padrao%20dos%20Descobrimentos%20Lisboa",
          "source": "https://www.visitportugal.com/en/content/discovering-lisbon",
          "photo": "discoveries"
        },
        {
          "when": "Más al oeste · Ve sólo si tienes el nivel de energía",
          "title": "Torre de Belém Torre de Belém",
          "text": "Un edificio de defensa portuaria del siglo XVI, también es un símbolo de la era marítima de Portugal; Fue catalogado como Patrimonio de la Humanidad junto con el monasterio en 1983. Situado en la orilla del río en el lado oeste del monumento, la selección se basa en el aspecto del día; la reserva debe ser confirmada con la tarjeta al ingresar. Si no tienes suficiente tiempo, puedes omitirlo.",
          "map": "https://www.google.com/maps/search/?api=1&query=Torre%20de%20Belem%20Lisboa",
          "source": "https://whc.unesco.org/en/list/263",
          "photo": "belem"
        }
      ]
    }
  ],
  "porto": [
    {
      "title": "Cómo llegar a Oporto",
      "lead": "En la ciudad, tus pies son suficientes, pero ten cuidado con el monstruo en el camino de piedra.",
      "parts": [
        {
          "when": "Llegada 9/12",
          "title": "Aeropuerto de Oporto (OPO) a la ciudad",
          "text": "Se tarda entre 30 y 40 minutos en tomar la línea E del metro hasta Bolhão sin cambiar de tren; si vives en São Bento, simplemente toma la Trindade y haz transbordo a la línea D. Ida (Z4) 2,30 €, más 0,60 € por la primera tarjeta Andante. Cada persona debe tener su propia tarjeta, que debe ser consultada antes de subir al autobús. Para dos personas con equipaje grande, un Uber o Bolt tarda unos 20 minutos y cuesta entre 15 y 25 €, es más fácil, va directamente a la puerta y suele ser más barato que un taxi regular. El metro funciona hasta las 00:30 aproximadamente; Si llega más tarde, llame a un taxi, reserve una recogida (aproximadamente entre 25 y 50 €) o tome el autobús nocturno 3M."
        },
        {
          "when": "movilidad urbana",
          "title": "Los lugares escénicos están concentrados y puedes caminar por todos ellos.",
          "text": "La estación São Bento, la Catedral, la Torre de los Clérigos, el río Ribeira y el Puente Luis I se encuentran a poca distancia, y no es necesario comprar un billete de transporte de un día. Solo hay dos líneas de metro para recordar: la línea E violeta que va al aeropuerto y la línea D amarilla que atraviesa la ciudad vieja, pasa por São Bento y luego toma el nivel superior del Puente Luis I hasta Jardim do Morro en el otro lado; transferencia entre las dos líneas en la estación Trindade."
        },
        {
          "when": "Rey Demonio del Camino de Piedra",
          "title": "Lo más cruel son los pies.",
          "text": "El camino de piedra es irregular, con pendientes pronunciadas y escalones, lo que puede volverlo resbaladizo si llueve. Utilice buenos zapatos para caminar, no zapatos nuevos ni tacones altos. También se prueban las ruedas de la maleta. Compruebe las ruedas y las varillas de tracción antes de partir. No arrastre su equipaje a la fuerza, simplemente llame a un taxi directamente a la puerta del hotel. Cuando vaya de compras, trate de caminar desde un lugar más alto hasta el río y luego tome un paseo cuesta arriba en el camino de regreso."
        },
        {
          "when": "Da otro paseo cuando tengas tiempo",
          "title": "Tranvía retro: siéntate y contempla la vista del río",
          "text": "También hay tranvías en Oporto, que sirven más para hacer turismo que para transportarse, y algunos de los vagones tienen dibujos de azulejos. La línea 1 recorre el río desde Infante, junto a Ribeira, hasta Passeio Alegre, junto al mar, en un trayecto de unos 40 minutos. El viaje de ida es por el lado del río. El trayecto cuesta unos 6€. Sube al autobús y compra un billete al conductor. No se puede utilizar la tarjeta Andante del metro. A menudo hay cola alrededor del mediodía y hay menos gente cuando el autobús abre poco después de las 9 o después de las 17. Si la cola es demasiado larga, se puede tomar el autobús número 500, que también recorre el río hasta la orilla del mar, por unos 2,50 euros."
        },
        {
          "when": "Saliendo el 15/9",
          "title": "Tren a Lisboa",
          "text": "Tome el Ferrocarril Nacional Portugués (CP): el tren de alta velocidad AP tarda unas 2 horas y 50 minutos, el tren interurbano IC tarda unas 3 horas y 15 minutos; El tren regional R es muy lento, así que no lo compres. Los autobuses de larga distancia salen de la estación de Campanhã, no de São Benedict; Se puede llegar tomando el metro desde Bolhão o tomando el autobús lanzadera desde São Benedict. Las entradas salen a la venta con unos 60 días de antelación y se pueden consultar a mediados de julio; Puede ahorrar hasta un 65% comprando con anticipación y los boletos con descuento generalmente no son reembolsables. Los ferrocarriles portugueses ocasionalmente hacen huelga, así que consulte el sitio web oficial de CP para ver los anuncios una semana antes de la salida y el día antes de la salida. Cuando los trenes estén parados o agotados, tome Rede Expressos o FlixBus, que tarda entre 3 horas y 15 minutos y 3 horas y media, saliendo de la estación de transferencia junto a Campanhã. Aunque el vuelo sólo dura 1 hora, además el viaje de ida y vuelta al aeropuerto dura entre 3 y 4 horas, no es rentable."
        }
      ]
    },
    {
      "title": "Ruta de un día a pie",
      "lead": "13 de septiembre: paseo compacto por el casco antiguo, larga pausa para almorzar y puesta de sol en el Jardim do Morro.",
      "parts": [
        {
          "when": "Mañana · entrada reservada",
          "title": "Librería Lello → Clérigos",
          "text": "Reserva la entrada Lello más temprana disponible. Luego, vea a Clérigos desde afuera; Subir a la torre es opcional. La pared de azulejos de Carmo es un breve desvío opcional, no otra visita programada.",
          "map": "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=Livraria%20Lello%20Porto&destination=Torre%20dos%20Clerigos%20Porto"
        },
        {
          "when": "Tarde · circuito corto por el casco antiguo",
          "title": "São Bento → Catedral de Oporto",
          "text": "Después de una larga pausa para almorzar, vea los azulejos de la estación y camine hasta la catedral. Elige las visitas interiores según la energía. Evite el descenso a Ribeira y las bodegas hoy; estos pertenecen a la caminata opcional del día de llegada.",
          "map": "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=Sao%20Bento%20Porto&destination=Se%20do%20Porto"
        },
        {
          "when": "Atardecer · usar transporte cuesta arriba",
          "title": "Jardín del Morro",
          "text": "Utilice Metro D o un taxi para evitar otra subida pronunciada. Alternativamente, cruce la plataforma superior del puente desde el lado de la catedral. Siéntate en el jardín al atardecer; Serra do Pilar es un extra opcional. Regreso en metro o taxi cuando esté cansado.",
          "map": "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=Se%20do%20Porto&destination=Jardim%20do%20Morro"
        },
        {
          "when": "ritmo",
          "title": "Una visita paga principal",
          "text": "Lello es la principal visita reservada de hoy. La cata de vinos es una actividad opcional el 12 de septiembre solo si la llegada se desarrolla sin problemas; no reserve un espacio prepago cerca de la llegada de su vuelo. Otras iglesias, cafeterías y tiendas son opcionales."
        }
      ]
    },
    {
      "title": "Paseo de azulejos azules y blancos.",
      "lead": "Tres iglesias con azulejos y una estación se encuentran en el paseo 9/13.",
      "parts": [
        {
          "when": "Parada 1 · Plaza Batalha",
          "title": "Iglesia de Santo Ildefonso",
          "text": "Hay alrededor de 11.000 azulejos en la fachada, que fue diseñada en 1932 por George. Producida por Jorge Colaço. Recuerda este nombre, la última parada es también su obra."
        },
        {
          "when": "Parada 2 · Junto a la estación de metro Bolhão",
          "title": "Capilla del Alma Capela das Almas",
          "text": "Toda la pared exterior está cubierta con azulejos azules y blancos, terminada en 1929, y representa la historia de San Francisco y Santa Catalina. Ubicado en la animada calle Santa Catarina, cuando hay mucha gente hay que esperar un rato antes de poder tomar fotografías de toda la pared."
        },
        {
          "when": "Parada 3 · Cerca de la Torre de los Clérigos",
          "title": "Iglesia del Carmen Igreja do Carmo",
          "text": "Todo el lateral de la iglesia está cubierto con azulejos azules y blancos, que se colocaron a principios del siglo XX y son una de las paredes fotográficas más famosas de Oporto. Tienes que pararte al otro lado de la calle para contemplar toda la pared."
        },
        {
          "when": "Parada 4·Inicio de la orilla del río",
          "title": "Estación de São Bento",
          "text": "Al entrar en la sala, las cuatro paredes están cubiertas con pinturas de azulejos de Collazo, que representan la historia y la vida de Portugal. Esta es una estación en uso, así que esté atento a los pasajeros y sus maletas cuando tome fotografías.",
          "photo": "sao-bento"
        }
      ]
    }
  ],
  "seville": [
    {
      "title": "Sevilla Flamenco · Opciones de Noche",
      "lead": "Si todavía tienes energía para elegir otro juego el 21/9, no se programará como fecha de llegada transfronteriza el 20/9.",
      "parts": [
        {
          "when": "Conozca el espectáculo",
          "title": "Canto, Guitarra y Baile",
          "text": "El flamenco es una cultura escénica importante en Andalucía, y Sevilla tiene diferentes formas como teatros, tablaos y tabernas. Después de comparar la duración de la función, los asientos, si se incluyen alimentos y bebidas y el costo, elija solo una función; Si el horario original de Plaza de España entra en conflicto con el horario de actuación, ajuste el horario de la tarde en lugar de forzarlo.",
          "map": "https://www.google.com/maps/search/?api=1&query=Flamenco%20Sevilla",
          "source": "https://visitasevilla.es/en/wp-content/uploads/sites/2/2024/04/Folleto-Flamenco-ENG.pdf"
        },
        {
          "when": "Candidato · Operación por confirmar",
          "title": "La Carbonería Bistro",
          "text": "La referencia que diste fue La Carbonería, que alguna vez fue famosa por su ambiente relajado de bistró. Hay información sobre la suspensión de operaciones, pero aún no se verifica la reanudación; Primero confirme con la tienda si estará abierta en 2027 y luego pregunte sobre el lugar, la admisión y los métodos de consumo. El \"tres juegos gratis al día\" del artículo anterior no fue escrito como un acuerdo confirmado, ni se realizó un viaje especial con anticipación.",
          "map": "https://www.google.com/maps/search/?api=1&query=La%20Carboneria%20Sevilla",
          "source": "https://lacarboneria.com"
        },
        {
          "when": "Seleccionar método",
          "title": "Bistro o espectáculo con entrada, elige uno",
          "text": "Si no se confirma que La Carbonería esté abierta, busque otros lugares en la guía oficial de flamenco de Sevilla y luego consulte los programas del día y los precios de las entradas para cada lugar. Se reservará la cena y el descanso si no hay franja horaria adecuada; La tarifa de rendimiento no se ha agregado al presupuesto en este momento y se actualizará después de la confirmación.",
          "map": "https://www.google.com/maps/search/?api=1&query=Flamenco%20Sevilla",
          "source": "https://visitasevilla.es/en/wp-content/uploads/sites/2/2024/04/Folleto-Flamenco-ENG.pdf"
        }
      ]
    },
    {
      "title": "Tauromaquia en Sevilla · Ver espacios y eventos por separado",
      "lead": "La plaza de toros y el museo de la Real Maestranza figuran como candidatos, pero el evento real aún no ha sido confirmado.",
      "parts": [
        {
          "when": "Cultura y Arquitectura",
          "title": "Plaza de toros/museo de la Real Maestranza",
          "text": "Está ubicado en el distrito de El Arenal en el lado oeste de la ciudad vieja, cerca del río Guadalquivi. Podrás conocer la cultura taurina de Sevilla a través de recintos y museos. La exposición contiene imágenes históricas y reliquias culturales relacionadas; Las entradas de entrada general y las de eventos taurinos son diferentes tipos de entradas.",
          "map": "https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Toros%20de%20la%20Real%20Maestranza%20Sevilla",
          "source": "https://turismosevilla.org/es/que-ver-y-hacer/patrimonio/museos-y-otros-espacios-expositivos/plaza-de-toros-de-la-real-maestranza"
        },
        {
          "when": "Juegos reales · Aún no programados",
          "title": "No todos los días hay corrida de toros",
          "text": "No se ha confirmado que habrá un evento el 21 de septiembre de 2027. Los recorridos generales por el lugar no se considerarán actuaciones. Si desea ver la corrida de toros real, primero verifique el horario, los tipos de boletos y los asientos desde la entrada oficial del lugar, y luego decida si desea ajustar la noche del 21 de septiembre; No utilice la página de preventa del sitio web de la agencia de ventas como confirmación del evento.",
          "map": "https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Toros%20de%20la%20Real%20Maestranza%20Sevilla",
          "source": "https://www.realmaestranza.com/"
        },
        {
          "when": "21/9 ¿Cómo elegir?",
          "title": "Mantener el Palacio Real, la Catedral y la Plaza de España es una prioridad",
          "text": "Hoy es el único día completo en Sevilla. Si realmente quieres visitar la plaza de toros, deberás cambiar parte del horario de tarde o noche, y no incluir la plaza de toros, los combates taurinos y el flamenco; El 20/9 solo debe reservarse para transporte, cena y descanso.",
          "map": "https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Toros%20de%20la%20Real%20Maestranza%20Sevilla",
          "source": "https://www.realmaestranza.com/"
        }
      ]
    }
  ],
  "madrid": [
    {
      "title": "Nota de retiro · opcional el 24 de septiembre",
      "lead": "Sólo un corto paseo después del Prado, si el tiempo y las energías lo permiten.",
      "day": 13,
      "parts": [
        {
          "when": "Parque del Retiro · Opcional",
          "title": "Palacio de Cristal Palacio de Cristal",
          "text": "El Palacio de Cristal es un edificio de cristal y hierro en el Parque del Retiro. Consulta el 15/12/2026: Aún hay información oficial sobre renovación y cierre. Se espera que el proyecto se lleve a cabo en 2027, y no se ha confirmado que haya reabierto en septiembre. El itinerario se centrará primero en caminar por el parque y su aspecto visible; Si se confirma que está abierto antes de la salida, visítelo de acuerdo con las reglas del sitio. No está predeterminado que puedas ingresar al lobby para tomar fotografías.",
          "map": "https://www.google.com/maps/search/?api=1&query=Palacio+de+Cristal+Madrid",
          "source": "https://www.museoreinasofia.es/en/visit/retiro-park-galleries/"
        }
      ]
    },
    {
      "title": "Madrid Centro · 25 Septiembre",
      "lead": "Después del palacio, salida de la tarde flexible para el centro histórico.",
      "parts": [
        {
          "when": "Puerta del Sol · Opciones Centro Ciudad",
          "title": "Señal de kilómetro cero y antiguo edificio postal",
          "text": "La señal del kilómetro cero en la Puerta del Sol representa el punto de partida de las carreteras radiales de España, no el centro geográfico de España. El cartel está en la acera frente al antiguo edificio postal, la Real Casa de Correos. Puedes tomar una foto breve al pasar y prestar atención a la multitud y las pertenencias. El edificio es ahora la sede de la Comunidad de Madrid. Cada Nochevieja, todo el mundo come doce uvas para dar la bienvenida al Año Nuevo. Esta actividad no ocurre todas las medianoches.",
          "photo": "sol",
          "map": "https://www.google.com/maps/search/?api=1&query=Kilometro+Cero+Puerta+del+Sol+Madrid",
          "source": "https://www.comunidad.madrid/real-casa-correos"
        }
      ],
      "day": 14
    }
  ],
  "barcelona": {
    "title": "La historia de Gaudí",
    "lead": "Dedique tres minutos a conocerlo antes de la salida, y las curvas que vea el 28 y 29 de septiembre serán más interesantes.",
    "parts": [
      {
        "when": "1852–1878",
        "title": "Niños que crecen mirando la naturaleza",
        "text": "Antonio. Antoni Gaudí nació en una familia de caldereros del sur de Cataluña. Cuando era niño padecía reumatismo y no podía jugar a menudo con sus amigos, por lo que pasaba mucho tiempo observando plantas, animales y piedras. Estas formas luego se convirtieron en sus edificios. Se dice que cuando se graduó en la escuela de arquitectura, el director dijo: No sé si este diploma se lo dan a un genio o a un loco."
      },
      {
        "when": "1900–1914",
        "title": "Park Güell: un barrio que no vende",
        "text": "El industrial Quayle admiraba a Gaudí y se convirtió en su mecenas más importante. Inicialmente los dos querían construir un complejo residencial con jardín en la ladera, planeando alrededor de 60 terrenos, pero al final sólo se construyeron dos casas. El plan fracasó, pero los coloridos bancos de azulejos rotos y los pilares de piedra que parecían un bosque permanecieron y más tarde se convirtieron en un parque público para los ciudadanos.",
        "visit": "Fui a verlo en la mañana del 28/9.",
        "photo": "guell"
      },
      {
        "when": "1904–1912",
        "title": "Dos casas, una avenida",
        "text": "Casa Batlló es una casa antigua reformada, con un tejado como el lomo de un dragón y un balcón como un antifaz. La pared exterior de La Pedrera, a unos cientos de metros de distancia, parece olas. Fue ridiculizada por los ciudadanos como \"La Pedrera\" (La Pedrera), apodo que aún se utiliza en la actualidad.",
        "visit": "29 de septiembre: interior Casa Batlló, exterior Casa Milà; un solo interior",
        "photo": "batllo"
      },
      {
        "when": "1883–1926",
        "title": "Sagrada Familia: una vida sin fin",
        "text": "Gaudí se hizo cargo de la Sagrada Familia a la edad de 31 años y dedicó los últimos diez años de su vida casi exclusivamente a esto. Sabía que nunca lo vería terminado, pero aún así dejó el modelo para que lo continuaran las generaciones futuras. Al entrar en el interior, los pilares se ramifican hacia arriba como troncos de árboles y la luz del sol brilla a través de las vidrieras, haciéndote sentir como si estuvieras en un bosque.",
        "visit": "28/9 Entra y escucha al guía turístico por la tarde.",
        "photo": "sagrada"
      },
      {
        "when": "junio de 1926",
        "title": "el maestro no reconocido",
        "text": "Gaudí fue atropellado por un tranvía en la carretera. Vestido con sencillez y sin papeles, fue tratado como un vagabundo, retrasó el tratamiento médico y murió tres días después, a los 73 años. Muchos ciudadanos salieron a la calle para despedirse y fue enterrado en la cripta de la Sagrada Familia."
      }
    ]
  }
};
