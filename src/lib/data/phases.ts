/**
 * CROSSWORDS - DADOS DE TODAS AS FASES (CORRIGIDO E MAPEADO)
 * Arquivo: src/lib/data/phases.ts
 */

import type { Phase } from "../types";

export const PHASES: Phase[] = [
  // ========================================================================
  // FASE 1 - ANIMAIS
  // ========================================================================
  {
    id: 1,
    name: "Fase 1 - Animais",
    difficulty: "easy",
    theme: "Animais",
    description: "Palavras cruzadas simples sobre animais.",
    grid: [
      [" ", "G", " ", " ", " ", " ", " "],
      ["C", "A", "V", "A", "L", "O", " "],
      [" ", "L", " ", " ", " ", " ", " "],
      ["T", "I", "G", "R", "E", " ", " "],
      [" ", "N", " ", "A", " ", " ", " "],
      [" ", "H", " ", "T", " ", " ", " "],
      [" ", "A", " ", "O", " ", " ", " "],
    ],
    clues: [
      {
        number: 1,
        direction: "across",
        text: "Animal com crina que galopa",
        startRow: 1,
        startCol: 0,
        length: 6,
        cells: [],
      }, // CAVALO
      {
        number: 2,
        direction: "down",
        text: "Ave que bota ovo e cacareja",
        startRow: 0,
        startCol: 1,
        length: 7,
        cells: [],
      }, // GALINHA
      {
        number: 3,
        direction: "across",
        text: "Maior felino listrado",
        startRow: 3,
        startCol: 0,
        length: 5,
        cells: [],
      }, // TIGRE
      {
        number: 4,
        direction: "down",
        text: "Pequeno roedor que gosta de queijo",
        startRow: 3,
        startCol: 3,
        length: 4,
        cells: [],
      }, // RATO
    ],
  },

  // ========================================================================
  // FASE 2 - FRUTAS
  // ========================================================================
  {
    id: 2,
    name: "Fase 2 - Frutas",
    difficulty: "medium",
    theme: "Frutas",
    description: "Palavras cruzadas sobre frutas.",
    grid: [
      [" ", " ", " ", " ", " ", "L", " "],
      ["B", "A", "N", "A", "N", "A", " "],
      [" ", " ", " ", "C", " ", "R", " "],
      ["L", "I", "M", "A", " ", "A", " "],
      [" ", " ", " ", "I", " ", "N", " "],
      [" ", " ", " ", " ", " ", "J", " "],
      [" ", " ", "J", "A", "C", "A", " "],
    ],
    clues: [
      {
        number: 1,
        direction: "across",
        text: "Fruta amarela que o macaco gosta",
        startRow: 1,
        startCol: 0,
        length: 6,
        cells: [],
      }, // BANANA
      {
        number: 2,
        direction: "across",
        text: "Amarela, azeda e ótima para limonada suiça",
        startRow: 3,
        startCol: 0,
        length: 5,
        cells: [],
      }, // LIMA
      {
        number: 3,
        direction: "down",
        text: "Fruta cítrica cor de laranja",
        startRow: 0,
        startCol: 5,
        length: 7,
        cells: [],
      }, // LARANJA
      {
        number: 4,
        direction: "down",
        text: "Fruta roxa usada em sucos e sorvetes",
        startRow: 1,
        startCol: 3,
        length: 4,
        cells: [],
      }, // AÇAI (conforme sua grade)
      {
        number: 5,
        direction: "across",
        text: "Fruta grande e pesada com sementes grandes",
        startRow: 6,
        startCol: 2,
        length: 4,
        cells: [],
      }, // JACA
    ],
  },

  // ========================================================================
  // FASE 3 - PAÍSES
  // ========================================================================
  {
    id: 3,
    name: "Fase 3 - Países",
    difficulty: "medium",
    theme: "Países",
    description: "Palavras cruzadas sobre países.",
    grid: [
      [" ", " ", "B", " ", " ", "E", " "],
      [" ", " ", "R", " ", " ", "U", " "],
      ["I", "T", "A", "L", "I", "A", " "],
      ["N", " ", "S", " ", " ", " ", " "],
      ["D", " ", "I", " ", " ", " ", " "],
      ["I", " ", "L", "I", "B", "I", "A"],
      ["A", " ", " ", " ", " ", " ", " "],
    ],
    clues: [
      {
        number: 1,
        direction: "across",
        text: "País da bota, famoso por pizzas e massas",
        startRow: 2,
        startCol: 0,
        length: 6,
        cells: [],
      }, // ITALIA
      {
        number: 2,
        direction: "down",
        text: "O maior país da América do Sul",
        startRow: 0,
        startCol: 2,
        length: 6,
        cells: [],
      }, // BRASIL
      {
        number: 3,
        direction: "down",
        text: "País asiático famoso pelo Taj Mahal",
        startRow: 2,
        startCol: 0,
        length: 5,
        cells: [],
      }, // INDIA
      {
        number: 4,
        direction: "across",
        text: "País do norte da África",
        startRow: 5,
        startCol: 2,
        length: 5,
        cells: [],
      }, // LIBIA
      {
        number: 5,
        direction: "down",
        text: "Sigla para os Estados Unidos da América",
        startRow: 0,
        startCol: 5,
        length: 3,
        cells: [],
      }, // EUA
    ],
  },

  // ========================================================================
  // FASE 4 - CORES
  // ========================================================================
  {
    id: 4,
    name: "Fase 4 - Cores",
    difficulty: "hard",
    theme: "Cores",
    description: "Palavras cruzadas sobre cores.",
    grid: [
      [" ", " ", " ", " ", "V", " ", " ", " ", " "],
      [" ", " ", " ", " ", "E", " ", " ", " ", " "],
      [" ", "A", "M", "A", "R", "E", "L", "O", " "],
      [" ", "Z", " ", " ", "M", " ", " ", " ", " "],
      [" ", "U", " ", "V", "E", "R", "D", "E", " "],
      [" ", "L", " ", " ", "L", " ", " ", " ", " "],
      [" ", " ", " ", " ", "H", " ", " ", " ", " "],
      [" ", " ", " ", "R", "O", "S", "A", " ", " "],
    ],
    clues: [
      {
        number: 1,
        direction: "across",
        text: "Cor do sol e do ouro",
        startRow: 2,
        startCol: 1,
        length: 7,
        cells: [],
      }, // AMARELO
      {
        number: 2,
        direction: "down",
        text: "Cor do sangue e do morango",
        startRow: 0,
        startCol: 4,
        length: 8,
        cells: [],
      }, // VERMELHO
      {
        number: 3,
        direction: "down",
        text: "Cor do céu e do mar",
        startRow: 2,
        startCol: 1,
        length: 4,
        cells: [],
      }, // AZUL
      {
        number: 4,
        direction: "across",
        text: "Cor das matas e da esperança",
        startRow: 4,
        startCol: 3,
        length: 5,
        cells: [],
      }, // VERDE
      {
        number: 5,
        direction: "across",
        text: "Cor associada ao amor e flores",
        startRow: 7,
        startCol: 3,
        length: 4,
        cells: [],
      }, // ROSA
    ],
  },

  // ========================================================================
  // FASE 5 - TECNOLOGIA
  // ========================================================================
  {
    id: 5,
    name: "Fase 5 - Tecnologia",
    difficulty: "hard",
    theme: "Tecnologia",
    description: "Palavras cruzadas sobre tecnologia.",
    grid: [
      [" ", " ", " ", " ", " ", " ", " ", " ", " "],
      [" ", " ", "L", "I", "N", "U", "X", " ", " "],
      [" ", " ", " ", " ", " ", "S", " ", " ", " "],
      [" ", " ", " ", " ", " ", "E", " ", " ", " "],
      [" ", "A", "M", "D", " ", "R", "A", "M", " "],
      [" ", " ", "O", " ", "C", " ", " ", " ", " "],
      [" ", " ", "U", "D", "P", " ", "S", "O", " "],
      [" ", " ", "S", " ", " ", " ", "S", " ", " "],
      [" ", "T", "E", "C", "L", "A", "D", "O", " "],
    ],
    clues: [
      {
        number: 1,
        direction: "across",
        text: "Sistema operacional de código aberto",
        startRow: 1,
        startCol: 2,
        length: 5,
        cells: [],
      }, // LINUX
      {
        number: 2,
        direction: "across",
        text: "Fabricante de processadores Ryzen",
        startRow: 4,
        startCol: 1,
        length: 3,
        cells: [],
      }, // AMD
      {
        number: 3,
        direction: "across",
        text: "Memória de acesso aleatório",
        startRow: 4,
        startCol: 5,
        length: 3,
        cells: [],
      }, // RAM
      {
        number: 4,
        direction: "down",
        text: "Periférico usado para mover o cursor",
        startRow: 4,
        startCol: 2,
        length: 5,
        cells: [],
      }, // MOUSE
      {
        number: 5,
        direction: "across",
        text: "Protocolo de transporte de dados rápido",
        startRow: 6,
        startCol: 2,
        length: 3,
        cells: [],
      }, // UDP
      {
        number: 6,
        direction: "across",
        text: "Sigla para Sistema Operacional",
        startRow: 6,
        startCol: 6,
        length: 2,
        cells: [],
      }, // SO
      {
        number: 7,
        direction: "down",
        text: "Sigla para Unidade de Estado Sólido",
        startRow: 6,
        startCol: 6,
        length: 3,
        cells: [],
      }, // SSD (assumindo que o grid será preenchido)
      {
        number: 8,
        direction: "across",
        text: "Principal periférico de entrada de texto",
        startRow: 8,
        startCol: 1,
        length: 7,
        cells: [],
      }, // TECLADO
      {
        number: 9, // Alterado de 8 para 9 para evitar duplicidade
        direction: "down",
        text: "Usuário em inglês",
        startRow: 1,
        startCol: 5,
        length: 4,
        cells: [],
      }, // USER
      {
        number: 10,
        direction: "down",
        text: "Sigla para Computador Pessoal (invertido)",
        startRow: 5, // Começa no 'C' da linha 5, col 4
        startCol: 4,
        length: 2,
        cells: [],
      }, // CP (PC invertido)
    ],
  },
];

// Funções de utilidade permanecem as mesmas
export function getPhaseById(id: number): Phase | undefined {
  return PHASES.find((phase) => phase.id === id);
}

export function getAllPhases(): Phase[] {
  return PHASES;
}

export function isValidPhase(id: number): boolean {
  return id >= 1 && id <= PHASES.length;
}
