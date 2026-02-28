/**
 * CROSSWORDS - TIPOS E INTERFACES CENTRALIZADAS
 * Arquivo: src/lib/types.ts
 */

// ============================================================================
// TIPOS BASE
// ============================================================================

export type Direction = "across" | "down";
export type CellState = "correct" | "incorrect" | "empty" | "neutral";

// ============================================================================
// INTERFACES - GAME MECHANICS
// ============================================================================

/**
 * Representa uma célula individual no grid
 */
export interface Cell {
  row: number;
  col: number;
  answer: string; // Resposta correta
  userInput: string; // O que usuário digitou
  isEditable: boolean; // Pode digitar?
  state: CellState; // Estado visual
  clueNumber?: number; // Número da pista se houver
  isBlack: boolean; // É célula preta?
}

/**
 * Representa uma pista (clue)
 */
export interface Clue {
  number: number;
  direction: Direction;
  text: string;
  startRow: number;
  startCol: number;
  length: number;
  cells: Cell[]; // Células que compõem a pista
}

/**
 * Representa uma fase completa
 */
export interface Phase {
  id: number;
  name: string;
  difficulty: "easy" | "medium" | "hard";
  grid: string[][]; // Grid com respostas
  clues: Clue[];
  description?: string;
  theme?: string;
}

/**
 * Estado completo do jogo
 */
export interface GameState {
  currentPhase: number;
  cells: Cell[][];
  clues: Clue[];
  won: boolean;
  mistakes: number;
  startTime: Date;
  endTime?: Date;
  selectedClue?: number;
  stats: GameStats;
}

/**
 * Estatísticas do jogo
 */
export interface GameStats {
  totalCellsFilled: number;
  correctCells: number;
  incorrectCells: number;
  acrossWordsCompleted: number;
  downWordsCompleted: number;
  hints: number;
  totalTime: number;
}

/**
 * Histórico de jogadas
 */
export interface GameHistory {
  phaseId: number;
  completed: boolean;
  completedAt?: Date;
  duration?: number;
  mistakes: number;
  hintsUsed: number;
}

// ============================================================================
// INTERFACES - UI/UX

/**
 * Dados recebidos pela página de fase
 */
export interface PageData {
  phaseId: number;
  // Adicione outros campos conforme necessário
}
// ============================================================================

/**
 * Tema visual do aplicativo
 */
export interface Theme {
  paperColor: string;
  textDark: string;
  textLight: string;
  accent: string;
  success: string;
  error: string;
  ink: string;
}

/**
 * Preferências do usuário
 */
export interface UserPreferences {
  theme: "light" | "dark" | "newspaper";
  fontSize: "small" | "medium" | "large";
  soundEnabled: boolean;
  animationsEnabled: boolean;
  highlightRelated: boolean;
  language: "en" | "pt" | "es";
}

// ============================================================================
// INTERFACES - NAVIGATION
// ============================================================================

/**
 * Item do menu
 */
export interface MenuItem {
  label: string;
  href: string;
  icon?: string;
  active?: boolean;
}

/**
 * Breadcrumb item
 */
export interface BreadcrumbItem {
  label: string;
  href?: string;
  active?: boolean;
}

// ============================================================================
// INTERFACES - MODAL/DIALOGS
// ============================================================================

/**
 * Modal genérico
 */
export interface Modal {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error" | "confirmation";
  visible: boolean;
  actions?: ModalAction[];
}

export interface ModalAction {
  label: string;
  action: () => void;
  type?: "primary" | "secondary" | "danger";
}

// ============================================================================
// ENUMS
// ============================================================================

export enum DIFFICULTY {
  EASY = "easy",
  MEDIUM = "medium",
  HARD = "hard",
}

export enum CELL_STATE {
  CORRECT = "correct",
  INCORRECT = "incorrect",
  EMPTY = "empty",
  NEUTRAL = "neutral",
}

// ============================================================================
// CONSTANTES
// ============================================================================

export const MAX_PHASES = 5;
export const GRID_SIZE_MIN = 7;
export const GRID_SIZE_MAX = 15;
export const ANIMATION_DURATION = 300;

export const THEMES: Record<string, Theme> = {
  newspaper: {
    paperColor: "#f4e8d8",
    textDark: "#1a1410",
    textLight: "#4a4440",
    accent: "#c4402f",
    success: "#2d7e3e",
    error: "#c4402f",
    ink: "#2a2420",
  },
};
