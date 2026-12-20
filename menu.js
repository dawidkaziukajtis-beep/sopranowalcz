// ============================================================================
//  MENU PIZZERII SOPRANO – plik do edycji
// ----------------------------------------------------------------------------
//  Tu zmieniasz menu. Każda pozycja to:
//    { n: 1, name: "Margherita", desc: "sos, ser", p: ["27,50", "42,50", "60,00"] }
//      n    – numer z ulotki (możesz pominąć)
//      name – nazwa
//      desc – składniki (możesz pominąć)
//      p    – ceny: 30 cm / 40 cm / 60 cm, albo jedna cena np. ["35,00"]
//             dla pozycji bez ceny po prostu pomiń pole p
//  Grupy dodajesz/usunąć kopiując blok { title: "...", items: [ ... ] }.
//  Po zapisaniu pliku wystarczy odświeżyć stronę.
// ============================================================================

const MENU = {
  sizes: ["30 cm", "40 cm", "60 cm"],

  groups: [
    // ── PIZZE ─────────────────────────────────────────────────────────────
    {
      title: "Tradycyjne",
      items: [
        { n: 1, name: "Margherita", desc: "sos, ser", p: ["27,50", "42,50", "60,00"] },
        { n: 2, name: "Vessuvio", desc: "sos, ser, szynka", p: ["34,00", "52,50", "73,50"] },
        { n: 3, name: "Capricciosa", desc: "sos, ser, szynka, pieczarki", p: ["36,50", "54,50", "79,00"] },
        { n: 4, name: "Funghi", desc: "sos, ser, pieczarki", p: ["32,00", "46,00", "68,00"] },
        { n: 5, name: "Salame", desc: "sos, ser, salami", p: ["35,00", "53,00", "74,50"] },
        { n: 6, name: "Bekon", desc: "sos, ser, bekon", p: ["35,00", "53,00", "74,50"] },
      ],
    },
    {
      title: "Warzywne",
      items: [
        { n: 7, name: "Jarska", desc: "sos, ser, cebula, pieczarki, papryka", p: ["35,00", "55,00", "79,00"] },
        { n: 8, name: "Wegetariańska", desc: "sos, ser, cebula, pieczarki, papryka, kukurydza, brokuły, szparagi, oliwki", p: ["40,50", "66,50", "100,50"] },
        { n: 9, name: "Neapolitańska", desc: "sos, ser, pieczarki, pomidor, papryka, cebula, oliwki", p: ["38,50", "59,00", "87,00"] },
      ],
    },
    {
      title: "Na słodko",
      items: [
        { n: 10, name: "Hawaii", desc: "sos, ser, szynka, kukurydza, ananas", p: ["38,50", "59,00", "87,00"] },
        { n: 11, name: "Kenezia", desc: "sos, ser, szynka, cebula, papryka, kukurydza, ananas", p: ["42,50", "61,50", "88,00"] },
        { n: 12, name: "Tropicana", desc: "sos, ser, kurczak, ananas", p: ["37,00", "60,50", "87,50"] },
      ],
    },
    {
      title: "Na ostro",
      items: [
        { n: 13, name: "Mafiosso", desc: "sos, ser, salami, jalapeno, czosnek, cebula", p: ["38,50", "59,00", "87,00"] },
        { n: 14, name: "La Mafia", desc: "sos, ser, jalapeno, papryka, cebula, bekon", p: ["42,50", "61,50", "88,00"] },
        { n: 15, name: "Peperoni", desc: "sos, salami, bekon, jalapeno, cebula, ser", p: ["43,50", "63,50", "91,50"] },
      ],
    },
    {
      title: "Mięsne i mięsno-warzywne",
      items: [
        { n: 16, name: "Primavera", desc: "sos, ser, kurczak, szynka, ogórek świeży", p: ["40,50", "63,50", "91,50"] },
        { n: 17, name: "Wiejska", desc: "sos, ser, salami, bekon, cebula", p: ["40,50", "60,50", "94,00"] },
        { n: 18, name: "Czosnkowa", desc: "sos, czosnek, bekon, cebula, 2x ser", p: ["40,50", "63,50", "91,50"] },
        { n: 19, name: "Desperado", desc: "sos, 2x ser, szynka, kurczak, salami, cebula, czosnek", p: ["49,50", "71,00", "109,00"] },
        { n: 20, name: "Italiana", desc: "sos, ser, szynka, pieczarki, salami, papryka, cebula", p: ["40,50", "63,50", "91,50"] },
        { n: 21, name: "Belmondo", desc: "sos, ser, kurczak, pieczarki, papryka", p: ["42,50", "61,50", "88,00"] },
        { n: 22, name: "Chicken", desc: "sos, ser, kurczak, pomidor", p: ["42,00", "54,50", "79,00"] },
        { n: 23, name: "Suprime", desc: "sos, ser, szynka, pieczarki, kurczak", p: ["42,50", "61,50", "88,00"] },
        { n: 24, name: "Pepe Rosso", desc: "sos, ser, szynka, salami, papryka", p: ["42,50", "61,50", "88,00"] },
        { n: 25, name: "Chicken Duo", desc: "sos, ser, kurczak, pieczarki, ogórek konserwowy, kukurydza", p: ["42,50", "61,50", "88,00"] },
      ],
    },
    {
      title: "Morskie",
      items: [
        { n: 26, name: "Frutti di Mare", desc: "sos, ser, krewetki, małże, tuńczyk", p: ["46,00", "68,50", "99,00"] },
        { n: 27, name: "Costello", desc: "sos, ser, szynka, pieczarki, małże, krewetki", p: ["47,00", "69,50", "101,00"] },
        { n: 28, name: "Imperia", desc: "sos, ser, salami, kurczak, tuńczyk, kukurydza, cebula", p: ["46,00", "68,50", "99,00"] },
      ],
    },
    {
      title: "Pizza w stylu włoskim",
      items: [
        { n: 29, name: "Prosciutto", desc: "sos, ser, mozzarella, ser parmezan, szynka parmeńska, rukola", p: ["43,50", "62,50", "brak"] },
        { n: 30, name: "Salami Duo", desc: "sos, ser, mozzarella, ser parmezan, salami, pomidorki cherry, rukola", p: ["43,50", "63,50", "brak"] },
        { n: 31, name: "Vesuvio Max", desc: "sos, ser, mozzarella, szynka szwarcwaldzka, pomidorki cherry, oliwki czarne, rukola", p: ["45,50", "71,00", "brak"] },
        { n: 32, name: "Neapolitańska Duo", desc: "sos, ser, mozzarella, pieczarki, pomidorki cherry, cebula czerwona, czarne oliwki, rukola", p: ["42,00", "65,50", "brak"] },
      ],
    },
    {
      title: "Specjalności szefa",
      items: [
        { n: 33, name: "Oryginalna Pizza Soprano", desc: "sos, 2x ser, 2x szynka, salami, papryka, cebula, kukurydza, ogórek świeży, brokuły", p: ["46,00", "72,00", "110,00"] },
        { n: 34, name: "Al Capone", desc: "sos, ser, szynka, salami, cebula, ogórek konserwowy, papryka, kukurydza", p: ["43,50", "63,50", "91,50"] },
        { n: 35, name: "Al Capone + dodatki", desc: "pizza Al Capone + pieczarki + jalapeno", p: ["47,00", "69,50", "101,00"] },
        { n: 36, name: "Pizza z hamburgerem", desc: "sos, ser, szynka, pieczarki, ogórek konserwowy, hamburger", p: ["42,50", "67,00", "88,50"] },
        { n: 37, name: "Chicken Dawida", desc: "sos, ser, karmelizowana cebula, kurczak", p: ["36,50", "54,50", "79,00"] },
        { n: 38, name: "4 Sery", desc: "sos, ser mozzarella, ser cheddar, ser parmezan, ser gouda", p: ["45,00", "brak", "brak"] },
        { n: 39, name: "Calzone (pieróg)", desc: "sos, ser, pieczarki, szynka, cebula", p: ["54,50", "brak", "brak"] },
        { n: 40, name: "Diabolo", desc: "sos carolina, ser, salami, boczek, cebula czerwona, jalapeno", p: ["43,00", "64,50", "94,00"] },
      ],
    },

    // ── DODATKI ───────────────────────────────────────────────────────────
    {
      title: "Dodatki warzywne",
      items: [
        { name: "Dodatki warzywne", desc: "cebula biała/czerwona, pieczarki, kukurydza, brokuły, szparagi, oliwki zielone/czarne, pomidor, ananas, jalapeno, czosnek, pomidorki cherry", p: ["5,00", "7,00", "9,00"] },
      ],
    },
    {
      title: "Dodatki mięsne",
      items: [
        { name: "Dodatki mięsne", desc: "szynka, boczek, salami, mięso mielone wołowe, kurczak, tuńczyk, małże, krewetki, ser", p: ["6,00", "9,50", "13,00"] },
      ],
    },

    // ── BURGERY ───────────────────────────────────────────────────────────
    {
      title: "Burgery",
      items: [
        { n: 1, name: "Standard Burger", desc: "grillowany burger wołowy 200 g, bekon, cebula karmelizowana, cebula czerwona, pomidor, sałata lodowa, ogórek konserwowy", p: ["35,00"] },
        { n: 2, name: "Chess Burger", desc: "grillowany burger wołowy 200 g, bekon, cebula karmelizowana, cebula czerwona, pomidor, sałata lodowa, ogórek konserwowy, ser cheddar", p: ["38,00"] },
        { n: 3, name: "Jalapeno Burger", desc: "grillowany burger wołowy 200 g, bekon, cebula karmelizowana, cebula czerwona, pomidor, sałata lodowa, ogórek konserwowy, papryczka jalapeno", p: ["37,00"] },
        { n: 4, name: "Big Burger", desc: "2x grillowany burger wołowy 400 g, 2x bekon, sałata lodowa, pomidor, cebula czerwona, cebula karmelizowana, ogórek konserwowy", p: ["49,00"] },
        { n: 5, name: "Big Chess Burger", desc: "2x grillowany burger wołowy 400 g, 2x bekon, ser cheddar, sałata lodowa, pomidor, cebula czerwona, cebula karmelizowana, ogórek konserwowy", p: ["52,00"] },
      ],
    },
    {
      title: "Frytki",
      items: [
        { n: 48, name: "Frytki duże 350 g", p: ["11,00"] },
      ],
    },

    // ── SOSY ─────────────────────────────────────────────────────────────
    {
      title: "Sosy do pizzy",
      items: [
        { name: "Czosnkowy" },
        { name: "Pomidorowy" },
        { name: "Meksykański" },
        { name: "Tysiąca wysp" },
      ],
    },
    {
      title: "Sosy do burgerów",
      items: [
        { name: "Burgerowy" },
        { name: "Burgerowy pikantny" },
        { name: "BBQ" },
        { name: "Carolina 66", desc: "mega ostry" },
      ],
    },
  ],

  // Wielki napis pod menu
  note: "SAM WYBIERASZ GRUBOŚĆ CIASTA",
};
