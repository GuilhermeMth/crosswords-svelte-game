<script lang="ts">
    import { onDestroy } from 'svelte';
    import { goto } from '$app/navigation';
    import type { PageData, Cell, Clue } from '$lib/types';
    import { initializeGameEngine } from '$lib/services/GameEngine';
    import '../../../styles/game.css';

    export let data: PageData;

    // Estados do Jogo
    let gameEngine: any;
    let gameState: any = null;
    let canUndo = false;
    let selectedClueNumber: number | undefined;
    let selectedCell: { row: number; col: number } | null = null;

    // Subscrições para limpeza de memória
    let unsubscribeState: () => void;
    let unsubscribeUndo: () => void;

    /**
     * REATIVIDADE PRINCIPAL:
     * Toda vez que data.phaseId mudar, este bloco executa novamente.
     */
    $: if (data.phaseId) {
        setupGame(data.phaseId);
    }

    function setupGame(phaseId: string | number) {
        // Limpa subscrições anteriores se existirem
        if (unsubscribeState) unsubscribeState();
        if (unsubscribeUndo) unsubscribeUndo();

        // Reinicia estados locais
        selectedCell = null;
        selectedClueNumber = undefined;

        // Inicializa novo motor
        gameEngine = initializeGameEngine(Number(phaseId));

        // Assina os novos stores
        unsubscribeState = gameEngine.getGameState().subscribe((state: any) => {
            gameState = state;
        });

        unsubscribeUndo = gameEngine.getCanUndo().subscribe((value: boolean) => {
            canUndo = value;
        });
    }

    onDestroy(() => {
        if (unsubscribeState) unsubscribeState();
        if (unsubscribeUndo) unsubscribeUndo();
    });

    // ========================================================================
    // HANDLERS
    // ========================================================================

    function handleCellInput(row: number, col: number, event: Event) {
        const input = (event.target as HTMLInputElement).value.toUpperCase();
        gameEngine.updateCell(row, col, input);

        if (input && gameState.cells[row][col].isEditable) {
            setTimeout(() => {
                const nextInput = document.querySelector(
                    `input[data-row="${row}"][data-col="${col + 1}"]`
                ) as HTMLInputElement;
                if (nextInput) nextInput.focus();
            }, 0);
        }
    }

    function handleKeyDown(row: number, col: number, event: KeyboardEvent) {
        const key = event.key;

        const actions: Record<string, () => void> = {
            ArrowUp: () => focusCell(row - 1, col),
            ArrowDown: () => focusCell(row + 1, col),
            ArrowLeft: () => focusCell(row, col - 1),
            ArrowRight: () => focusCell(row, col + 1),
            Tab: () => {
                event.preventDefault();
                focusCell(row, col + 1);
            },
            Backspace: () => {
                if (!gameState.cells[row][col].userInput) {
                    event.preventDefault();
                    focusCell(row, col - 1);
                }
            }
        };

        if (actions[key]) actions[key]();
    }

    function focusCell(row: number, col: number) {
        const input = document.querySelector(
            `input[data-row="${row}"][data-col="${col}"]`
        ) as HTMLInputElement;
        if (input && gameState.cells[row]?.[col]?.isEditable) {
            input.focus();
            selectedCell = { row, col };
        }
    }

    function selectCell(row: number, col: number) {
        selectedCell = { row, col };
        const input = document.querySelector(
            `input[data-row="${row}"][data-col="${col}"]`
        ) as HTMLInputElement;
        if (input) input.focus();
    }

    function handleClueClick(clueNumber: number) {
        gameEngine.selectClue(clueNumber);
        selectedClueNumber = selectedClueNumber === clueNumber ? undefined : clueNumber;

        const clue = gameState.clues.find((c: Clue) => c.number === clueNumber);
        if (clue && clue.cells.length > 0) {
            const firstCell = clue.cells[0];
            focusCell(firstCell.row, firstCell.col);
        }
    }

    function fillWord() {
        if (selectedClueNumber) gameEngine.fillWord(selectedClueNumber);
    }

    function clearWord() {
        if (selectedClueNumber) gameEngine.clearWord(selectedClueNumber);
    }

    function clearAll() {
        if (confirm('Clear all cells?')) gameEngine.clearAll();
    }

    function undo() {
        gameEngine.undo();
    }

    function getCellClass(cell: Cell): string {
        if (cell.isBlack) return 'cell-black';
        if (!cell.isEditable) return 'cell-clue';

        let classes = 'cell-input';
        if (cell.state === 'correct') classes += ' correct';
        if (cell.state === 'incorrect') classes += ' incorrect';
        if (selectedCell?.row === cell.row && selectedCell?.col === cell.col)
            classes += ' selected';

        return classes;
    }

    function getRelatedCells(row: number, col: number): string {
        if (!selectedCell || (selectedCell.row !== row && selectedCell.col !== col))
            return '';
        return 'related-cell';
    }

    async function nextPhase() {
        const nextId = gameEngine.getNextPhaseId();
        if (nextId) {
            // Navega para a nova URL. O bloco $: lá em cima cuidará do resto.
            await goto(`/play/${nextId}`);
        } else {
            await goto('/completed');
        }
    }

    // ========================================================================
    // COMPUTED
    // ========================================================================

    $: acrossClues = gameState?.clues?.filter((c: Clue) => c.direction === 'across') || [];
    $: downClues = gameState?.clues?.filter((c: Clue) => c.direction === 'down') || [];
    $: totalEditableCells = gameState?.cells?.flat().filter((cell: Cell) => cell.isEditable).length || 0;
    $: progress = totalEditableCells > 0
        ? Math.round((gameState.stats.correctCells / totalEditableCells) * 100)
        : 0;
</script>

<svelte:head>
    <title>Phase {data.phaseId} - CrossWords Daily</title>
</svelte:head>

<div class="game-container">
    <header class="game-header">
        <div class="header-left">
            <a href="/" class="back-btn" title="Back to Home">
                <i class="fa-solid fa-arrow-left"></i>
            </a>
            <h1>Phase {data.phaseId}</h1>
        </div>

        <div class="header-center">
            <div class="progress-bar">
                <div class="progress-fill" style="width: {progress}%"></div>
            </div>
            <span class="progress-text">{progress}% Complete</span>
        </div>

        <div class="header-right">
            <button class="btn-icon" on:click={undo} disabled={!canUndo} title="Undo">
                <i class="fa-solid fa-rotate-left"></i>
            </button>
            <button class="btn-icon" on:click={clearAll} title="Clear All">
                <i class="fa-solid fa-eraser"></i>
            </button>
        </div>
    </header>

    <main class="game-main">
        <aside class="clues-sidebar">
            <div class="clues-container">
                <div class="clue-section">
                    <h3 class="clue-title">ACROSS</h3>
                    <div class="clues-list">
                        {#each acrossClues as clue}
                            <div
                                class="clue-item {selectedClueNumber === clue.number ? 'selected' : ''}"
                                on:click={() => handleClueClick(clue.number)}
                                role="button"
                                tabindex="0"
                                on:keydown={(e) => e.key === 'Enter' && handleClueClick(clue.number)}
                            >
                                <span class="clue-num">{clue.number}</span>
                                <span class="clue-text">{clue.text}</span>
                                <span class="clue-len">({clue.length})</span>
                            </div>
                        {/each}
                    </div>
                </div>

                <div class="clue-section">
                    <h3 class="clue-title">DOWN</h3>
                    <div class="clues-list">
                        {#each downClues as clue}
                            <div
                                class="clue-item {selectedClueNumber === clue.number ? 'selected' : ''}"
                                on:click={() => handleClueClick(clue.number)}
                                role="button"
                                tabindex="0"
                                on:keydown={(e) => e.key === 'Enter' && handleClueClick(clue.number)}
                            >
                                <span class="clue-num">{clue.number}</span>
                                <span class="clue-text">{clue.text}</span>
                                <span class="clue-len">({clue.length})</span>
                            </div>
                        {/each}
                    </div>
                </div>
            </div>

            <div class="clues-actions">
                {#if selectedClueNumber}
                    <button class="btn btn-fill" on:click={fillWord}>
                        <i class="fa-solid fa-lightbulb"></i> Fill Word
                    </button>
                    <button class="btn btn-clear" on:click={clearWord}>
                        <i class="fa-solid fa-trash"></i> Clear Word
                    </button>
                {/if}
            </div>

            <div class="stats-panel">
                <div class="stat">
                    <span class="stat-label">Correct</span>
                    <span class="stat-value">{gameState?.stats?.correctCells || 0}</span>
                </div>
                <div class="stat">
                    <span class="stat-label">Words</span>
                    <span class="stat-value">
                        {(gameState?.stats?.acrossWordsCompleted || 0) + (gameState?.stats?.downWordsCompleted || 0)}
                    </span>
                </div>
                <div class="stat">
                    <span class="stat-label">Hints</span>
                    <span class="stat-value">{gameState?.stats?.hints || 0}</span>
                </div>
            </div>
        </aside>

        <section class="game-grid-section">
            {#if gameState?.won}
                <div class="win-overlay">
                    <div class="win-message">
                        <i class="fa-solid fa-trophy"></i>
                        <h2>Phase Complete!</h2>
                        <p>Excellent work!</p>
                        {#if gameEngine.hasNextPhase()}
                            <button class="btn btn-primary" on:click={nextPhase}>
                                Next Phase <i class="fa-solid fa-arrow-right"></i>
                            </button>
                        {:else}
                            <button class="btn btn-primary" on:click={() => goto('/')}>
                                Back Home <i class="fa-solid fa-home"></i>
                            </button>
                        {/if}
                    </div>
                </div>
            {/if}

            <div class="grid-wrapper">
                <table class="crossword-grid">
                    <tbody>
                        {#each gameState?.cells || [] as row, rowIdx}
                            <tr>
                                {#each row as cell, colIdx}
                                    {#if cell.isBlack}
                                        <td class="cell-black"></td>
                                    {:else if cell.isEditable}
                                        <td
                                            class="{getCellClass(cell)} {getRelatedCells(rowIdx, colIdx)}"
                                            on:click={() => selectCell(rowIdx, colIdx)}
                                        >
                                            {#if cell.clueNumber}
                                                <span class="clue-number-label">{cell.clueNumber}</span>
                                            {/if}
                                            <input
                                                type="text"
                                                maxlength="1"
                                                value={cell.userInput || ''}
                                                on:input={(e) => handleCellInput(rowIdx, colIdx, e)}
                                                on:keydown={(e) => handleKeyDown(rowIdx, colIdx, e)}
                                                on:focus={() => selectedCell = { row: rowIdx, col: colIdx }}
                                                data-row={rowIdx}
                                                data-col={colIdx}
                                                class="cell-input-field"
                                            />
                                        </td>
                                    {:else}
                                        <td class="cell-clue {getRelatedCells(rowIdx, colIdx)}">
                                            {#if cell.clueNumber}
                                                <span class="clue-number">{cell.clueNumber}</span>
                                            {/if}
                                        </td>
                                    {/if}
                                {/each}
                            </tr>
                        {/each}
                    </tbody>
                </table>
            </div>

        </section>
    </main>
</div>