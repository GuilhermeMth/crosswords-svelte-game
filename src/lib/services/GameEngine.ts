/**
 * CROSSWORDS - MOTOR DO JOGO (GAME ENGINE)
 * Arquivo: src/lib/services/GameEngine.ts
 */

import { writable, derived, get } from "svelte/store";
import type {
  Cell,
  GameState,
  Clue,
  Phase,
  GameStats,
  CellState,
} from "../types";
import { PHASES } from "../data/phases";

/**
 * GameEngine - Classe responsável por toda a lógica do jogo
 */
export class GameEngine {
  private currentPhase: number;
  private gameState = writable<GameState | null>(null);
  private canUndo = writable(false);
  private history: Array<{ cells: Cell[][] }> = [];

  constructor(phaseId: number = 1) {
    this.currentPhase = phaseId;
    this.initializePhase(phaseId);
  }

  // ========================================================================
  // INICIALIZAÇÃO
  // ========================================================================

  /**
   * Inicializa uma fase
   */
  private initializePhase(phaseId: number): void {
    const phaseData = PHASES.find((p) => p.id === phaseId);
    if (!phaseData) {
      console.error(`Phase ${phaseId} not found`);
      return;
    }

    // Criar grid de células
    const cells = this.createCells(phaseData.grid);

    // Processar pistas
    const processedClues = this.processClues(phaseData.clues, cells);

    // Estado inicial
    const initialState: GameState = {
      currentPhase: phaseId,
      cells,
      clues: processedClues,
      won: false,
      mistakes: 0,
      startTime: new Date(),
      selectedClue: undefined,
      stats: {
        totalCellsFilled: 0,
        correctCells: 0,
        incorrectCells: 0,
        acrossWordsCompleted: 0,
        downWordsCompleted: 0,
        hints: 0,
        totalTime: 0,
      },
    };

    this.gameState.set(initialState);
    this.history = [{ cells: JSON.parse(JSON.stringify(cells)) }];
  }

  /**
   * Cria células a partir do grid
   */
  private createCells(grid: string[][]): Cell[][] {
    const cells: Cell[][] = [];

    for (let row = 0; row < grid.length; row++) {
      cells[row] = [];
      for (let col = 0; col < grid[row].length; col++) {
        const answer = grid[row][col];
        const isBlack = answer === " " || /^\d+$/.test(answer);
        const isEditable = answer !== " " && !/^\d+$/.test(answer);

        cells[row][col] = {
          row,
          col,
          answer: isEditable ? answer : "",
          userInput: "",
          isEditable,
          state: "neutral",
          isBlack,
          clueNumber: /^\d+$/.test(answer) ? parseInt(answer) : undefined,
        };
      }
    }

    return cells;
  }

  /**
   * Processa pistas associando células
   */
  private processClues(clues: Clue[], cells: Cell[][]): Clue[] {
    return clues.map((clue) => {
      const clueCell: Clue = { ...clue, cells: [] };

      if (clue.direction === "across") {
        for (
          let col = clue.startCol;
          col < clue.startCol + clue.length;
          col++
        ) {
          const cell = cells[clue.startRow][col];
          if (cell && cell.isEditable) {
            clueCell.cells.push(cell);
          }
        }
      } else {
        for (
          let row = clue.startRow;
          row < clue.startRow + clue.length;
          row++
        ) {
          const cell = cells[row][clue.startCol];
          if (cell && cell.isEditable) {
            clueCell.cells.push(cell);
          }
        }
      }

      return clueCell;
    });
  }

  // ========================================================================
  // FUNCIONALIDADES DO JOGO
  // ========================================================================

  /**
   * Atualiza uma célula com validação
   */
  updateCell(row: number, col: number, input: string): boolean {
    const state = get(this.gameState);
    if (!state) return false;

    const cell = state.cells[row][col];
    if (!cell || !cell.isEditable) return false;

    // Salvar no histórico
    this.saveToHistory(state.cells);

    // Converter para maiúscula e pegar apenas primeiro caractere
    const cleanInput = input
      .toUpperCase()
      .replace(/[^A-Z]/g, "")
      .slice(0, 1);
    cell.userInput = cleanInput;

    // Validar célula
    this.validateCell(cell);

    // Atualizar stats
    this.updateStats(state);

    // Verificar vitória
    if (this.checkWin(state.cells)) {
      state.won = true;
      state.endTime = new Date();
      state.stats.totalTime = this.calculateTime();
    }

    // Atualizar store
    this.gameState.set(state);
    this.canUndo.set(true);

    return true;
  }

  /**
   * Valida uma célula individual
   */
  private validateCell(cell: Cell): void {
    if (!cell.isEditable) return;

    if (cell.userInput === "") {
      cell.state = "empty";
    } else if (cell.userInput === cell.answer) {
      cell.state = "correct";
    } else {
      cell.state = "incorrect";
    }
  }

  /**
   * Atualiza estatísticas
   */
  private updateStats(state: GameState): void {
    let filled = 0;
    let correct = 0;
    let incorrect = 0;

    for (const row of state.cells) {
      for (const cell of row) {
        if (!cell.isEditable) continue;

        if (cell.userInput !== "") {
          filled++;
          if (cell.state === "correct") {
            correct++;
          } else if (cell.state === "incorrect") {
            incorrect++;
          }
        }
      }
    }

    state.stats.totalCellsFilled = filled;
    state.stats.correctCells = correct;
    state.stats.incorrectCells = incorrect;

    // Contar palavras completadas
    state.stats.acrossWordsCompleted = state.clues.filter(
      (c) => c.direction === "across" && this.isClueCompleted(c),
    ).length;

    state.stats.downWordsCompleted = state.clues.filter(
      (c) => c.direction === "down" && this.isClueCompleted(c),
    ).length;
  }

  /**
   * Verifica se uma pista está completa
   */
  private isClueCompleted(clue: Clue): boolean {
    return clue.cells.every(
      (cell) => cell.userInput === cell.answer && cell.userInput !== "",
    );
  }

  /**
   * Verifica vitória
   */
  private checkWin(cells: Cell[][]): boolean {
    for (const row of cells) {
      for (const cell of row) {
        if (cell.isEditable && cell.userInput !== cell.answer) {
          return false;
        }
      }
    }
    return true;
  }

  /**
   * Calcula tempo total
   */
  private calculateTime(): number {
    const state = get(this.gameState);
    if (!state || !state.endTime) return 0;
    return Math.floor(
      (state.endTime.getTime() - state.startTime.getTime()) / 1000,
    );
  }

  /**
   * Preenche uma palavra inteira (dica)
   */
  fillWord(clueNumber: number): boolean {
    const state = get(this.gameState);
    if (!state) return false;

    const clue = state.clues.find((c) => c.number === clueNumber);
    if (!clue) return false;

    this.saveToHistory(state.cells);

    for (const cell of clue.cells) {
      cell.userInput = cell.answer;
      this.validateCell(cell);
    }

    this.updateStats(state);

    if (this.checkWin(state.cells)) {
      state.won = true;
      state.endTime = new Date();
      state.stats.totalTime = this.calculateTime();
    }

    state.stats.hints++;
    this.gameState.set(state);

    return true;
  }

  /**
   * Limpa uma palavra
   */
  clearWord(clueNumber: number): boolean {
    const state = get(this.gameState);
    if (!state) return false;

    const clue = state.clues.find((c) => c.number === clueNumber);
    if (!clue) return false;

    this.saveToHistory(state.cells);

    for (const cell of clue.cells) {
      cell.userInput = "";
      cell.state = "empty";
    }

    this.updateStats(state);
    this.gameState.set(state);

    return true;
  }

  /**
   * Limpa tudo
   */
  clearAll(): boolean {
    const state = get(this.gameState);
    if (!state) return false;

    this.saveToHistory(state.cells);

    for (const row of state.cells) {
      for (const cell of row) {
        if (cell.isEditable) {
          cell.userInput = "";
          cell.state = "empty";
        }
      }
    }

    this.updateStats(state);
    this.gameState.set(state);

    return true;
  }

  /**
   * Desfaz última ação
   */
  undo(): boolean {
    if (this.history.length <= 1) return false;

    this.history.pop();
    const lastState = this.history[this.history.length - 1];
    if (!lastState) return false;

    const state = get(this.gameState);
    if (!state) return false;

    state.cells = JSON.parse(JSON.stringify(lastState.cells));
    this.updateStats(state);
    this.gameState.set(state);

    this.canUndo.set(this.history.length > 1);
    return true;
  }

  /**
   * Seleciona uma pista
   */
  selectClue(clueNumber: number): void {
    const state = get(this.gameState);
    if (!state) return;

    state.selectedClue =
      state.selectedClue === clueNumber ? undefined : clueNumber;
    this.gameState.set(state);
  }

  /**
   * Salva para histórico (undo)
   */
  private saveToHistory(cells: Cell[][]): void {
    this.history.push({ cells: JSON.parse(JSON.stringify(cells)) });
    // Limitar a 20 ações
    if (this.history.length > 20) {
      this.history.shift();
    }
  }

  // ========================================================================
  // GETTERS & STORES
  // ========================================================================

  getGameState() {
    return this.gameState;
  }

  getCanUndo() {
    return this.canUndo;
  }

  getState() {
    return get(this.gameState);
  }

  /**
   * Retorna próxima fase
   */
  getNextPhaseId(): number {
    return Math.min(this.currentPhase + 1, PHASES.length);
  }

  /**
   * Verifica se há próxima fase
   */
  hasNextPhase(): boolean {
    return this.currentPhase < PHASES.length;
  }

  /**
   * Obtém fase atual
   */
  getCurrentPhase(): Phase | undefined {
    return PHASES.find((p) => p.id === this.currentPhase);
  }
}

/**
 * Singleton da instância do game engine
 */
let gameEngineInstance: GameEngine | null = null;

export function initializeGameEngine(phaseId: number): GameEngine {
  gameEngineInstance = new GameEngine(phaseId);
  return gameEngineInstance;
}

export function getGameEngine(): GameEngine {
  if (!gameEngineInstance) {
    gameEngineInstance = new GameEngine(1);
  }
  return gameEngineInstance;
}
