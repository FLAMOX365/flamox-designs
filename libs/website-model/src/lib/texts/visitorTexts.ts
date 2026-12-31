// cspell:disable
type Translations = Readonly<Record<string, readonly [en: string, it: string, nl: string, uk: string]>>;

/**
 * The languages of the visitor texts in the order of the translations. German is the source and needs none.
 *
 * @public
 */
export const visitorTextLanguages = ['en', 'it', 'nl', 'uk'] as const;

const navigation = {
    'Anrufen: {0}': ['Call: {0}', 'Chiama: {0}', 'Bellen: {0}', 'Зателефонувати: {0}'],
    Datenschutz: ['Privacy', 'Privacy', 'Privacy', 'Захист даних'],
    Datenschutzeinstellungen: ['Privacy settings', 'Impostazioni sulla privacy', 'Privacy-instellingen', 'Налаштування приватності'],
    Entdecken: ['Discover', 'Scopri', 'Ontdekken', 'Огляд'],
    'Geöffnet in {0}': ['Open in {0}', 'Orari di {0}', 'Open in {0}', 'Години роботи: {0}'],
    Hauptmenü: ['Main menu', 'Menu principale', 'Hoofdmenu', 'Головне меню'],
    Impressum: ['Legal notice', 'Note legali', 'Colofon', 'Юридична інформація'],
    Mehr: ['More', 'Altro', 'Meer', 'Більше'],
    Menü: ['Menu', 'Menu', 'Menu', 'Меню'],
    'Ofen oder Marke suchen': ['Search stove or brand', 'Cerca stufa o marca', 'Zoek kachel of merk', 'Шукай піч або марку'],
    'Weg zur Seite': ['Path to this page', 'Percorso della pagina', 'Pad naar de pagina', 'Шлях до сторінки'],
    '{0}, Startseite': ['{0}, home page', '{0}, pagina iniziale', '{0}, startpagina', '{0}, головна сторінка'],
    'Öfen in deiner Nähe': ['Stoves near you', 'Stufe vicino a te', 'Kachels bij jou in de buurt', 'Печі поруч із тобою'],
    'Öfen suchen': ['Search stoves', 'Cerca stufe', 'Kachels zoeken', 'Шукати печі'],
} as const satisfies Translations;

const products = {
    '1 Artikel': ['1 item', '1 articolo', '1 artikel', '1 товар'],
    'Alle {0} Öfen in der Ausstellung': [
        'All {0} stoves on display',
        'Tutte le {0} stufe esposte',
        'Alle {0} kachels in de showroom',
        'Усі печі на виставці: {0}',
    ],
    Alle: ['All', 'Tutti', 'Alle', 'Усі'],
    'Ausgestellt in': ['On display in', 'Esposto a', 'Te zien in', 'Виставлено в'],
    'Ausgestellt: {0}': ['On display: {0}', 'Esposto: {0}', 'Te zien: {0}', 'Виставлено: {0}'],
    Ausstattung: ['Features', 'Dotazione', 'Uitrusting', 'Оснащення'],
    Bauart: ['Type', 'Tipo', 'Type', 'Тип'],
    Baureihe: ['Series', 'Serie', 'Serie', 'Серія'],
    Breite: ['Width', 'Larghezza', 'Breedte', 'Ширина'],
    Beschreibung: ['Description', 'Descrizione', 'Beschrijving', 'Опис'],
    'Ganze Beschreibung': ['Full description', 'Descrizione completa', 'Volledige beschrijving', 'Повний опис'],
    'Mehr anzeigen': ['Show more', 'Mostra altro', 'Meer tonen', 'Показати більше'],
    'Weniger anzeigen': ['Show less', 'Mostra meno', 'Minder tonen', 'Показати менше'],
    'Breite, Höhe, Tiefe': ['Width, height, depth', 'Larghezza, altezza, profondità', 'Breedte, hoogte, diepte', 'Ширина, висота, глибина'],
    'Dazu haben wir nichts gefunden': ['We found nothing for this', 'Non abbiamo trovato nulla', 'We hebben hier niets voor gevonden', 'Ми нічого не знайшли'],
    'Diese Kombination gibt es nicht. Wir haben für dich angepasst: {0}.': [
        'This combination does not exist. We changed for you: {0}.',
        'Questa combinazione non esiste. Abbiamo adattato per te: {0}.',
        'Deze combinatie bestaat niet. We hebben voor je aangepast: {0}.',
        'Такої комбінації немає. Ми змінили для тебе: {0}.',
    ],
    'Drucken oder als PDF sichern': ['Print or save as PDF', 'Stampa o salva come PDF', 'Afdrukken of als pdf opslaan', 'Надрукувати або зберегти як PDF'],
    'Energieeffizienzklasse {0}': [
        'Energy efficiency class {0}',
        'Classe di efficienza energetica {0}',
        'Energie-efficiëntieklasse {0}',
        'Клас енергоефективності {0}',
    ],
    Energieklasse: ['Energy class', 'Classe energetica', 'Energieklasse', 'Енергоклас'],
    Energielabel: ['Energy label', 'Etichetta energetica', 'Energielabel', 'Енергетична етикетка'],
    Feuerraum: ['Firebox', 'Camera di combustione', 'Vuurhaard', 'Топка'],
    'Filter zurücksetzen': ['Reset filters', 'Azzera i filtri', 'Filters wissen', 'Скинути фільтри'],
    Filter: ['Filters', 'Filtri', 'Filters', 'Фільтри'],
    Gewicht: ['Weight', 'Peso', 'Gewicht', 'Вага'],
    Höhe: ['Height', 'Altezza', 'Hoogte', 'Висота'],
    Leistung: ['Heat output', 'Potenza', 'Vermogen', 'Потужність'],
    Marke: ['Brand', 'Marca', 'Merk', 'Марка'],
    Maße: ['Dimensions', 'Dimensioni', 'Afmetingen', 'Розміри'],
    'Modelle entdecken': ['Discover models', 'Scopri i modelli', 'Modellen ontdekken', 'Переглянути моделі'],
    'Nach Leistung': ['By heat output', 'Per potenza', 'Op vermogen', 'За потужністю'],
    'Nach Name': ['By name', 'Per nome', 'Op naam', 'За назвою'],
    'Nach Preis': ['By price', 'Per prezzo', 'Op prijs', 'За ціною'],
    Neu: ['New', 'Novità', 'Nieuw', 'Новинка'],
    'Neueste zuerst': ['Newest first', 'Prima le novità', 'Nieuwste eerst', 'Спочатку новинки'],
    'Nimm einen Filter heraus oder frag uns direkt.': [
        'Remove a filter or simply ask us.',
        'Togli un filtro o chiedi direttamente a noi.',
        'Haal een filter weg of vraag het ons.',
        'Прибери один із фільтрів або запитай нас.',
    ],
    'Preis auf Anfrage': ['Price on request', 'Prezzo su richiesta', 'Prijs op aanvraag', 'Ціна за запитом'],
    Preis: ['Price', 'Prezzo', 'Prijs', 'Ціна'],
    'Produktdatenblatt laden': ['Download the data sheet', 'Scarica la scheda del prodotto', 'Productblad downloaden', 'Завантажити паспорт виробу'],
    Rauchrohr: ['Flue pipe', 'Canna fumaria', 'Rookkanaal', 'Димова труба'],
    'Seite {0} von {1}': ['Page {0} of {1}', 'Pagina {0} di {1}', 'Pagina {0} van {1}', 'Сторінка {0} з {1}'],
    Seiten: ['Pages', 'Pagine', 'Pagina’s', 'Сторінки'],
    Sichtscheibe: ['Glass', 'Vetro', 'Ruit', 'Скло'],
    Sortieren: ['Sort', 'Ordina', 'Sorteren', 'Сортувати'],
    Tiefe: ['Depth', 'Profondità', 'Diepte', 'Глибина'],
    Vergleichen: ['Compare', 'Confronta', 'Vergelijken', 'Порівняти'],
    'Vergleich ansehen ({0})': ['View comparison ({0})', 'Vedi il confronto ({0})', 'Vergelijking bekijken ({0})', 'Переглянути порівняння ({0})'],
    Wirkungsgrad: ['Efficiency', 'Rendimento', 'Rendement', 'ККД'],
    'Zuletzt geprüft am {0}': ['Last checked on {0}', 'Ultimo controllo: {0}', 'Laatst gecontroleerd op {0}', 'Останню перевірку зроблено: {0}'],
    'ab {0}': ['from {0}', 'da {0}', 'vanaf {0}', 'від {0}'],
    'bis {0}': ['up to {0}', 'fino a {0}', 'tot {0}', 'до {0}'],
    'gehört zu {0}': ['part of {0}', 'fa parte di {0}', 'hoort bij {0}', 'належить до {0}'],
    'über {0}': ['over {0}', 'oltre {0}', 'meer dan {0}', 'понад {0}'],
    'über {0} bis {1}': ['over {0} to {1}', 'oltre {0} fino a {1}', 'meer dan {0} tot {1}', 'понад {0} до {1}'],
    '{0} bis {1}': ['{0} to {1}', 'da {0} a {1}', '{0} tot {1}', 'від {0} до {1}'],
    '{0} hat die Klasse {1}. Die Skala reicht von A++ bis G.': [
        '{0} is in class {1}. The scale runs from A++ to G.',
        '{0} è in classe {1}. La scala va da A++ a G.',
        '{0} heeft klasse {1}. De schaal loopt van A++ tot G.',
        '{0} має клас {1}. Шкала від A++ до G.',
    ],
    '{0} Artikel': ['{0} items', '{0} articoli', '{0} artikelen', 'Товарів: {0}'],
    'Öfen weiter': ['Next stoves', 'Stufe successive', 'Volgende kachels', 'Наступні печі'],
    'Öfen zurück': ['Previous stoves', 'Stufe precedenti', 'Vorige kachels', 'Попередні печі'],
    Öfen: ['Stoves', 'Stufe', 'Kachels', 'Печі'],
} as const satisfies Translations;

const finder = {
    'Deine Merkliste ist leer': ['Your wish list is empty', 'La tua lista dei preferiti è vuota', 'Je verlanglijst is leeg', 'Твій список бажань порожній'],
    'Diese Öfen passen gut': ['These stoves are a good match', 'Queste stufe fanno per te', 'Deze kachels passen goed', 'Ці печі тобі підійдуть'],
    Entfernen: ['Remove', 'Rimuovi', 'Verwijderen', 'Прибрати'],
    'Frage {0} von {1}': ['Question {0} of {1}', 'Domanda {0} di {1}', 'Vraag {0} van {1}', 'Питання {0} з {1}'],
    Gemerkt: ['Saved', 'Salvato', 'Bewaard', 'Збережено'],
    'Keine Angabe': ['Not specified', 'Non indicato', 'Niet opgegeven', 'Не вказано'],
    Merken: ['Save', 'Salva', 'Bewaren', 'Зберегти'],
    Merkliste: ['Wish list', 'Preferiti', 'Verlanglijst', 'Список бажань'],
    'Merkliste, Einträge: {0}': ['Wish list, entries: {0}', 'Preferiti, voci: {0}', 'Verlanglijst, items: {0}', 'Список бажань, записів: {0}'],
    'Noch einmal von vorn': ['Start again', 'Ricomincia', 'Opnieuw beginnen', 'Почати спочатку'],
    'Noch nichts zum Vergleichen': ['Nothing to compare yet', 'Ancora niente da confrontare', 'Nog niets om te vergelijken', 'Поки що немає що порівнювати'],
    'Setz bei bis zu drei Öfen einen Haken bei „Vergleichen“.': [
        'Tick “Compare” on up to three stoves.',
        'Spunta «Confronta» su un massimo di tre stufe.',
        'Vink bij maximaal drie kachels ‘Vergelijken’ aan.',
        'Познач «Порівняти» щонайбільше для трьох печей.',
    ],
    'Tippe bei einem Ofen auf das Herz, dann findest du ihn hier wieder.': [
        'Tap the heart on a stove and you will find it here.',
        'Tocca il cuore su una stufa e la ritroverai qui.',
        'Tik bij een kachel op het hartje, dan vind je hem hier terug.',
        'Натисни на сердечко біля печі, і вона з’явиться тут.',
    ],
    'Tippe bei einem Ofen auf das Lesezeichen, dann findest du ihn hier wieder.': [
        'Tap the bookmark on a stove and you will find it here.',
        'Tocca il segnalibro su una stufa e la ritroverai qui.',
        'Tik bij een kachel op de bladwijzer, dan vind je hem hier terug.',
        'Натисни на закладку біля печі, і вона з’явиться тут.',
    ],
    '{0} aus dem Vergleich entfernen': [
        'Remove {0} from the comparison',
        'Togli {0} dal confronto',
        '{0} uit de vergelijking halen',
        'Прибрати {0} з порівняння',
    ],
    '{0} merken': ['Save {0}', 'Salva {0}', '{0} bewaren', 'Зберегти {0}'],
    '{0} nicht mehr merken': ['Stop saving {0}', 'Non salvare più {0}', '{0} niet meer bewaren', 'Більше не зберігати {0}'],
    'Öfen ansehen': ['View stoves', 'Guarda le stufe', 'Kachels bekijken', 'Переглянути печі'],
    'Wie groß ist der Raum?': ['How big is the room?', 'Quanto è grande la stanza?', 'Hoe groot is de ruimte?', 'Яка площа кімнати?'],
    'Bis 40 m²': ['Up to 40 m²', 'Fino a 40 m²', 'Tot 40 m²', 'До 40 м²'],
    '40 bis 80 m²': ['40 to 80 m²', 'Da 40 a 80 m²', '40 tot 80 m²', 'Від 40 до 80 м²'],
    'Über 80 m²': ['Over 80 m²', 'Oltre 80 m²', 'Meer dan 80 m²', 'Понад 80 м²'],
    'Womit möchtest du heizen?': ['What would you like to heat with?', 'Con cosa vuoi scaldare?', 'Waarmee wil je stoken?', 'Чим хочеш опалювати?'],
    Holz: ['Wood', 'Legna', 'Hout', 'Дрова'],
    Pellets: ['Pellets', 'Pellet', 'Pellets', 'Пелети'],
    'Weiß ich noch nicht': ['I do not know yet', 'Non lo so ancora', 'Weet ik nog niet', 'Ще не знаю'],
    'Was ist dir am wichtigsten?': ['What matters most to you?', 'Cosa conta di più per te?', 'Wat vind je het belangrijkst?', 'Що для тебе найважливіше?'],
    'Großes Feuer': ['A big fire', 'Un grande fuoco', 'Een groot vuur', 'Великий вогонь'],
    'Lange Wärme': ['Long-lasting warmth', 'Calore a lungo', 'Lange warmte', 'Тривале тепло'],
    'Wenig Platz': ['Little space', 'Poco spazio', 'Weinig ruimte', 'Мало місця'],
    'Wo steht der Ofen?': ['Where will the stove stand?', 'Dove andrà la stufa?', 'Waar komt de kachel?', 'Де стоятиме піч?'],
    Neubau: ['New building', 'Casa nuova', 'Nieuwbouw', 'Новобудова'],
    Altbau: ['Older building', 'Casa vecchia', 'Oudbouw', 'Старий будинок'],
} as const satisfies Translations;

const sites = {
    'Alles zeigen': ['Show everything', 'Mostra tutto', 'Alles tonen', 'Показати все'],
    'Am nächsten liegt': ['Closest to you', 'Il più vicino è', 'Het dichtst bij is', 'Найближче до тебе'],
    'Berät dich hier': ['Advises you here', 'Qui ti consiglia', 'Adviseert je hier', 'Консультує тебе тут'],
    'Dann haben wir geschlossen': ['We are closed on these days', 'In questi giorni siamo chiusi', 'Dan zijn we gesloten', 'У ці дні ми зачинені'],
    'Eingabe löschen': ['Clear input', 'Cancella il testo', 'Invoer wissen', 'Очистити поле'],
    'Meinen Standort verwenden': ['Use my location', 'Usa la mia posizione', 'Mijn locatie gebruiken', 'Використати моє місцеположення'],
    'Wir suchen deinen Standort …': [
        'Finding your location …',
        'Stiamo cercando la tua posizione …',
        'We zoeken je locatie …',
        'Шукаємо твоє місцеположення …',
    ],
    'Deine Postleitzahl ist eingetragen': ['Your postcode is filled in', 'Il tuo CAP è inserito', 'Je postcode is ingevuld', 'Твій поштовий індекс вказано'],
    'Dein Standort ist gerade nicht verfügbar. Tipp deine Postleitzahl einfach ein.': [
        'Your location is not available right now. Just type your postcode in.',
        'La tua posizione non è disponibile al momento. Scrivi il tuo CAP.',
        'Je locatie is nu niet beschikbaar. Typ je postcode gewoon in.',
        'Твоє місцеположення зараз недоступне. Просто введи свій поштовий індекс.',
    ],
    'Das hat zu lange gedauert. Versuch es noch einmal oder tipp deine Postleitzahl ein.': [
        'That took too long. Try again or type your postcode in.',
        'Ci è voluto troppo tempo. Riprova o scrivi il tuo CAP.',
        'Dat duurde te lang. Probeer het nog eens of typ je postcode in.',
        'Це тривало надто довго. Спробуй ще раз або введи свій поштовий індекс.',
    ],
    'Zu deinem Standort kennen wir keine Postleitzahl. Tipp sie einfach ein.': [
        'We know no postcode for your location. Just type it in.',
        'Non conosciamo il CAP della tua posizione. Scrivilo tu.',
        'We kennen geen postcode voor je locatie. Typ hem gewoon in.',
        'Ми не знаємо поштового індексу твого місцеположення. Просто введи його.',
    ],
    'Deine Postleitzahl': ['Your postcode', 'Il tuo CAP', 'Je postcode', 'Твій поштовий індекс'],
    'Die Karte lädt': ['The map is loading', 'La mappa si sta caricando', 'De kaart wordt geladen', 'Карта завантажується'],
    'Die Karte lässt sich gerade nicht laden.': [
        'The map cannot be loaded right now.',
        'Al momento la mappa non si carica.',
        'De kaart kan nu niet worden geladen.',
        'Зараз карту не вдається завантажити.',
    ],
    Geschlossen: ['Closed', 'Chiuso', 'Gesloten', 'Зачинено'],
    'Gib deine Postleitzahl vollständig ein.': [
        'Enter your full postcode.',
        'Inserisci il tuo CAP completo.',
        'Vul je volledige postcode in.',
        'Введи свій поштовий індекс повністю.',
    ],
    'Luftlinie etwa {0} km': ['About {0} km as the crow flies', 'Circa {0} km in linea d’aria', 'Ongeveer {0} km hemelsbreed', 'Приблизно {0} км по прямій'],
    'Postleitzahlen von {0}': ['Postcodes by {0}', 'CAP di {0}', 'Postcodes van {0}', 'Поштові індекси: {0}'],
    'Hier erscheint gleich dein nächstes Studio.': [
        'Your closest studio will appear here.',
        'Qui apparirà lo studio più vicino a te.',
        'Hier verschijnt zo de studio bij jou in de buurt.',
        'Тут з’явиться найближчий до тебе салон.',
    ],
    'Karte mit Standorten': ['Map with locations', 'Mappa delle sedi', 'Kaart met locaties', 'Карта салонів'],
    'Karte mit {0}': ['Map with {0}', 'Mappa di {0}', 'Kaart met {0}', 'Карта: {0}'],
    Karte: ['Map', 'Mappa', 'Kaart', 'Карта'],
    'Keine Standorte': ['No locations', 'Nessuna sede', 'Geen locaties', 'Немає салонів'],
    'Noch einmal versuchen': ['Try again', 'Riprova', 'Opnieuw proberen', 'Спробувати ще раз'],
    'Näher heran': ['Zoom in', 'Ingrandisci', 'Inzoomen', 'Наблизити'],
    'Online vereinbaren': ['Book online', 'Prenota online', 'Online afspreken', 'Записатися онлайн'],
    'Quelle der Karte': ['Source of the map', 'Fonte della mappa', 'Bron van de kaart', 'Джерело карти'],
    Standort: ['Location', 'Sede', 'Locatie', 'Салон'],
    Standorte: ['Locations', 'Sedi', 'Locaties', 'Салони'],
    'Studio finden': ['Find a studio', 'Trova uno studio', 'Studio zoeken', 'Знайти салон'],
    Telefon: ['Phone', 'Telefono', 'Telefoon', 'Телефон'],
    'Termin buchen': ['Book an appointment', 'Prenota un appuntamento', 'Afspraak boeken', 'Записатися на зустріч'],
    'Termin vereinbaren': ['Make an appointment', 'Fissa un appuntamento', 'Afspraak maken', 'Домовитися про зустріч'],
    Termin: ['Appointment', 'Appuntamento', 'Afspraak', 'Зустріч'],
    'Weiter weg': ['Zoom out', 'Riduci', 'Uitzoomen', 'Віддалити'],
    'Zu dieser Postleitzahl haben wir nichts gefunden. Prüf sie bitte noch einmal.': [
        'We found nothing for this postcode. Please check it again.',
        'Non abbiamo trovato nulla per questo CAP. Controllalo di nuovo.',
        'We hebben niets gevonden bij deze postcode. Controleer hem nog eens.',
        'За цим індексом нічого не знайдено. Перевір його ще раз.',
    ],
    'Zum Standort': ['To the location', 'Vai alla sede', 'Naar de locatie', 'До салону'],
} as const satisfies Translations;

const enquiry = {
    'Allgemeine Frage': ['General question', 'Domanda generale', 'Algemene vraag', 'Загальне питання'],
    'An welchem Standort?': ['At which location?', 'In quale sede?', 'Op welke locatie?', 'У якому салоні?'],
    'Anfrage senden': ['Send enquiry', 'Invia richiesta', 'Aanvraag versturen', 'Надіслати запит'],
    Angebot: ['Quote', 'Preventivo', 'Offerte', 'Пропозиція'],
    'Art der Anfrage': ['Kind of enquiry', 'Tipo di richiesta', 'Soort aanvraag', 'Вид запиту'],
    'Bitte stimme zu, damit wir dir antworten dürfen.': [
        'Please agree so we may answer you.',
        'Dai il tuo consenso, così possiamo risponderti.',
        'Geef toestemming, dan mogen we je antwoorden.',
        'Дай згоду, щоб ми могли тобі відповісти.',
    ],
    'Danke, deine Anfrage ist da': [
        'Thanks, we got your enquiry',
        'Grazie, abbiamo ricevuto la tua richiesta',
        'Bedankt, je aanvraag is binnen',
        'Дякуємо, твій запит надійшов',
    ],
    'Dein Name': ['Your name', 'Il tuo nome', 'Je naam', 'Твоє ім’я'],
    'Deine Auswahl für {0}: {1}': ['Your selection for {0}: {1}', 'La tua selezione per {0}: {1}', 'Je keuze voor {0}: {1}', 'Твій вибір для {0}: {1}'],
    'Deine Nachricht': ['Your message', 'Il tuo messaggio', 'Je bericht', 'Твоє повідомлення'],
    'E-Mail': ['Email', 'E-mail', 'E-mail', 'Ел. пошта'],
    Ersatzteil: ['Spare part', 'Ricambio', 'Onderdeel', 'Запчастина'],
    'Fülle dieses Feld bitte aus.': ['Please fill in this field.', 'Compila questo campo.', 'Vul dit veld in.', 'Заповни це поле.'],
    'Gib eine gültige E-Mail-Adresse ein.': [
        'Enter a valid email address.',
        'Inserisci un indirizzo e-mail valido.',
        'Vul een geldig e-mailadres in.',
        'Введи правильну адресу ел. пошти.',
    ],
    'Ihr dürft meine Angaben nutzen, um mir zu antworten.': [
        'You may use my details to answer me.',
        'Potete usare i miei dati per rispondermi.',
        'Jullie mogen mijn gegevens gebruiken om mij te antwoorden.',
        'Можете використати мої дані, щоб відповісти мені.',
    ],
    'Mehr dazu im': ['Read more under', 'Maggiori informazioni:', 'Meer hierover:', 'Докладніше:'],
    'Modell deines Ofens': ['Model of your stove', 'Modello della tua stufa', 'Model van je kachel', 'Модель твоєї печі'],
    'Noch eine Anfrage schreiben': ['Write another enquiry', 'Scrivi un’altra richiesta', 'Nog een aanvraag schrijven', 'Написати ще один запит'],
    'Noch offen': ['Not sure yet', 'Non so ancora', 'Weet ik nog niet', 'Ще не знаю'],
    Postleitzahl: ['Postcode', 'CAP', 'Postcode', 'Поштовий індекс'],
    'Prüfe deine Eingabe.': ['Check what you entered.', 'Controlla i dati inseriti.', 'Controleer wat je hebt ingevuld.', 'Перевір введені дані.'],
    'Schritt 1 von 3: Dein Ofen': ['Step 1 of 3: Your stove', 'Passo 1 di 3: la tua stufa', 'Stap 1 van 3: je kachel', 'Крок 1 з 3: твоя піч'],
    'Schritt 2 von 3: Dein Anliegen': ['Step 2 of 3: What you need', 'Passo 2 di 3: la tua richiesta', 'Stap 2 van 3: je vraag', 'Крок 2 з 3: твоє питання'],
    'Schritt 3 von 3: So erreichen wir dich': [
        'Step 3 of 3: How we reach you',
        'Passo 3 di 3: come contattarti',
        'Stap 3 van 3: zo bereiken we je',
        'Крок 3 з 3: як з тобою зв’язатися',
    ],
    Service: ['Service', 'Assistenza', 'Service', 'Сервіс'],
    Störung: ['Fault', 'Guasto', 'Storing', 'Несправність'],
    Verfügbarkeit: ['Availability', 'Disponibilità', 'Beschikbaarheid', 'Наявність'],
    Wartung: ['Maintenance', 'Manutenzione', 'Onderhoud', 'Обслуговування'],
    'Was ist passiert?': ['What happened?', 'Cosa è successo?', 'Wat is er gebeurd?', 'Що сталося?'],
    Weiter: ['Next', 'Avanti', 'Verder', 'Далі'],
    'Welcher Ofen?': ['Which stove?', 'Quale stufa?', 'Welke kachel?', 'Яка піч?'],
    'Wir melden uns so schnell wie möglich.': [
        'We will get back to you as soon as we can.',
        'Ti rispondiamo il prima possibile.',
        'We laten zo snel mogelijk van ons horen.',
        'Ми відповімо якнайшвидше.',
    ],
    'Worum geht es?': ['What is it about?', 'Di cosa si tratta?', 'Waar gaat het om?', 'Про що йдеться?'],
    Zurück: ['Back', 'Indietro', 'Terug', 'Назад'],
    'Zusammen etwa': ['About in total', 'In totale circa', 'Samen ongeveer', 'Разом приблизно'],
} as const satisfies Translations;

const consent = {
    'Alle ablehnen': ['Decline all', 'Rifiuta tutto', 'Alles weigeren', 'Відхилити все'],
    'Alle akzeptieren': ['Accept all', 'Accetta tutto', 'Alles accepteren', 'Прийняти все'],
    'Auswahl speichern': ['Save selection', 'Salva la selezione', 'Keuze opslaan', 'Зберегти вибір'],
    Auswahl: ['Selection', 'Selezione', 'Keuze', 'Вибір'],
    'Besuche zählen': ['Count visits', 'Conta le visite', 'Bezoeken tellen', 'Рахувати відвідування'],
    Einwilligung: ['Consent', 'Consenso', 'Toestemming', 'Згода'],
    'Einzeln auswählen': ['Choose individually', 'Scegli singolarmente', 'Afzonderlijk kiezen', 'Вибрати окремо'],
    'Erst dann werden Daten an {0} übertragen.': [
        'Only then is data sent to {0}.',
        'Solo allora i dati vengono inviati a {0}.',
        'Pas dan worden gegevens naar {0} gestuurd.',
        'Лише тоді дані передаються до {0}.',
    ],
    'Ja, gern': ['Yes, sure', 'Sì, volentieri', 'Ja, graag', 'Так, охоче'],
    'Nein, danke': ['No, thanks', 'No, grazie', 'Nee, bedankt', 'Ні, дякую'],
    'Video laden': ['Load video', 'Carica il video', 'Video laden', 'Завантажити відео'],
    Video: ['Video', 'Video', 'Video', 'Відео'],
    'Werbung messen': ['Measure advertising', 'Misura la pubblicità', 'Reclame meten', 'Вимірювати рекламу'],
} as const satisfies Translations;

const content = {
    'Eingebaut wurde': ['What we installed', 'Cosa abbiamo installato', 'Geplaatst werd', 'Що ми встановили'],
    Ja: ['Yes', 'Sì', 'Ja', 'Так'],
    Leistungen: ['Services', 'Servizi', 'Diensten', 'Послуги'],
    Nein: ['No', 'No', 'Nee', 'Ні'],
    'Projekte weiter': ['Next projects', 'Progetti successivi', 'Volgende projecten', 'Наступні проєкти'],
    'Projekte zurück': ['Previous projects', 'Progetti precedenti', 'Vorige projecten', 'Попередні проєкти'],
    Projekte: ['Projects', 'Progetti', 'Projecten', 'Проєкти'],
    'Stimme von {0}': ['Review by {0}', 'Recensione di {0}', 'Beoordeling van {0}', 'Відгук: {0}'],
    'Stimmen weiter': ['Next reviews', 'Recensioni successive', 'Volgende beoordelingen', 'Наступні відгуки'],
    'Stimmen zurück': ['Previous reviews', 'Recensioni precedenti', 'Vorige beoordelingen', 'Попередні відгуки'],
    Stimmen: ['Reviews', 'Recensioni', 'Beoordelingen', 'Відгуки'],
    'Weitere Beiträge': ['More articles', 'Altri articoli', 'Meer artikelen', 'Інші статті'],
    'aus einer Bewertung': ['from one review', 'da una recensione', 'uit één beoordeling', 'з одного відгуку'],
    'aus {0} Bewertungen': ['from {0} reviews', 'da {0} recensioni', 'uit {0} beoordelingen', 'відгуків: {0}'],
    '{0} von 5 Sternen': ['{0} out of 5 stars', '{0} stelle su 5', '{0} van 5 sterren', '{0} з 5 зірок'],
    '{0}, 1 Minute Lesezeit': ['{0}, 1 minute to read', '{0}, 1 minuto di lettura', '{0}, 1 minuut leestijd', '{0}, хвилин читання: 1'],
    '{0}, {1} Minuten Lesezeit': ['{0}, {1} minutes to read', '{0}, {1} minuti di lettura', '{0}, {1} minuten leestijd', '{0}, хвилин читання: {1}'],
} as const satisfies Translations;

const messages = {
    'Zur Startseite': ['To the home page', 'Alla pagina iniziale', 'Naar de startpagina', 'На головну'],
    Anrufen: ['Call', 'Chiama', 'Bellen', 'Зателефонувати'],
    'E-Mail schreiben': ['Write an email', 'Scrivi un’e-mail', 'E-mail schrijven', 'Написати листа'],
    'Diese Seite gibt es nicht': ['This page does not exist', 'Questa pagina non esiste', 'Deze pagina bestaat niet', 'Такої сторінки немає'],
    'Vielleicht ist sie umgezogen. Über die Startseite findest du alles, was wir dir zeigen.': [
        'Maybe it has moved. The home page leads you to everything we have to show.',
        'Forse è stata spostata. Dalla pagina iniziale trovi tutto quello che ti mostriamo.',
        'Misschien is ze verhuisd. Via de startpagina vind je alles wat we je laten zien.',
        'Можливо, її перенесли. На головній сторінці ти знайдеш усе, що ми показуємо.',
    ],
    'Da fehlt noch etwas': ['Something is missing', 'Manca ancora qualcosa', 'Er ontbreekt nog iets', 'Чогось ще бракує'],
    'Geh bitte einen Schritt zurück und füll Name, E-Mail und Nachricht aus. Deine Angaben sind noch da.': [
        'Please go back and fill in name, email and message. What you wrote is still there.',
        'Torna indietro e compila nome, e-mail e messaggio. I tuoi dati ci sono ancora.',
        'Ga een stap terug en vul je naam, e-mail en bericht in. Je gegevens staan er nog.',
        'Повернися на крок назад і заповни ім’я, ел. пошту та повідомлення. Твої дані збереглися.',
    ],
    'Das waren viele Anfragen auf einmal': [
        'Those were many enquiries at once',
        'Sono arrivate molte richieste insieme',
        'Dat waren veel aanvragen tegelijk',
        'Забагато запитів одночасно',
    ],
    'Versuch es bitte später noch einmal oder ruf uns einfach an.': [
        'Please try again later or simply call us.',
        'Riprova più tardi o chiamaci semplicemente.',
        'Probeer het later nog eens of bel ons gewoon.',
        'Спробуй пізніше або просто зателефонуй нам.',
    ],
    'Deine Anfrage ist leider nicht angekommen': [
        'Sorry, your enquiry did not reach us',
        'Purtroppo la tua richiesta non è arrivata',
        'Je aanvraag is helaas niet aangekomen',
        'На жаль, твій запит не надійшов',
    ],
    'Geh einen Schritt zurück und versuch es gleich noch einmal, oder melde dich direkt bei uns.': [
        'Go back and try again in a moment, or get in touch with us directly.',
        'Torna indietro e riprova tra poco, oppure contattaci direttamente.',
        'Ga een stap terug en probeer het zo nog eens, of neem direct contact met ons op.',
        'Повернися на крок назад і спробуй ще раз або звернися до нас напряму.',
    ],
} as const satisfies Translations;

/** Said only to the person who designs the website. */
const designer = {
    'Dieser Abschnitt ist leer und erscheint nicht auf der Webseite.': [
        'This section is empty and does not appear on the website.',
        'Questa sezione è vuota e non appare sul sito.',
        'Dit onderdeel is leeg en verschijnt niet op de website.',
        'Цей розділ порожній і не з’являється на сайті.',
    ],
} as const satisfies Translations;

/**
 * Everything the website itself says to visitors, with its translations. The German text is the key, so a block stays readable.
 *
 * @remarks `IWebsite.texts` replaces single ones by own words. Rename a key only when the old wording should no longer apply.
 *
 * @public
 */
export const visitorTexts = { ...navigation, ...products, ...finder, ...sites, ...enquiry, ...consent, ...content, ...messages, ...designer } as const;

/**
 * A text of the website, written in German.
 *
 * @public
 */
export type VisitorText = keyof typeof visitorTexts;

/**
 * Visitor texts that appear in the same area of the website.
 *
 * @public
 */
export interface IVisitorTextGroup {
    readonly id: string;
    readonly name: string;
    readonly texts: readonly VisitorText[];
}

/**
 * All texts that an organization can replace by own words.
 *
 * @public
 */
export const visitorTextGroups: readonly IVisitorTextGroup[] = [
    { id: 'navigation', name: 'Menü und Fußbereich', texts: Object.keys(navigation) as VisitorText[] },
    { id: 'products', name: 'Öfen', texts: Object.keys(products) as VisitorText[] },
    { id: 'finder', name: 'Finden, Vergleichen und Merken', texts: Object.keys(finder) as VisitorText[] },
    { id: 'sites', name: 'Standorte und Termine', texts: Object.keys(sites) as VisitorText[] },
    { id: 'enquiry', name: 'Anfragen', texts: Object.keys(enquiry) as VisitorText[] },
    { id: 'consent', name: 'Einwilligung und Videos', texts: Object.keys(consent) as VisitorText[] },
    { id: 'content', name: 'Projekte, Ratgeber und Stimmen', texts: Object.keys(content) as VisitorText[] },
    { id: 'messages', name: 'Hinweise bei Fehlern', texts: Object.keys(messages) as VisitorText[] },
];

/**
 * Finds the wording of a text.
 *
 * @param text - The text to find.
 * @param language - The language of the website. An unknown one becomes German.
 * @param own - The words the organization chose instead.
 * @returns The text with its placeholders such as `{0}`.
 *
 * @public
 */
export function visitorText(text: VisitorText, language: string, own?: Readonly<Partial<Record<string, string>>>): string {
    const chosen = own?.[text]?.trim();
    if (chosen) return chosen;
    const position = visitorTextLanguages.findIndex((translated) => translated === language);
    return position < 0 ? text : (visitorTexts[text][position] ?? text);
}
