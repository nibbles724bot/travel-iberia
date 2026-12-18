// Planning estimates; 2027 dates, sea conditions and opening hours require reconfirmation.
const cities = [
 {
  "id": "porto",
  "name": "Porto",
  "en": "PORTO",
  "dates": "09.12 — 09.14",
  "nights": 3,
  "color": "#e7cb83",
  "symbol": "♡",
  "stay": "Bolhão／São Bento",
  "intro": "Porto is a port city at the mouth of the Douro River and Portugal’s second-largest city. Hills, red-tiled roofs, blue-and-white tiles and a relaxed waterfront define its character. Its historic centre became a UNESCO World Heritage Site in 1996."
 },
 {
  "id": "lisbon",
  "name": "Lisbon",
  "en": "LISBON",
  "dates": "09.15 — 09.17",
  "nights": 3,
  "color": "#bacfd7",
  "symbol": "≈",
  "stay": "Baixa/Chiado, give priority to those near the subway",
  "intro": "Lisbon (Lisboa), Portugal’s capital, shares Rome’s nickname: the City of Seven Hills. Yellow trams, funiculars and lifts reflect its steep terrain. Historic lanes reward slow walks, with distinctive sights around each corner. Keep Sintra and choose your priorities between Belém and the old town."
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
  "stay": "Lagos/Portimão (near the boat tour departure pier)",
  "intro": "Stay two nights, with one full day for a Benagil coastal boat trip."
 },
 {
  "id": "seville",
  "name": "Seville",
  "en": "SEVILLE",
  "dates": "09.20 — 09.21",
  "nights": 2,
  "color": "#c7d1af",
  "symbol": "❋",
  "stay": "Santa Cruz／Centro",
  "intro": "Seville topped Lonely Planet’s Best in Travel 2018 city list. Its tourism office describes roughly 300 sunny days a year; the Alcázar and Plaza de España have appeared in Game of Thrones and Star Wars: Episode II. The Alcázar, cathedral and Santa Cruz are close together in the old town. Plaza de España lies outside it; use transport when tired. After the crossing from southern Portugal, focus on the palace and cathedral."
 },
 {
  "id": "granada",
  "name": "Granada",
  "en": "GRANADA",
  "dates": "09.22 — 09.23",
  "nights": 2,
  "color": "#e8ad95",
  "symbol": "✿",
  "stay": "Centro／cathedral area",
  "intro": "Travel directly from Seville and keep a full day for the Alhambra."
 },
 {
  "id": "madrid",
  "name": "Madrid",
  "en": "MADRID",
  "dates": "09.24 — 09.26",
  "nights": 3,
  "color": "#f4bd4b",
  "symbol": "☀",
  "stay": "Las Letras／Retiro surroundings",
  "intro": "Allow time for the Royal Palace, art museums and Toledo."
 },
 {
  "id": "barcelona",
  "name": "Barcelona",
  "en": "BARCELONA",
  "dates": "09.27 — 09.30",
  "nights": 3,
  "color": "#d9ad83",
  "symbol": "✺",
  "stay": "Eixample／near subway",
  "intro": "Finish with Gaudí’s architecture and the Mediterranean.",
  "caution": "There are many pickpockets in Barcelona, and they are most common in the subway, Sants station, Las Ramblas, Gothic Quarter, around the Sagrada Familia and Barceloneta Beach. Carry your bag slanted in front of you and zip it up, and keep your phone away from the table or in your back pocket. Protect your bag first when someone throws something at you, asks you to sign your name, or approaches to ask for directions. Spain stipulates that foreigners must be able to show their identity and legal stay documents. Please bring your original passport with you when going out. Put it in a hidden pocket or cross-body bag with a zipper bag inside your clothes. Do not put it with your wallet or mobile phone. Save your passport photo on your mobile phone and keep a copy when traveling."
 }
];
const plan = [
 [
  "transit",
  "Depart Taipei for Portugal",
  "Travel to Taoyuan Airport for check-in and baggage drop.",
  "Fly from Taipei toward Porto; connections depend on the ticket booked.",
  "Overnight flight or transfer; plan to arrive the following day.",
  ""
 ],
 [
  "porto",
  "Arrive in Porto: riverside and an optional Gaia stroll",
  "Transfer from Porto Airport, leave luggage and rest. Do not reserve a timed cellar tour on arrival day.",
  "If your flight arrives early and you feel well, walk from Ribeira across the lower bridge deck to the Gaia cellar district. A simple walk-in tasting is optional; add no tower climbs.",
  "Have dinner near your accommodation or the river. If tired, take transport back and skip crossing the bridge.",
  "Stay in Porto. Rest comes first; Gaia and tasting are optional. Cancel them after delays rather than forcing them into tomorrow."
 ],
 [
  "porto",
  "Old town and Livraria Lello; sunset at Jardim do Morro",
  "Reserve the earliest suitable Livraria Lello slot. Then see nearby Carmo Church and Clérigos Tower; climbing the tower is optional.",
  "Visit São Bento Station and Porto Cathedral, then have lunch and rest. Choose at most one extra tiled church or café if it is on your way.",
  "Cross the upper bridge deck or take Metro D to Jardim do Morro for sunset. Use transport back if needed; do not add cellars or another lower-waterfront circuit.",
  "Stay in Porto. Split today into old-town sights and sunset, with roughly 4–6 km of walking reducible by metro. The cellar district is now an arrival-day option."
 ],
 [
  "porto",
  "Douro Valley: a full day among the vineyards",
  "Join a day tour from Porto to the Douro Valley, with time for valley and vineyard photographs.",
  "Visit your pre-booked winery and have lunch; a short river cruise depends on the tour package.",
  "Return to Porto for a simple dinner and pack for tomorrow.",
  "A full-day tour on Tuesday, 14 September, taking about 9–11 hours. Add no city sightseeing. Confirm the winery opens on Tuesdays; harvest activities are subject to the winery and season. Non-drinkers can request alternatives."
 ],
 [
  "lisbon",
  "Morning train to Lisbon",
  "Choose a morning CP Alfa Pendular or Intercidades service from Porto Campanhã to Lisbon.",
  "Allow about 3–3.5 hours on the train, plus transfers at both ends. Leave your luggage, have lunch and rest.",
  "Explore Baixa and Chiado at an easy pace in the afternoon, followed by dinner.",
  "Check out of Porto on 15 September after three nights, 12–14 September. Choose a morning service when the timetable opens; no exact departure is assumed."
 ],
 [
  "lisbon",
  "Belém and a taste of old Lisbon",
  "Visit Jerónimos Monastery at your reserved time, then stop for a pastel de Belém.",
  "Depending on energy, choose the Belém waterfront, including the Discoveries Monument and Belém Tower exteriors, OR return to Alfama and the Santa Luzia viewpoint. Both areas are optional, not compulsory.",
  "Rest at your accommodation. For Fado, reserve a small venue where you can dine and listen, and avoid a very late night.",
  "Stay in Lisbon. Focus on selected sights, leaving time for lunch, transfers and rest. The monastery normally closes on Mondays; this visit is on Thursday, 16 September. The National Tile Museum remains closed for works; keep it outside the must-visit itinerary and buy no tickets in advance."
 ],
 [
  "lisbon",
  "Sintra: palaces on the hill",
  "Take the train to Sintra. Reserve a timed Pena Palace visit and arrange the uphill transfer.",
  "After lunch, choose Quinta da Regaleira or an old-town walk according to your energy.",
  "Return to Lisbon and pack for tomorrow’s journey south.",
  "Stay in Lisbon. Give 17 September to Sintra, with Pena Palace as the main visit and Regaleira optional. Do not add Cabo da Roca to this full day."
 ],
 [
  "algarve",
  "South to the Algarve, then an easy coastal afternoon",
  "Take an early CP Alfa Pendular or Intercidades to Tunes, then a local train or taxi to Lagos or Portimão. The Lisbon–Tunes rail segment alone is estimated at 2.5–3.5 hours.",
  "Allow half a day including connections, hotel transfer and luggage; roughly 3.5–5 hours or more door to door. Choose a nearby beach walk. Only if early and energetic, take a taxi to a short section of the Seven Hanging Valleys Trail.",
  "Leave cliff paths before dark, eat near your hotel and check tomorrow’s pier, sea updates and cancellation terms.",
  "Optional self-drive: rent a car in Lagos or Portimão for two days (pick up on the afternoon of 9/18, return on the morning of 9/20) to link the Seven Hanging Valleys, Benagil and Praia da Marinha without waiting for transfers. Add the electronic motorway toll device when you rent, and bring an International Driving Permit with your Taiwanese licence. Stay in Lagos or Portimão, not Faro. No second cave trip today. The trail is optional and requires return transport and daylight. Move the single boat trip to today only if you arrive early, are settled and the operator recommends it for tomorrow’s conditions; do not book both days."
 ],
 [
  "algarve",
  "One Benagil excursion, with optional coast time",
  "Take the licensed morning boat tour if conditions permit. Morning does not guarantee calmer water or better light. Book only one cave activity.",
  "Allow 1.5–2 hours on the water plus check-in and transfers. Add Praia da Marinha only if the actual pier and your energy allow; Lagos or Portimão piers are not within a short beach walk.",
  "Return to your accommodation, rest and pack for tomorrow’s border crossing.",
  "With a rental car, drive to the Benagil or Carvoeiro meeting point and continue to Praia da Marinha after the boat trip; beach car parks are small in September, so arrive early. A boat tour remains the main plan. A kayak tour is an alternative only if permitted by current rules and led by a licensed operator; confirm weather, meeting point and price. No independent paddling, swimming into the cave or landing on its beach. If cancelled, choose land-based coast time, not a replacement tour on 20 September."
 ],
 [
  "seville",
  "Border day: morning coach or private transfer",
  "There is no direct cross-border train from southern Portugal to Andalusia. Option A: check morning coaches to Seville from near your accommodation first; otherwise connect via Faro or Albufeira for ALSA or FlixBus.",
  "For Option A, allow roughly 2.5–4 hours on a Faro–Seville coach depending on stops, plus hotel transfers and waiting. Option B is a hotel-to-hotel private transfer: plan about 3–4 hours or longer from Lagos/Portimão, not the shorter Faro estimate.",
  "Check in, take a short local stroll for tapas and rest. No sightseeing tickets or fixed visits today.",
  "If you rent a car, return it in Lagos or Portimão in the morning and take the coach; do not drive into Spain, which avoids a cross-border one-way fee. Check connections, luggage and local times: Spain is one hour ahead. Obtain an all-inclusive vehicle quote before choosing a private transfer; divide by the actual passengers. Replace local-connection and border-coach costs rather than adding both options."
 ],
 [
  "seville",
  "Morning Alcázar and cathedral; evening Plaza de España",
  "Reserve the earliest Real Alcázar slot, then a late-morning or near-noon cathedral visit. Allow 30–45 minutes between them for leaving, walking, queues and security.",
  "Have lunch and a proper indoor break. Do not fill midday with Triana or park walking.",
  "Visit Plaza de España in the evening, then have dinner.",
  "Stay in Seville. If cathedral slots do not fit, shorten the palace gardens and protect both booking times. Skip optional stops before sacrificing rest."
 ],
 [
  "granada",
  "A slow Seville breakfast, then directly to Granada",
  "After an unhurried breakfast, take a direct Renfe Avant to Granada, commonly about 2.5–3 hours. Confirm 2027 services; do not stop over in Córdoba.",
  "Leave luggage, eat and rest. Visit Granada Cathedral if its opening hours fit, then take a short walk through the Alcaicería market lanes.",
  "Have a simple central dinner and an early night before the Alhambra.",
  "The Córdoba stop is removed, along with luggage-storage and two-ticket stress. Direct means no change of train, not necessarily no intermediate stops. If the train does not suit, compare the direct ALSA bus, about 3–4 hours. See only the cathedral exterior if arrival is late or tiring."
 ],
 [
  "granada",
  "Alhambra: a day for the red palace",
  "Visit the Nasrid Palaces at the exact time on your ticket; bring the matching original passport.",
  "Allow about 4–5 hours for the Alhambra complex. Schedule garden sections around heat and your palace time.",
  "If you still have energy, make a short Albaicín or viewpoint visit in the cooler evening.",
  "Stay in Granada. The Nasrid Palace time takes priority over heat avoidance. Keep outdoor gardens and hillside walks to cooler periods where possible; hydrate and rest."
 ],
 [
  "madrid",
  "Arrive in Madrid: Prado and a short park walk",
  "Take a morning Granada–Madrid train, estimated at 3.5–4.5 hours. Allow extra time for station transfers and luggage before starting the afternoon.",
  "Make the Prado today’s only main indoor visit, with a paid afternoon reservation. If arrival goes smoothly, add a short nearby Retiro walk afterwards, not a full park tour.",
  "Alternatively, the current Monday–Saturday free period is 18:00–20:00, subject to 2027 confirmation and queues; skip the park if using this later option. Eat and rest.",
  "No palace interior today. Prado appears only on 24 September, not again tomorrow. Free entry does not mean no queue. After delays, shorten or skip the museum/park rather than automatically overloading 25 September."
 ],
 [
  "madrid",
  "Royal Palace, then the literary quarter and Puerta del Sol",
  "Reserve the first suitable Royal Palace admission and allow about 2–3 hours.",
  "Have lunch at Mercado de San Miguel only if it has reopened; current notices mention restoration. Otherwise eat near Plaza Mayor. Stroll to Puerta del Sol and Las Letras as energy allows.",
  "Dinner in a neighbourhood you like, then rest. Do not repeat the Prado or Retiro.",
  "Stay in Madrid. The palace and central streets are enough. Confirm the market’s 2027 status; the Crystal Palace belongs only to the previous day’s optional park walk."
 ],
 [
  "madrid",
  "Toledo: a page from the Middle Ages",
  "Take the train to Toledo and walk the old town and Jewish Quarter first.",
  "Visit the cathedral according to Sunday visitor hours; fit lunch around the confirmed entry time.",
  "Return to Madrid for dinner and pack for Barcelona.",
  "Stay in Madrid. On Sunday, do not assume morning cathedral sightseeing. A viewpoint detour is optional; use a taxi if tired."
 ],
 [
  "barcelona",
  "Arrive in Barcelona: old town and the Palau",
  "Take an early Madrid Puerta de Atocha–Barcelona Sants train, commonly about 2.5–3.5 hours. Check your ticket, then leave luggage and have lunch.",
  "Explore the Gothic Quarter and Barcelona Cathedral exterior. Reserve a sufficiently late Palau de la Música visit, about 50 minutes, only once the train connection is realistic. Avoid another timed cathedral ticket.",
  "Have a simple old-town dinner and rest; do not add Passeig de Gràcia today.",
  "The Palau moves from 29 to 27 September. Check ticket change terms and leave a generous arrival buffer. If you prefer no arrival-day ticket risk, keep the Palau on 29 September instead of a Gaudí-house interior; never book it twice."
 ],
 [
  "barcelona",
  "Morning Sagrada Família; later Park Güell",
  "Choose an available Sagrada Família entry or guided-tour slot between 09:00 and 10:30. Allow 2–3 hours including the tour; 10:30 is not a required departure time.",
  "Eat and rest, then choose a later-afternoon general-visitor Park Güell slot to avoid peak heat. Leave at least four hours between ticket entry times, and more if the guided tour or transport needs it.",
  "If you feel up to it, have coffee and dinner in Gràcia afterwards; otherwise return to your hotel.",
  "Reserve separately. Do not rush the visit just for a promised lighting effect; light varies with weather, season and position. Arrive early for Sagrada Família and bring your passport, headphones and suitable clothing."
 ],
 [
  "barcelona",
  "Passeig de Gràcia and a Mediterranean farewell",
  "Enter Casa Batlló and see Casa Milà from outside. If you prefer Casa Milà, replace Batlló one for one rather than buying two interior tickets.",
  "Stroll along Passeig de Gràcia, take a break, then visit Barceloneta beach if you have energy. No repeat Palau visit.",
  "Choose a seaside or local farewell dinner, perhaps seafood rice, and pack for home.",
  "Stay in Barcelona. The Palau is normally completed on 27 September. If moved back to today to avoid arrival-day risk, it replaces the Gaudí-house interior; choose one. Watch belongings on the beach and check restaurant menus and portions."
 ],
 [
  "barcelona",
  "Depart Barcelona for Taipei",
  "Check out and travel to Barcelona Airport according to your flight time.",
  "Allow time for check-in, security and departure formalities.",
  "Fly or connect overnight toward Taiwan.",
  "Choose a flight arriving in Taiwan on 1 October."
 ],
 [
  "return",
  "Arrive home in Taiwan",
  "",
  "Arrive at Taoyuan Airport, clear immigration and collect luggage.",
  "Go home, rest and adjust to the time difference.",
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
  "Airport flat road/sedentary",
  "Low"
 ],
 [
  "1–3",
  "Mostly waterfront; optional bridge crossing. Skip it after a tiring flight.",
  "Low"
 ],
 [
  "4–6",
  "Old-town slopes and steps; metro can shorten the sunset trip.",
  "Moderate"
 ],
 [
  "2–4",
  "Terraced slopes; long drive",
  "Moderate"
 ],
 [
  "2–4",
  "Station level road and urban gentle slope",
  "Low"
 ],
 [
  "4–7",
  "The road is flat by the river; if you choose Alfama, there is a steep slope.",
  "Moderate–high"
 ],
 [
  "5–8",
  "Hillside, Palace Stairs",
  "High"
 ],
 [
  "1–3",
  "Station transfers and an optional short coastal walk. Cliff paths increase effort.",
  "Low–moderate"
 ],
 [
  "2–4",
  "Pier steps, rocking boats; level differences on coastal walks",
  "Moderate"
 ],
 [
  "1–3",
  "Long-distance transfers, dragging luggage and sitting for long periods of time make you tired even though you don’t walk much.",
  "High (traffic fatigue)"
 ],
 [
  "5–8",
  "Standing indoors for a long time in the palace, on the square road in the evening",
  "Moderate–high"
 ],
 [
  "2–4",
  "One train, then central Granada; cathedral entry depends on arrival.",
  "Low–moderate"
 ],
 [
  "6–9",
  "Slopes, stairs and mountain castles in the park",
  "High"
 ],
 [
  "2–4",
  "Museum standing after train travel; only a short optional park walk.",
  "Moderate"
 ],
 [
  "4–6",
  "Palace standing and a flexible city-centre walk.",
  "Moderate"
 ],
 [
  "5–8",
  "Mountain city steep slope and stone road",
  "High"
 ],
 [
  "3–5",
  "Urban flat road, old city stone slabs",
  "Moderate"
 ],
 [
  "5–8",
  "Park uphill and stairs",
  "Moderate–high"
 ],
 [
  "4–7",
  "The avenue and the seaside are generally flat",
  "Moderate"
 ],
 [
  "1–3",
  "Airport flat road/sedentary",
  "Low"
 ],
 [
  "0–2",
  "Airport flat road/sedentary",
  "Low"
 ]
];
const bookingCatalog = {
 "royal-madrid": [
  "Royal Palace of Madrid",
  "https://tickets.patrimonionacional.es/en/tickets/palacio-real-de-madrid",
  "2–3 hours",
  "State events may cause closures; check the visitor calendar.",
  "Visit on the morning of 25 September. No palace interior visit is planned for the arrival day, 24 September. Confirm state-event closures and available slots."
 ],
 "prado": [
  "Prado Museum",
  "https://www.museodelprado.es/en/visit-the-museum",
  "2.5–3 hours",
  "Usually open daily; check holiday closures and the official calendar.",
  "Visit only on 24 September. Prefer a paid afternoon slot for predictable entry. The current Monday–Saturday free window is 18:00–20:00; check 2027 rules and queues, and skip Retiro if using it. Do not duplicate on 25 September."
 ],
 "cordoba-mosque": [
  "Mosque–Cathedral of Córdoba",
  "https://tickets.mezquita-catedraldecordoba.es/",
  "1.5–2 hours",
  "22 September is Wednesday. Religious services can restrict visits, including Sunday mornings; check the day’s calendar.",
  "Confirm luggage storage and both trains first. Allow only about three hours in Córdoba; if connections fail, cancel the stop and travel directly to Granada."
 ],
 "nasrid": [
  "Alhambra / Nasrid Palaces",
  "https://tickets.alhambra-patronato.es/en/",
  "Entire park 4–5 hours",
  "Normally open daily; check special holidays and events.",
  "Check the official sales calendar now. Official tourism pages give different advance windows (three months and one year), so do not wait for a presumed June release. Prioritize the timed Nasrid Palaces ticket with matching passport details."
 ],
 "alcazar": [
  "Real Alcázar of Seville",
  "https://www.alcazarsevilla.org/",
  "2–3 hours",
  "State events and special dates can change access; check the booking calendar.",
  "Choose the earliest slot on 21 September, followed by a late-morning cathedral visit. Leave 30–45 minutes between bookings."
 ],
 "seville-cathedral": [
  "Seville Cathedral / Giralda",
  "https://www.catedraldesevilla.es/en/",
  "1.5–2 hours",
  "Religious services restrict sightseeing; Sunday visitor access normally starts later.",
  "Visit late morning or near noon on 21 September after the Alcázar. Keep a transfer and entry buffer, rest at midday and climb the Giralda only if you feel up to it."
 ],
 "jeronimos": [
  "Jerónimos Monastery",
  "https://mosteirojeronimos.torrebelem.gov.pt/en/visitar",
  "1.5–2 hours",
  "Normally closed on Mondays and specified holidays; state events may also affect access.",
  "The planned visit is Thursday, 16 September, but check the 2027 opening and reservation calendar."
 ],
 "pena": [
  "Pena Palace",
  "https://www.parquesdesintra.pt/en/parks-monuments/park-and-national-palace-of-pena/",
  "2–3 hours",
  "Normally open daily; severe weather or other safety restrictions can alter access.",
  "Book a timed palace entry. Allow enough time for the uphill transfer and the walk from the park entrance to the palace."
 ],
 "regaleira": [
  "Quinta da Regaleira (optional)",
  "https://www.regaleira.pt/en/",
  "1.5–2 hours",
  "Check the official calendar for holidays and exceptional closures.",
  "Choose Regaleira OR an old-town walk according to your energy. Confirm the Pena Palace booking first."
 ],
 "sagrada": [
  "Sagrada Família",
  "https://sagradafamilia.org/en/sagrada-familia-and-guided-tour",
  "2–3 hours",
  "Normally open daily; religious events may change visitor hours.",
  "On 28 September, choose an entry or guided-tour slot between 09:00 and 10:30 and allow 2–3 hours. Choose a tour language you understand; bring headphones. Leave at least four hours before Park Güell entry, increasing the buffer for tour duration and transport.",
  "Book ahead · Guided visit recommended"
 ],
 "guell": [
  "Park Güell",
  "https://parkguell.barcelona/en/buy-tickets/",
  "1.5–2 hours",
  "Normally open daily; general visitors have specific booking hours.",
  "On 28 September, reserve a later-afternoon general-visitor slot after Sagrada Família, lunch and rest. Current official booking opens up to three months ahead: start checking around 28 June 2027, not late July."
 ],
 "batllo": [
  "Casa Batlló (choose one house)",
  "https://www.casabatllo.es/en/online-tickets/",
  "1.5–2 hours",
  "Normally open daily; check event-related schedule changes.",
  "Choose either Casa Batlló or Casa Milà for an interior visit, avoiding duplicate ticket budgets."
 ],
 "mila": [
  "Casa Milà / La Pedrera (choose one house)",
  "https://www.lapedrera.com/en/visits",
  "1.5–2 hours",
  "Normally open daily; check the schedule for special events.",
  "Choose either Casa Milà or Casa Batlló for an interior visit."
 ],
 "lello": [
  "Livraria Lello (optional)",
  "https://www.livrarialello.pt/en/",
  "45–60 minutes",
  "The current planning reference is 09:00–19:00 daily, checked in December 2026; reconfirm before visiting.",
  "Reserve the earliest suitable 13 September slot. Lello is the main paid city visit; avoid adding Palácio da Bolsa or a timed cellar tour to the same full day. Check ticket/book-credit terms."
 ],
 "douro": [
  "Douro Valley full-day tour",
  "https://www.visitportugal.com/en/content/portugal-vindima-experience",
  "9–11 hours (including round trip)",
  "Each winery sets its own closure days and harvest activities.",
  "14 September is Tuesday. Confirm that your chosen winery opens that day. When booking transport-inclusive tours, check whether lunch, a cruise and harvest activities are included."
 ],
 "toledo-cathedral": [
  "Toledo Cathedral",
  "https://www.catedralprimada.es/",
  "1.5–2 hours",
  "Sunday services affect sightseeing hours; confirm afternoon admission.",
  "The visit falls on Sunday, 26 September. Explore the old town first, then enter at the officially available afternoon time."
 ],
 "benagil": [
  "Benagil Cave boat tour",
  "https://www.visitportugal.com/en/content/praia-de-benagil",
  "The boat trip lasts about 1.5–2 hours, please allow additional time for transfer",
  "Operations and cave access depend on sea conditions and port notices; entry is not guaranteed.",
  "One excursion only, primarily on 19 September. Move to 18 September only if the operator recommends it and you arrive early enough; never book two tours. Confirm pier, transfers, cave restrictions and cancellation terms. Morning conditions are not guaranteed."
 ],
 "palau": [
  "Palau de la Música Catalana",
  "https://www.palaumusica.cat/en/buy-tickets_1641072/",
  "50-minute visit; allow 1–1.5 hours including entry",
  "Visitor access depends on rehearsals, concerts and the official booking calendar.",
  "Move to a late-afternoon visit on 27 September, after the train, luggage drop and lunch, with a generous delay buffer. If that risk is unacceptable, move it to 29 September INSTEAD OF the Gaudí-house interior. Visits and concerts are separate tickets.",
  "Book ahead"
 ],
 "granada-cathedral": [
  "Granada Cathedral",
  "https://catedraldegranada.com/precios-horarios-de-la-visita/",
  "About 1 hour",
  "Religious services may restrict access; check the official visitor calendar.",
  "Planned for the afternoon of 22 September after arrival and rest. If late or tired, see the exterior only; the Alhambra tomorrow takes priority."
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
  "Porto Airport→city",
  "Airport transfer",
  3,
  12
 ],
 [
  "Porto → Lisbon",
  "train",
  20,
  45
 ],
 [
  "Lisbon→Algarve accommodation",
  "Intercity bus/train",
  25,
  45
 ],
 [
  "Algarve accommodation → Faro transfer",
  "Bus/regional train",
  8,
  18
 ],
 [
  "Benagil/coast connection at both ends",
  "local connection",
  15,
  35
 ],
 [
  "Seville → Granada (direct train)",
  "Planning estimate; confirm 2027 ticket",
  35,
  65
 ],
 [
  "Granada→Madrid",
  "high speed rail",
  35,
  80
 ],
 [
  "Madrid→Barcelona",
  "high speed rail",
  45,
  100
 ],
 [
  "Barcelona city → airport",
  "Airport transfer",
  8,
  18
 ],
 [
  "Transportation in Porto City",
  "urban area",
  12,
  20
 ],
 [
  "Transportation in Lisbon city",
  "urban area",
  15,
  30
 ],
 [
  "Transportation in Seville City",
  "urban area",
  8,
  15
 ],
 [
  "Granada city transportation",
  "urban area",
  8,
  15
 ],
 [
  "Madrid urban transportation",
  "urban area",
  15,
  25
 ],
 [
  "Transportation in Barcelona",
  "urban area",
  15,
  25
 ],
 [
  "Toledo round trip and transfers",
  "suburbs",
  25,
  45
 ],
 [
  "Round trip and uphill transfer from Sintra",
  "suburbs",
  15,
  30
 ]
];
// Where to sleep in each city: planning suggestions, confirm against the booked tickets and boat pier.
const lodgingGuide = {
 porto: {area: "Priority is given to areas near Bolhão Metro Station, and options are available near São Bento Railway Station.", why: "The living functions are good and it is convenient to take public transportation; the Airport Metro Line E goes directly to Bolhão, and you can walk to the Cathedral and the Ribeira River. The São Bento station is in the middle of the slope. You have to go up and down in any direction. It is easier to choose Bolhão with luggage; most day trips to the Douro Valley gather in the city center.", hotels: [
  {name: "Grande Hotel do Porto Porto Grand Hotel", query: "Grande Hotel do Porto", note: "Give this one a priority. Bolhão metro station is a 3-minute walk on mostly flat roads. The reference price is approximately NT$4,954 per night."},
  {name: "Mercure Porto Centro Aliados Mercure Porto Centro Aliados", query: "Mercure Porto Centro Aliados", note: "Close to Avenida de Alliance, a 9-minute walk to Bolhão on mostly flat roads. The reference price is approximately NT$4,362 per night."},
  {name: "262 Boutique Aliados", query: "262 Boutique Aliados Porto", note: "Next to the town hall, 6 minutes walk to Trindade metro station, no need to change trains to the airport. The reference price is approximately NT$3,661 per night."}
 ], alt: "If you live in the old town, you can walk to all the scenic spots; if you live in the riverside area, you mainly want to have a view of the Douro River from your room. Before making a reservation, use Google Maps Street View to walk from the station to the hotel entrance to see the slopes and stairs clearly. The scenery along the Ribeira River is the best, but the slopes are steep and there are many stone roads. It is hard to drag luggage and it is also more lively at night."},
 lisbon: {area: "Baixa／Chiado", why: "Baixa is one of the few flat areas in Lisbon, close to the Baixa-Chiado subway station; walk to Rossio station to take the train to Sintra, and the tram to Belém is also nearby.", alt: "Avenida da Liberdade/Restauradores is also flat and close to Rossio; Alfama has a good atmosphere but has many slopes, so it is not recommended to check in with large luggage."},
 algarve: {area: "Portimão or Lagos", why: "Book the Benagil boat tour first, and then stay near the departure port: Portimão is closer to Benagil, and the old town of Lagos is more interesting. There are trains and buses to Faro from both places, and the cross-border trip on 9/20 is relatively smooth.", alt: "Choose a hotel or accommodation within walking distance of the train station or bus station; Faro only provides transfers, not accommodation."},
 seville: {area: "Santa Cruz／Centro", why: "It's within walking distance of the palace and cathedral, so you can catch the earliest admission time in the morning, and you can go back to your hotel to escape the heat at noon.", alt: "The alleys in Santa Cruz are narrow and cannot be entered by cars. If you choose a hotel on Puerta de Jerez or Menéndez Pelayo Avenue, a taxi can only park at the door; the Arenal area is an alternative."},
 granada: {area: "Centro／cathedral area", why: "The terrain is flat, and the minibus to the Alhambra departs from Plaza Isabel la Católica in the city center. It is convenient to connect to the station and eat.", alt: "The Alhambra Palace can be seen in the lower section of Albaicín (Paseo de los Tristes), but there is a lot of uphill; it is not recommended to drag luggage and stay in the upper section of the hillside."},
 madrid: {area: "Las Letras／Retiro surroundings", why: "It is within walking distance to the Prado Museum and Retiro Park; it is close to Atocha Station, where trains to Toledo and Barcelona depart.", alt: "Sol/Ópera is close to the palace and has many restaurants, but it is noisy at night."},
 barcelona: {area: "Eixample (near Passeig de Gràcia/Diagonal metro station)", why: "The streets are wide and quiet at night; you can walk to Casa Batlló and La Pedrera, and the subway goes directly to La Sagrada Familia (L2/L5) and the Park Guell area (L3). The airport bus stops at Plaça Catalunya.", alt: "Avoid the area along La Rambla: there are many pickpockets and it’s noisy at night; the Gothic Quarter has an atmosphere but the alleys are narrow and it’s inconvenient to drag luggage."}
};
// Short introductions shown under a landmark's photo. Key = id in places.
const placeNotes = {
 "lello": "The red curved staircase, stained glass skylights and wood-carved bookshelves are all beautiful, and there are many people. It's often heard that it was the inspiration for Harry Potter, but J.K. Rowling clarified in 2020 that she had never been one. Tickets can be discounted to buy books.",
 "clerigos": "Also translated as the Clérigos Tower, it is about 75 meters high and can often be seen when looking up in the old city. An 18th-century Baroque building designed by architect Nicolau Nasoni and completed in 1763. If you buy a ticket, you can climb to the top to see a 360-degree view of the city. You have to climb more than 200 steps.",
 "ribeira": "In the small square by the Douro River, colorful old houses surround outdoor seating, and there are many restaurants and shops. It's a good place to order a drink with the river view and sit down to relax.",
 "luis": "The double-decker iron bridge across the Douro River is walkable on both the upper and lower levels. It is a classic location for watching river views and sunsets. There are two kinds of scenery during the day and after the lights are turned on. You can see them all at once in the evening of 9/13.",
 "palau": "A modernist concert hall with a stained-glass skylight, mosaics and richly decorated interiors. Visit late on the afternoon of 27 September with a generous train-delay buffer; a concert is a separate booking."
};
// A short story shown at the top of a city's chapter. photo = key in places.
const cityStories = {
  "lisbon": [
    {
      "title": "Fado night",
      "lead": "A guitar, a singing voice, listen to it at dinner on 9/16.",
      "parts": [
        {
          "when": "Background",
          "title": "Portuguese soul songs",
          "text": "Fado is a traditional Portuguese music that was sung in the old neighborhoods of Lisbon in the 19th century. The singer accompanied the Portuguese guitar and sang about longing, destiny, love and the sea. It was listed as an intangible cultural heritage by UNESCO in 2011."
        },
        {
          "when": "9/16 evening",
          "title": "Find a tavern and eat and listen",
          "text": "There are many fado taverns and restaurants in the old alleys of Alfama and Mouraria. Shows usually start after dinner. Make reservations at popular restaurants first and ask about the show time, low consumption and performance fees. I am going to Sintra the next day. After listening to the previous part, I will go back to the hotel. There are many slopes in the old streets, so I can just call a taxi."
        },
        {
          "when": "Entrance etiquette",
          "title": "When the lights dim, don't talk",
          "text": "When the singer starts singing, the whole place becomes silent. Please stop chatting and ordering food, mute your cell phone, ask the store before taking pictures, don’t turn on the flash, and applaud after singing."
        },
        {
          "when": "Filing",
          "title": "You can also hear it in Porto",
          "text": "Porto also has fado restaurants and small shows. If you still have enough energy after watching the sunset on 9/13, you can listen to it in Porto in advance so that you can rest early on 9/16."
        }
      ]
    },
    {
      "title": "Lisboa Card · Calculate before you buy",
      "lead": "Transportation + access to designated attractions; not all attractions are free and do not necessarily need to be purchased for 72 hours.",
      "parts": [
        {
          "when": "Usage",
          "title": "24/48/72 hours, activated for first time use",
          "text": "Lisbon's official city card includes free or discounted transportation and some attractions. Enabled only on first use; consecutive hours are not calendar days. Prices for 2027/September have yet to be announced. Please check the official website before purchasing and do not regard current fares as travel quotes.",
          "map": "https://www.google.com/maps/search/?api=1&query=Ask%20Me%20Lisboa",
          "source": "https://shop.visitlisboa.com/products/lisboa-card"
        },
        {
          "when": "Traffic range",
          "title": "Urban transportation and Sintra/Cascais suburban trains",
          "text": "Applicable to the subway, CARRIS designated buses and trams, and CP to suburban routes. The Sintra train does not include Pena Palace tickets, mountain transfers or all transportation; nor does the AP/IC coach from Porto → Lisbon.",
          "map": "https://www.google.com/maps/search/?api=1&query=Lisboa%20Rossio%20train%20station",
          "source": "https://www.cp.pt/info/en/w/lisboa-card-benefits"
        },
        {
          "when": "How to choose your current itinerary",
          "title": "Compare 9/16 Belém days first before deciding on hours",
          "text": "First add up the actual admission ticket prices and transportation fees, and then compare with the card price. If you are just shopping around the streets, eating egg tarts or looking at building exteriors, you don’t have to go back to the tourist attractions; 9/17 Sintra gives priority to tickets at designated times.",
          "map": "https://www.google.com/maps/search/?api=1&query=Belem%20Lisboa",
          "source": "https://shop.visitlisboa.com/products/lisboa-card"
        },
        {
          "when": "Appointment restrictions",
          "title": "Card holders may still need to make an appointment",
          "text": "Currently, officials require the Jeronimos Monastery and Belém Tower to reserve a different time slot with a physical card number. The number of cardholders is limited, and buying a card does not guarantee admission. The Sintra Palace discounts and pre-sale ticket restrictions will be checked separately. First confirm whether it can match the tickets, and then decide whether to buy a card. The budget will not add up to the already covered expenses.",
          "map": "https://www.google.com/maps/search/?api=1&query=Mosteiro%20dos%20Jeronimos%20Lisboa",
          "source": "https://shop.visitlisboa.com/products/lisboa-card"
        }
      ]
    },
    {
      "title": "Stroll around Alto, Bica and Chiado",
      "lead": "In the afternoon of 9/15, choose a small section according to your arrival time; coffee and dinner are candidates, not all reservations.",
      "parts": [
        {
          "when": "city atmosphere",
          "title": "Bairro Alto Alto",
          "text": "The upper town is located on the hill northwest of the lower town, connected with the Chiado neighborhood. During the day, you can see the old streets and small shops, and at night, there are bars, restaurants and music culture. When you are tired from walking on the day you arrive, you can go back to the hotel and there is no need to stay up late for nightlife.",
          "map": "https://www.google.com/maps/search/?api=1&query=Bairro%20Alto%20Lisboa",
          "source": "https://www.visitlisboa.com/en/places/bairro-alto"
        },
        {
          "when": "Transportation and photography · Optional",
          "title": "Bica cable car street",
          "text": "This is a mountain cable car that runs along a sloped street. It is not an ordinary streetcar or an aerial cable car. Check CARRIS on 2026/12/15: Bica, Glória, Lavra and Santa Justa are still listed as suspended services; whether they will be restored in 2027 must be checked before departure. It is optional with street view appearance. It is not preset for riding. Do not walk on the track to take pictures.",
          "map": "https://www.google.com/maps/search/?api=1&query=Ascensor%20da%20Bica%20Lisboa",
          "source": "https://carris.pt/viaje/alteracoes-de-servico/ascensores-e-elevador-da-carris-temporariamente-encerrados/"
        },
        {
          "when": "Coffee Stop · Optional",
          "title": "A Brasileira Brazilian Cafe",
          "text": "Founded in Chiado in 1905, it is a historical gathering place for Lisbon people and artists. There is a bronze statue of Pessoa outside the door. You can drink coffee and look at the architecture during the walk; look at the menu and wait for a table first, and don’t treat it as a must-have meal.",
          "map": "https://www.google.com/maps/search/?api=1&query=Cafe%20A%20Brasileira%20Chiado%20Lisboa",
          "source": "https://www.visitportugal.com/pt-pt/content/cafe-a-brasileira-lisboa"
        },
        {
          "when": "9/15 Dinner Candidates",
          "title": "Café Buenos Aires Argentinian Bistro",
          "text": "Located at Calçada do Duque 31 B, it is suitable for walking around Chiado. If you want to go there, make a reservation first. The official website currently lists it as open from Monday to Saturday evenings, and does not accept credit cards/debit cards. The business and payment methods will be confirmed in 2027. This is a dinner candidate, not a 9/16 Fado show restaurant.",
          "map": "https://www.google.com/maps/search/?api=1&query=Cafe%20Buenos%20Aires%20Calcada%20do%20Duque%2031%20B%20Lisboa",
          "source": "https://www.cafebuenosaires.pt/en/"
        }
      ]
    },
    {
      "title": "Half-day in Belém · Monastery, custard tart and river bank",
      "lead": "9/16 Mainly the monastery + custard tart; the river bank depends on the energy level, and rest and fado are not compressed for the four points.",
      "parts": [
        {
          "when": "Priority · According to admission time",
          "title": "Jerónimos Monastery",
          "text": "The core tourist attraction of the Belem district, it was listed as a World Heritage Site in 1983 together with the Belem Tower. According to the confirmed ticket type, time period and opening arrangement of the day, go to the nearby custard tart store after visiting.",
          "map": "https://www.google.com/maps/search/?api=1&query=Mosteiro%20dos%20Jeronimos%20Lisboa",
          "source": "https://whc.unesco.org/en/list/263",
          "photo": "jeronimos"
        },
        {
          "when": "Desserts along the way",
          "title": "Pastéis de Belém, a century-old egg tart shop",
          "text": "The shop has been making Egg Belém tarts since 1837 and is located near the convent. Choose between takeout or dine-in. If the queue is too long, your stay will be shortened and you won’t have to queue for a second branch.",
          "map": "https://www.google.com/maps/search/?api=1&query=Pasteis%20de%20Belem%20Lisboa",
          "source": "https://pasteisdebelem.pt/en/history/"
        },
        {
          "when": "Riverbank options · Appearance is the main focus",
          "title": "discoverers monument",
          "text": "Walk from the monastery towards the river bank to experience Portugal's maritime history; the day will focus on the appearance and river views, and there is no plan to climb to the top. To go to the river bank, you must cross roads and railways according to legal pedestrian passages, and you cannot cross directly according to the diagram.",
          "map": "https://www.google.com/maps/search/?api=1&query=Padrao%20dos%20Descobrimentos%20Lisboa",
          "source": "https://www.visitportugal.com/en/content/discovering-lisbon",
          "photo": "discoveries"
        },
        {
          "when": "Further west · Go only if you have the energy level",
          "title": "Belém Tower Torre de Belém",
          "text": "A 16th-century port defense building, it is also a symbol of Portugal's maritime age; it was listed as a World Heritage Site together with the monastery in 1983. Located on the river bank on the west side of the monument, the selection is based on the appearance on the day; the reservation must be confirmed with the card when entering. If you don't have enough time, you can omit it.",
          "map": "https://www.google.com/maps/search/?api=1&query=Torre%20de%20Belem%20Lisboa",
          "source": "https://whc.unesco.org/en/list/263",
          "photo": "belem"
        }
      ]
    }
  ],
  "porto": [
    {
      "title": "How to get to Porto",
      "lead": "In the city, your feet are enough, but beware of the monster on the stone road.",
      "parts": [
        {
          "when": "Arrival 9/12",
          "title": "Porto Airport (OPO) to city",
          "text": "It takes about 30–40 minutes to take the metro line E to Bolhão without changing trains; if you live in São Bento, just take the Trindade and transfer to line D. One-way (Z4) €2.30, plus €0.60 for the first Andante card. Each person must have his or her own card, which must be sensed before getting on the bus. For two people with large luggage, an Uber or Bolt takes about 20 minutes and €15–25, is easier and goes directly to the door, and is usually cheaper than a scheduled taxi. The subway runs until about 12:30 midnight; if you arrive later, call a taxi, reserve a pick-up (approximately €25–50), or take the late-night bus 3M."
        },
        {
          "when": "urban mobility",
          "title": "The scenic spots are concentrated and you can walk through them all",
          "text": "São Bento Station, the Cathedral, the Clérigos Tower, the Ribeira River and the Louis I Bridge are all within walking distance, and there is no need to buy a one-day transportation ticket. There are only two subway lines to remember: the purple E line going to the airport, and the yellow D line running through the old city, passing São Bento, and then taking the upper level of Louis I Bridge to Jardim do Morro on the other side; transfer between the two lines at Trindade station."
        },
        {
          "when": "Stone Road Demon King",
          "title": "The cruelest thing is the feet",
          "text": "The stone road is uneven, with steep slopes and steps, which can make it slippery if it rains. Wear good walking shoes, not new shoes or high heels. The wheels of the suitcase are also tested. Check the wheels and pull rods before setting off. Don't drag your luggage by force, just call a taxi directly to the hotel door. When shopping, try to walk from a higher place to the river, and then take a ride uphill on the way back."
        },
        {
          "when": "Take another ride when you have time",
          "title": "Retro tram: sit and watch the river view",
          "text": "There are also streetcars in Porto, which are more for sightseeing than transportation, and some of the cars have tile patterns on them. Line 1 runs along the river from Infante next to Ribeira to Passeio Alegre on the seaside, which takes about 40 minutes. The outbound journey is on the river side. One way is about €6. Get on the bus and buy a ticket from the driver. The metro's Andante card cannot be used. There is often a queue around noon, and there are fewer people when the bus opens just after 9 o'clock or after 17 o'clock. If the queue is too long, you can take bus No. 500, which also goes along the river to the seaside, about €2.50."
        },
        {
          "when": "Leaving 9/15",
          "title": "Train to Lisbon",
          "text": "Take the Portuguese National Railway (CP): the high-speed train AP takes about 2 hours and 50 minutes, the intercity train IC takes about 3 hours and 15 minutes; the regional train R is very slow, so don’t buy it. Long-distance buses depart from Campanhã station, not São Benedict; you can get there by taking the metro from Bolhão or taking the shuttle bus from São Benedict. Tickets go on sale about 60 days in advance and can be checked around mid-July; you can save up to 65% by buying early, and discount tickets are usually non-refundable. Portuguese railways occasionally go on strike, so check the CP official website for announcements a week before departure and the day before departure. When trains are stopped or sold out, take Rede Expressos or FlixBus instead, which takes about 3 hours 15 minutes to 3 hours and a half, departing from the transfer station next to Campanhã. Although the flight only takes 1 hour, plus the round trip to the airport takes 3–4 hours, it is not cost-effective."
        }
      ]
    },
    {
      "title": "One day walking route",
      "lead": "13 September: a compact old-town walk, a long lunch break and sunset at Jardim do Morro.",
      "parts": [
        {
          "when": "Morning · reserved entry",
          "title": "Livraria Lello → Clérigos",
          "text": "Book the earliest available Lello entry. Afterwards, see Clérigos from outside; climbing the tower is optional. Carmo’s tiled wall is a short optional detour, not another timed visit.",
          "map": "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=Livraria%20Lello%20Porto&destination=Torre%20dos%20Clerigos%20Porto"
        },
        {
          "when": "Afternoon · short old-town loop",
          "title": "São Bento → Porto Cathedral",
          "text": "After a long lunch break, see the station’s azulejos and walk to the cathedral. Choose interior visits according to energy. Skip the descent to Ribeira and the cellars today; those belong to the optional arrival-day walk.",
          "map": "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=Sao%20Bento%20Porto&destination=Se%20do%20Porto"
        },
        {
          "when": "Sunset · use transport uphill",
          "title": "Jardim do Morro",
          "text": "Use Metro D or a taxi to avoid another steep climb. Alternatively cross the upper bridge deck from the cathedral side. Sit in the garden for sunset; Serra do Pilar is an optional extra. Return by metro or taxi when tired.",
          "map": "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=Se%20do%20Porto&destination=Jardim%20do%20Morro"
        },
        {
          "when": "Pacing",
          "title": "One main paid visit",
          "text": "Lello is today’s main reserved visit. Wine tasting is an optional 12 September activity only if arrival goes smoothly; do not book a prepaid slot close to your flight arrival. Other churches, cafés and shops are optional."
        }
      ]
    },
    {
      "title": "Blue and white tiles walk",
      "lead": "Three tiled churches and a station are all on the 9/13 walk.",
      "parts": [
        {
          "when": "Stop 1 · Batalha Square",
          "title": "Church of Santo Ildefonso",
          "text": "There are about 11,000 tiles on the facade, which was designed in 1932 by George. Produced by Jorge Colaço. Remember this name, the last stop is also his work."
        },
        {
          "when": "Stop 2 · Next to Bolhão Metro Station",
          "title": "Chapel of the Soul Capela das Almas",
          "text": "The entire exterior wall is covered with blue and white tiles, completed in 1929, and depicts the story of St. Francis and St. Catalina. Located on the lively Santa Catarina street, when there are many people, you have to wait a while before you can take pictures of the entire wall."
        },
        {
          "when": "Stop 3 · Near the Clérigos Tower",
          "title": "Carmo Church Igreja do Carmo",
          "text": "The entire side of the church is covered with blue and white tiles, which were put up in the early 20th century and are one of the most famous photo walls in Porto. You have to stand across the street to take in the entire wall."
        },
        {
          "when": "Stop 4·Start of the river bank",
          "title": "São Bento Station",
          "text": "Entering the hall, the four walls are covered with tile paintings by Collazo, depicting the history and life of Portugal. This is a station in use, so keep an eye out for passengers and their bags when taking photos.",
          "photo": "sao-bento"
        }
      ]
    }
  ],
  "seville": [
    {
      "title": "Sevilla Flamenco · Evening Options",
      "lead": "If you still have the energy to choose another game on 9/21, it will not be scheduled as the cross-border arrival date on 9/20.",
      "parts": [
        {
          "when": "Get to know the show",
          "title": "Singing, Guitar and Dance",
          "text": "Flamenco is an important performance culture in Andalusia, and Seville has different forms such as theaters, tablaos and taverns. After comparing the performance length, seats, whether food and beverages are included and the cost, choose only one performance; if the original schedule for Plaza de España conflicts with the performance time, adjust the evening schedule instead of forcing it.",
          "map": "https://www.google.com/maps/search/?api=1&query=Flamenco%20Sevilla",
          "source": "https://visitasevilla.es/en/wp-content/uploads/sites/2/2024/04/Folleto-Flamenco-ENG.pdf"
        },
        {
          "when": "Candidate · Operation to be confirmed",
          "title": "La Carbonería Bistro",
          "text": "The reference you gave was La Carbonería, which was once famous for its relaxed bistro atmosphere. There is information about the suspension of operations, but the resumption has not yet been verified; first confirm with the store whether it will be open in 2027, and then ask about the venue, admission and consumption methods. The \"free, three games a day\" in the old article was not written as a confirmed arrangement, nor was a special trip made in advance.",
          "map": "https://www.google.com/maps/search/?api=1&query=La%20Carboneria%20Sevilla",
          "source": "https://lacarboneria.com"
        },
        {
          "when": "Select method",
          "title": "Bistro or ticketed show, choose one",
          "text": "If La Carbonería is not confirmed to be open, find other venues from Seville’s official flamenco guide, and then check the day’s programs and ticket prices for each venue. Dinner and rest will be reserved if there is no suitable time slot; the performance fee has not been added to the budget at the moment and will be updated after confirmation.",
          "map": "https://www.google.com/maps/search/?api=1&query=Flamenco%20Sevilla",
          "source": "https://visitasevilla.es/en/wp-content/uploads/sites/2/2024/04/Folleto-Flamenco-ENG.pdf"
        }
      ]
    },
    {
      "title": "Bullfighting in Seville · View venues and events separately",
      "lead": "The Real Maestranza bullring and museum are listed as candidates, but the actual event has not yet been confirmed.",
      "parts": [
        {
          "when": "Culture and Architecture",
          "title": "Real Maestranza bullring/museum",
          "text": "It is located in the El Arenal district on the west side of the old city, near the Guadalquivi River. You can learn about Seville's bullfighting culture through venues and museums. The exhibition contains historical images and related cultural relics; general admission tickets and bullfighting events are different types of tickets.",
          "map": "https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Toros%20de%20la%20Real%20Maestranza%20Sevilla",
          "source": "https://turismosevilla.org/es/que-ver-y-hacer/patrimonio/museos-y-otros-espacios-expositivos/plaza-de-toros-de-la-real-maestranza"
        },
        {
          "when": "Actual games · Not yet scheduled",
          "title": "Not every day there is a bullfight",
          "text": "It has not been confirmed that there will be an event on September 21, 2027. General venue tours will not be regarded as performances. If you want to watch the actual bullfight, first check the schedule, ticket types and seats from the official entrance of the venue, and then decide whether to adjust the evening of 9/21; do not use the pre-sale page of the sales agency website as a confirmation of the event.",
          "map": "https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Toros%20de%20la%20Real%20Maestranza%20Sevilla",
          "source": "https://www.realmaestranza.com/"
        },
        {
          "when": "9/21 How to choose?",
          "title": "Maintaining the Royal Palace, Cathedral and Plaza de España is a priority",
          "text": "Today is the only full day in Seville. If you really want to visit the bullring, you should change part of the afternoon or evening schedule, and do not include the bullring, bullfighting matches, and flamenco; 9/20 should only be reserved for transportation, dinner, and rest.",
          "map": "https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Toros%20de%20la%20Real%20Maestranza%20Sevilla",
          "source": "https://www.realmaestranza.com/"
        }
      ]
    }
  ],
  "madrid": [
    {
      "title": "Retiro note · optional on 24 September",
      "lead": "Only a short stroll after the Prado, if time and energy allow.",
      "day": 13,
      "parts": [
        {
          "when": "Retiro Park · Optional",
          "title": "Crystal Palace Palacio de Cristal",
          "text": "The Crystal Palace is a glass and iron building in Retiro Park. Check on 2026/12/15: There is still official information about renovation and closure. The project is expected to be carried out in 2027, and it has not been confirmed that it has reopened in September. The itinerary will first focus on walking in the park and the visible appearance; if it is confirmed to be open before departure, then visit according to the on-site rules. It is not preset that you can enter the lobby to take pictures.",
          "map": "https://www.google.com/maps/search/?api=1&query=Palacio+de+Cristal+Madrid",
          "source": "https://www.museoreinasofia.es/en/visit/retiro-park-galleries/"
        }
      ]
    },
    {
      "title": "Central Madrid · 25 September",
      "lead": "After the palace, leave the afternoon flexible for the historic centre.",
      "parts": [
        {
          "when": "Puerta del Sol · City Center Options",
          "title": "Kilometer zero sign and old postal building",
          "text": "The zero kilometer sign on the Puerta del Sol represents the starting point of Spain's radial highways, not the geographical center of Spain. The sign is on the sidewalk in front of the old postal building, Real Casa de Correos. You can take a short photo when passing by and pay attention to the crowds and belongings. The building is now the seat of the Madrid Autonomous Region Government. Every New Year's Eve, everyone eats twelve grapes to welcome the New Year. This activity does not happen every midnight.",
          "photo": "sol",
          "map": "https://www.google.com/maps/search/?api=1&query=Kilometro+Cero+Puerta+del+Sol+Madrid",
          "source": "https://www.comunidad.madrid/real-casa-correos"
        }
      ],
      "day": 14
    }
  ],
  "barcelona": {
    "title": "Gaudi's story",
    "lead": "Spend three minutes getting to know him before departure, and the curves you see on 9/28 and 9/29 will be more interesting.",
    "parts": [
      {
        "when": "1852–1878",
        "title": "Children who grow up watching nature",
        "text": "Anthony. Antoni Gaudí was born into a family of coppersmiths in southern Catalonia. As a child, he suffered from rheumatism and could not play with his friends often, so he spent a lot of time observing plants, animals and stones. These shapes later grew into his buildings. It is said that when he graduated from architecture school, the principal said: I don’t know whether this diploma is given to a genius or a madman."
      },
      {
        "when": "1900–1914",
        "title": "Park Guell: a neighborhood that doesn’t sell",
        "text": "Industrialist Quayle admired Gaudí and became his most important patron. The two originally wanted to build a garden residential complex on the hillside, planning about 60 plots of land, but in the end only two houses were built. The plan failed, but the colorful broken tile benches and forest-like stone pillars remained, and later became a public park for citizens.",
        "visit": "Went to see it in the morning on 9/28",
        "photo": "guell"
      },
      {
        "when": "1904–1912",
        "title": "Two houses, one avenue",
        "text": "Casa Batllo is an old house renovated, with a roof like a dragon's back and a balcony like a mask. The exterior wall of La Pedrera, a few hundred meters away, resembles waves. It was ridiculed by citizens as \"La Pedrera\" (La Pedrera), a nickname that is still used today.",
        "visit": "29 September: Casa Batlló interior, Casa Milà exterior; one interior only",
        "photo": "batllo"
      },
      {
        "when": "1883–1926",
        "title": "Sagrada Familia: an endless life",
        "text": "Gaudi took over the Sagrada Familia at the age of 31 and spent the last ten years of his life almost exclusively doing this. He knew he would never see it finished, but he still left the model behind for future generations to continue. Walking into the interior, the pillars branch upward like tree trunks, and the sunlight shines through the stained glass, making you feel like you are standing in a forest.",
        "visit": "9/28 Enter and listen to the tour guide in the afternoon",
        "photo": "sagrada"
      },
      {
        "when": "June 1926",
        "title": "the unrecognized master",
        "text": "Gaudi was hit by a tram on the road. Dressed simply and without papers, he was treated as a homeless man, delayed medical treatment, and died three days later at the age of 73. Many citizens took to the streets to bid farewell, and he was laid to rest in the crypt of the Sagrada Familia."
      }
    ]
  }
};
