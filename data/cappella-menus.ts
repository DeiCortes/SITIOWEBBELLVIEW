import type { Localized } from "@/lib/i18n";

/**
 * La Cappella's full menus, transcribed from the official PDFs in /public/menus (Wix site, December 2026).
 * Prices in MXN. When a PDF changes, update it here too (or the page will show the old dish/price).
 *
 * Dish names stay in Italian (as printed); descriptions are localized.
 * The "special" menu is the New Year's Eve 2026 gala: replace it when the season changes.
 */
export type MenuKey = "dinner" | "wine" | "cocktails" | "desserts" | "special";

export type Dish = { name: string; description?: Localized; price?: string };
export type MenuSection = { title: Localized; note?: Localized; items: Dish[] };
export type FullMenu = { intro?: Localized; sections: MenuSection[]; footnote?: Localized };

const d = (name: string, en: string, es: string, price?: string): Dish => ({ name, description: { en, es }, price });
/** Wine: name · grape/style · region (country codes are language-neutral). */
const w = (name: string, detail: string, price: string): Dish => ({ name, description: { en: detail, es: detail }, price });
const s = (en: string, es: string, items: Dish[], note?: Localized): MenuSection => ({ title: { en, es }, items, note });

export const menuOrder: MenuKey[] = ["dinner", "wine", "cocktails", "desserts", "special"];

export const cappellaMenus: Record<MenuKey, FullMenu> = {
  dinner: {
    intro: {
      en: "Italian and international cuisine by Chef Erick Oliva: antipasti, salads, handmade pastas and the chef's specialities from land and sea.",
      es: "Cocina italiana e internacional del Chef Erick Oliva: antipasti, ensaladas, pastas artesanales y las especialidades del chef de tierra y mar.",
    },
    sections: [
      s("Antipasti", "Antipasti", [
        d("Fra Diavolo Cozze", "Mussels with garlic and white wine over a sun-dried tomato sauce with a touch of chili.", "Mejillones con ajo y vino blanco sobre salsa de tomate deshidratado y un toque de chile.", "415"),
        d("Carpaccio di Manzo", "Marinated beef fillet, capers and olive oil, with arugula salad and Grana Padano foam.", "Filete de res marinado, alcaparras y aceite de oliva, con ensalada de arúgula y espuma de parmesano.", "415"),
        d("Gamberetto Fritto", "Shrimp in panko and black sesame with sweet-and-sour hibiscus sauce and peanut cream.", "Camarón en panko y ajonjolí negro con salsa agridulce de jamaica y crema de cacahuate.", "395"),
        d("Formaggi", "Artisanal Mexican cheese board with berries, walnuts, olives and pineapple-ginger chutney. With charcuterie: $540.", "Tabla de quesos artesanales mexicanos con frutos rojos, nuez, aceitunas y chutney de piña con jengibre. Con charcutería: $540.", "415"),
        d("Sashimi di Tonno", "Fresh tuna with house-made ponzu, garlic and habanero essence, pea shoots and edible flowers.", "Atún fresco con ponzu de la casa, esencia de ajo y habanero, brotes de chícharo y flores comestibles.", "415"),
      ]),
      s("Insalate & zuppe", "Ensaladas y sopas", [
        d("Insalata Caprese", "Tomato, fresh mozzarella and burrata with basil on a seasonal fruit carpaccio, olive oil and balsamic.", "Tomate, mozzarella fresca y burrata con albahaca sobre carpaccio de fruta de temporada, aceite de oliva y balsámico.", "197"),
        d("Insalata Caesar", "Romaine hearts with house dressing, oregano croutons and Parmesan.", "Corazón de lechuga orejona con aderezo de la casa, crutones al orégano y parmesano.", "228"),
        d("Insalata Cappella", "Mixed greens, cherry tomato, carrot, cucumber, pineapple, walnuts and goat cheese with passion fruit vinaigrette. With giant shrimp $380 · with lobster $599.", "Lechugas mixtas, tomate cherry, zanahoria, pepino, piña, nuez y queso de cabra con vinagreta de maracuyá. Con camarón gigante $380 · con langosta $599.", "197"),
        d("Insalata Verticale", "Fresh greens with lemon and red pepper vinaigrette, mandarin, crispy filo ring and ash-coated goat cheese.", "Lechugas frescas con vinagreta de limón y pimienta roja, mandarina, aro crujiente de filo y queso de cabra cenizo.", "228"),
        d("Zuppa del giorno", "The chef's soup or cream of the day: please ask your server.", "Sopa o crema del día: pregunte a su mesero.", "195"),
      ]),
      s("Pasta", "Pastas", [
        d("Spaghetti alla Bolognese", "The traditional meat ragù with fresh tomatoes and spices.", "La receta tradicional de ragú de carne, tomates frescos y especias.", "338"),
        d("Lasagna di Carne", "Fresh pasta lasagna with Bolognese and béchamel.", "Lasaña de pasta fresca con carne boloñesa y salsa bechamel.", "338"),
        d("Fettuccine Alfredo", "Grana Padano and our Roman butter sauce. With chicken $445 · shrimp $665 · lobster $799.", "Grana Padano y nuestra salsa romana de mantequilla. Con pollo $445 · camarón $665 · langosta $799.", "380"),
        d("Penne alla Primavera", "Sautéed carrot, broccoli, cauliflower and asparagus with garlic, white wine, butter and herbs.", "Zanahoria, brócoli, coliflor y espárragos salteados con ajo, vino blanco, mantequilla y hierbas.", "390"),
        d("Linguine con Gamberetti Giganti", "Giant shrimp in garlic olive oil, Italian lemon and butter with a white wine reduction.", "Camarones gigantes en aceite de oliva al ajo, limón italiano y mantequilla con reducción de vino blanco.", "655"),
      ]),
      s("Chef speciali · dal mare", "Especialidades del chef · del mar", [
        d("Frutti di Mare", "Half lobster tail, jumbo shrimp and scallops over house-made pasta with pomodoro, Alfredo or creamy chipotle sauce.", "Media cola de langosta, camarones gigantes y callos sobre pasta hecha en casa con salsa pomodoro, Alfredo o chipotle cremoso.", "1,659"),
        d("Aragosta", "Lobster tail baked in garlic butter with mashed potatoes and sautéed baby vegetables.", "Cola de langosta horneada en mantequilla y ajo con puré de papa y verduras baby salteadas.", "1,850"),
        d("Polpo alla Griglia", "Grilled octopus with fresh herbs and seasonal fruit, over a creamy mushroom risotto.", "Pulpo a la parrilla con hierbas frescas y fruta de temporada, sobre risotto cremoso de champiñones.", "515"),
        d("Filetto di Salmone cotto a Legna", "Grilled salmon with baby potatoes, baby vegetables and melon seed sauce.", "Salmón a la parrilla con papa cambray, vegetales baby y salsa de semillas de melón.", "561"),
        d("Filetto di Pesce del Giorno", "Catch of the day: please ask your server.", "Pescado del día: pregunte a su mesero.", "504"),
      ]),
      s("Chef speciali · dalla terra", "Especialidades del chef · de la tierra", [
        d("Mare e Terra", "Lobster tail and beef fillet with mashed potatoes, red berry sauce, garlic butter and baby vegetables.", "Cola de langosta y filete de res con puré de papa, salsa de frutos rojos, mantequilla de ajo y verdura baby.", "2,395"),
        d("Filetto di Legna da Ardere", "Grilled beef tenderloin with truffle sauce, chocolate and ricotta purée, grilled vegetables and ash gravy.", "Filete mignon a la parrilla con salsa de trufa, puré de chocolate con requesón, vegetales al grill y gravy de cenizas.", "1,342"),
        d("New York Steak", "Grilled cut with truffle-infused gravy, corn risotto and olive gnocchi with fine herbs.", "Corte a la parrilla con gravy de trufa, risotto de elote y ñoquis al olivo con finas hierbas.", "1,790"),
        d("Carré di Agnello", "Grilled rack of lamb with mint sauce, mashed potatoes and baby vegetables with garlic, white wine and rosemary.", "Costillas de cordero a la parrilla con salsa de menta, puré de papa y verduras baby al ajo, vino blanco y romero.", "1,416"),
        d("Pork Ossobuco alla Marsala", "Slow-cooked pork shank with creamy polenta and Marsala sauce with mushrooms and green apple.", "Pierna de cerdo cocida a fuego lento con polenta y salsa Marsala con champiñones y manzana verde.", "645"),
        d("Pollo Piccata", "Chicken scaloppine in caper and lemon sauce with linguine al burro and sautéed vegetables.", "Escalopes de pollo en salsa de alcaparras y limón amarillo con linguine al burro y vegetales salteados.", "415"),
      ]),
    ],
  },

  wine: {
    intro: {
      en: "Our cellar brings together Mexico's finest labels (Valle de Guadalupe, Chihuahua, Guanajuato) with great wines from Italy, France, Spain, the Americas and beyond. 750 ml bottles.",
      es: "Nuestra cava reúne las mejores etiquetas de México (Valle de Guadalupe, Chihuahua, Guanajuato) con grandes vinos de Italia, Francia, España, América y más. Botellas de 750 ml.",
    },
    sections: [
      s("México", "México", [
        w("Apogeo Cava Maciel", "Nebbiolo · Ensenada, MX", "2,950"),
        w("Hacienda Encinillas", "Cab. Sauvignon · Merlot · Cab. Franc · Petit Verdot · Nebbiolo · Chihuahua, MX", "4,150"),
        w("Megacero", "Merlot · Shiraz · Cab. Sauvignon · Encinillas, MX", "2,750"),
        w("Gran Cabernet Altotinto", "Cabernet Sauvignon · Valle de Guadalupe, MX", "1,860"),
        w("Pies de Tierra", "Syrah · Tempranillo · San Antonio de las Minas, MX", "1,950"),
        w("Madera 5", "Cab. Sauvignon · Sangiovese · Ensenada, MX", "1,950"),
        w("El Cielo Eclipse", "Cab. Sauvignon · Merlot · Nebbiolo · Valle de Guadalupe, MX", "1,600"),
        w("Blanquísimo", "Chardonnay · Encinillas, Chihuahua, MX", "2,455"),
        w("Tres Raíces", "Sauvignon Blanc · Dolores Hidalgo, Guanajuato, MX", "1,490"),
        w("Gigi", "Sauvignon Blanc · Valle de Guadalupe, MX", "1,590"),
      ]),
      s("Italia", "Italia", [
        w("Fontanafredda", "Barolo · Piemonte, IT", "6,150"),
        w("Amarone della Valpolicella", "Veneto, IT", "5,215"),
        w("Cabernet Franc Argirio", "Toscana, IT", "4,500"),
        w("Brunello di Montalcino", "Toscana, IT", "4,300"),
        w("Valpolicella Ripasso", "San Pietro in Cariano, IT", "2,150"),
        w("Chianti Classico Rocca delle Macìe", "Toscana, IT", "1,950"),
        w("Terre di Valter", "Greco di Tufo D.O.C.G. · Campania, IT", "1,850"),
        w("Lacryma Christi", "Caprettone · Falanghina · Vesuvio, IT", "1,790"),
        w("Pecorari", "Pinot Grigio · Veneto, IT", "1,685"),
      ]),
      s("Francia & mondo", "Francia y el mundo", [
        w("Chateau de Barbe Blanche", "Bordeaux, FR", "2,895"),
        w("Domaine de Vaouroux", "Chablis · Bourgogne, FR", "2,750"),
        w("Moillard Leduche", "Pinot Noir AOP · Bourgogne, FR", "2,595"),
        w("L'Hexagone", "Chenin Blanc · Loire, FR", "2,550"),
        w("Caymus", "Cabernet Sauvignon · Napa Valley, US", "7,590"),
        w("Chateau Montelena", "Cabernet Sauvignon · Napa Valley, US", "6,450"),
        w("LaCrema", "Chardonnay · Sonoma Coast, US", "2,570"),
        w("Tapiz", "Cabernet Franc · Valle de Uco, AR", "2,195"),
        w("Luis Cañas Crianza", "Tempranillo · Rioja, ES", "1,690"),
        w("Echo Bay", "Sauvignon Blanc · Marlborough, NZ", "1,850"),
      ]),
      s("Champagne & spumanti", "Champaña y espumosos", [
        w("Dom Pérignon Brut", "Champagne, FR", "14,500"),
        w("Duval-Leroy Prestige Grand Cru", "Champagne, FR", "6,450"),
        w("Duval-Leroy Premier Cru", "Champagne, FR", "4,750"),
        w("Veuve Clicquot", "Champagne, FR", "4,450"),
        w("Moët & Chandon Brut Impérial", "Champagne, FR", "4,250"),
        w("La Marca", "Prosecco · Veneto, IT", "1,750"),
      ]),
    ],
    footnote: {
      en: "A selection from our wine list. The complete list (more than 70 labels) is in the PDF.",
      es: "Una selección de nuestra carta de vinos. La carta completa (más de 70 etiquetas) está en el PDF.",
    },
  },

  cocktails: {
    intro: {
      en: "Signature cocktails and martinis created by our bar, with coastal raicilla, house syrups and Italian liqueurs.",
      es: "Cócteles y martinis de autor creados por nuestro bar, con raicilla de la costa, jarabes de la casa y licores italianos.",
    },
    sections: [
      s("Signature cocktails", "Cócteles de autor", [
        d("Cacao Old Fashioned", "Bourbon whiskey, dark cacao liqueur and a bite of chocolate.", "Bourbon, licor de cacao oscuro y bocado de chocolate.", "289.50"),
        d("Carrot Paloma", "Tequila, Aperol, carrot syrup, lime and Squirt.", "Tequila, Aperol, jarabe de zanahoria, limón y refresco Squirt.", "289.50"),
        d("No Name Cocktail", "Vodka, Fernet Branca, hibiscus and ginger syrups, lime and sparkling water.", "Vodka, Fernet Branca, jarabes de jamaica y jengibre, limón y agua mineral.", "289.50"),
        d("Costa 43", "Coastal raicilla, Licor 43, grapefruit, green apple, lime and simple syrup.", "Raicilla de la costa, licor 43, toronja, manzana verde, limón y jarabe natural.", "289.50"),
        d("Raicilla Pomegranate", "Coastal raicilla, handcrafted pomegranate and bell pepper syrup, lime.", "Raicilla de la costa, jarabe artesanal de granada y pimiento morrón, limón.", "289.50"),
        d("Lechugilla", "Coastal raicilla, peach liqueur, lechuguilla, lime, tonic and a cheese-and-quince garnish.", "Raicilla de la costa, licor de durazno, lechuguilla, limón, agua tónica y garnish de queso con ate.", "289.50"),
      ]),
      s("Signature martinis", "Martinis de autor", [
        d("Cuchi Cuchi Banana", "White rum, coffee liqueur, evaporated milk and roasted plantain syrup, with chocolate and a rose petal.", "Ron blanco, licor de café, leche evaporada y jarabe de plátano macho asado, con chocolate y pétalo de rosa.", "289.50"),
        d("Martini al Litchi", "Lychee, dark rum, St-Germain and lemon.", "Lichi, ron oscuro, St-Germain y jugo de limón.", "289.50"),
        d("Martini alla Guava", "Our signature: a smooth, sweet martini with tequila and Chambord.", "Nuestra creación: un martini dulce y suave con tequila y Chambord.", "289.50"),
      ]),
      s("Birre", "Cervezas", [
        d("Duvel Golden Ale · Delirium Nocturnum", "Belgium", "Bélgica", "195"),
        d("Stella Artois", "Belgium", "Bélgica", "135"),
        d("Heineken · Michelob Ultra · Negra Modelo · Modelo Especial", "Imported and Mexican beers", "Importadas y nacionales", "95"),
        d("Corona · Pacífico", "Mexico", "México", "90"),
      ]),
    ],
  },

  desserts: {
    intro: {
      en: "Dolci from our pastry kitchen, including two sugar-free creations.",
      es: "Dolci de nuestra pastelería, incluidas dos creaciones sin azúcar.",
    },
    sections: [
      s("Dolci", "Postres", [
        d("Panna Cotta", "Orange-infused Italian cream with citrus compote, tapioca pearls, house granola and honey meringue.", "Crema italiana infusionada con naranja, compota cítrica, perlas de tapioca, granola casera y merengue con miel.", "195"),
        d("Tiramisù Sferico", "Mascarpone sphere with a coffee and ladyfinger centre, in a dark chocolate and almond rocher.", "Esfera de mascarpone con centro de café y soletilla, cubierta de rocher de chocolate amargo y almendras.", "195"),
        d("Mousse al Cioccolato", "Chilled chocolate mousse over caramel and caramelized banana, with chocolate crumble and vanilla ice cream.", "Mousse fría de chocolate sobre caramelo y plátano caramelizado, con tierra de chocolate y helado de vainilla.", "195"),
        d("Mousse Tropicale", "Mango mousse with toasted coconut, white chocolate rocher, lemon foam and passion fruit sorbet.", "Mousse de mango con coco tostado, rocher de chocolate blanco, espuma de limón y sorbete de maracuyá.", "215"),
        d("Éclair alla Lavanda", "Choux filled with lavender cream, rum berry sauce and strawberry sorbet on vanilla crumble.", "Pasta choux rellena de crema de lavanda, salsa de frutos rojos al ron y sorbete de fresa sobre tierra de vainilla.", "215"),
        d("Volcano Lava Cake", "Warm molten chocolate cake with hazelnut mousseline, crisp tuile and vanilla ice cream.", "Bizcocho tibio con corazón de chocolate fundido, mousselina de avellana, tuile crujiente y helado de vainilla.", "215"),
      ]),
      s("Delizie senza zucchero", "Delicias sin azúcar", [
        d("Gelato di Yogurt Greco al Cacao", "Sugar-free Greek yogurt and cocoa ice pop in dark chocolate and almond rocher.", "Paleta de yogurt griego y cacao sin azúcar con rocher de chocolate amargo y almendras.", "215"),
        d("Cheesecake al Cioccolato", "Dark chocolate cheesecake sweetened with monk fruit, almond sablé and fresh berries.", "Cheesecake de chocolate amargo endulzado con fruta del monje, sablé de almendra y frutos rojos.", "235"),
      ]),
    ],
  },

  special: {
    intro: {
      en: "New Year's Eve · December 31, 2026, 7:00 PM. Mariachi welcome, a six-course gala dinner with a live string trio, a New Year's kit for every guest, and from 11 PM a DJ on the terrace and fireworks over Puerto Vallarta at midnight. $4,950 MXN per person, drinks not included. Reservations by phone only: 322 688 6269.",
      es: "Noche de Año Nuevo · 31 de diciembre de 2026, 7:00 p. m. Bienvenida con mariachi, cena de gala de seis tiempos con trío de cuerdas en vivo, kit de Año Nuevo para cada invitado y, desde las 11 p. m., DJ en la terraza y fuegos artificiales sobre Puerto Vallarta a medianoche. $4,950 MXN por persona, bebidas no incluidas. Reservaciones solo por teléfono: 322 688 6269.",
    },
    sections: [
      s("Viaggio nei Sapori · tasting menu", "Viaggio nei Sapori · menú degustación", [
        d("Tartare di Manzo al Parmigiano", "Hand-cut New York strip tartare, Italian gremolata, Parmesan cream and a crisp fritter.", "Tartar de New York cortado a cuchillo, gremolata italiana, crema de parmesano y buñuelo crujiente."),
        d("Carpaccio di Barbabietola Arrosto", "Roasted beets, fresh goat cheese, caramelized pistachios, microgreens and agave vinaigrette.", "Betabel rostizado, queso de cabra fresco, pistache caramelizado, brotes tiernos y vinagreta de agave."),
        d("Vellutata di Cavolfiore al Tartufo Nero", "Roasted cauliflower soup with black truffle oil and crispy Serrano ham.", "Crema de coliflor rostizada con aceite de trufa negra y crujiente de jamón serrano."),
        d("Granita al Limone e Champagne", "House-made lemon and Champagne granita with fresh mint.", "Sorbete artesanal de limón y champaña con menta fresca."),
        d("Astice al Burro · or · Filetto di Manzo al Pepe Rosa", "Choice of main: butter-poached lobster with Papantla vanilla beurre blanc and ikura, or grilled beef tenderloin with a 72-hour pink peppercorn sauce.", "Plato fuerte a elegir: langosta en mantequilla clarificada con beurre blanc de vainilla de Papantla e ikura, o filete de res con salsa de 72 horas a la pimienta rosa."),
        d("Pesche Arrosto al Rosmarino con Vin Brulé", "Rosemary-roasted peaches, spiced sponge, almond crumble and spiced ice cream over mulled wine.", "Duraznos rostizados al romero, bizcocho especiado, crumble de almendra y helado especiado sobre vin brulé."),
      ]),
    ],
  },
};
