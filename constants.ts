export interface MemoryPair {
  id: number;
  spanish: string;
  translation: string;
  category: string;
}

export const MEMORY_DATA: MemoryPair[] = [
  { id: 1, spanish: "Puedo", translation: "Կարող եմ (Poder)", category: "PODER" },
  { id: 2, spanish: "Hablo", translation: "Խոսում եմ (Hablar)", category: "HABLAR" },
  { id: 3, spanish: "Como", translation: "Ուտում եմ (Comer)", category: "COMER" },
  { id: 4, spanish: "Vivo", translation: "Ապրում եմ (Vivir)", category: "VIVIR" },
  { id: 5, spanish: "Trabajo", translation: "Աշխատում եմ (Trabajar)", category: "TRABAJAR" },
  { id: 6, spanish: "Funciona", translation: "Աշխատում է (Funcionar)", category: "FUNCIONAR" },
  { id: 7, spanish: "Digo", translation: "Ասում եմ (Decir)", category: "DECIR" },
  { id: 8, spanish: "Miro", translation: "Նայում եմ (Mirar)", category: "MIRAR" },
  { id: 9, spanish: "Veo", translation: "Տեսնում եմ (Ver)", category: "VER" },
  { id: 10, spanish: "Oigo", translation: "Լսում եմ (Oir)", category: "OIR" },
  { id: 11, spanish: "Escucho", translation: "Լսում եմ (Escuchar)", category: "ESCUCHAR" },
  { id: 12, spanish: "Puedes", translation: "Կարող ես (Poder)", category: "PODER" },
  { id: 13, spanish: "Hablas", translation: "Խոսում ես (Hablar)", category: "HABLAR" },
  { id: 14, spanish: "Comes", translation: "Ուտում ես (Comer)", category: "COMER" },
  { id: 15, spanish: "Vives", translation: "Ապրում ես (Vivir)", category: "VIVIR" },
  { id: 16, spanish: "Dices", translation: "Ասում ես (Decir)", category: "DECIR" },
  { id: 17, spanish: "Ves", translation: "Տեսնում ես (Ver)", category: "VER" },
  { id: 18, spanish: "Oyes", translation: "Լսում ես (Oir)", category: "OIR" }
];

export interface MemoryLevel {
  level: number;
  pairsCount: number;
}

export const MEMORY_LEVELS: MemoryLevel[] = [
  { level: 1, pairsCount: 3 },
  { level: 2, pairsCount: 6 },
  { level: 3, pairsCount: 9 },
  { level: 4, pairsCount: 12 },
  { level: 5, pairsCount: 15 }
];
