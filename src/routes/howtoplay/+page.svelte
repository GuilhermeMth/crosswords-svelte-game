<script lang="ts">
	import '../../styles/howtoplay.css';
</script>

<svelte:head>
	<title>How to Play - CrossWords Daily</title>
	<meta name="description" content="Learn how to play CrossWords Daily" />
</svelte:head>

<header class="page-header">
	<h1>How to Play CrossWords Daily</h1>
	<p>Master the art of solving crossword puzzles</p>
</header>

<main class="how-to-play-container">
	<!-- Básico -->
	<section class="instructions-section">
		<h2 class="section-header">The Basics</h2>

		<div class="instruction-card">
			<div class="instruction-number">1</div>
			<div class="instruction-content">
				<h3>Understanding the Grid</h3>
				<p>
					The crossword grid consists of white squares (for letters) and black squares (blocked
					areas). Each white square can contain one letter. Numbers in the top-left corner of white
					squares indicate the start of a clue.
				</p>
			</div>
		</div>

		<div class="instruction-card">
			<div class="instruction-number">2</div>
			<div class="instruction-content">
				<h3>Reading the Clues</h3>
				<p>
					Clues are organized into two directions: ACROSS (horizontal) and DOWN (vertical). Each clue
					has a number that corresponds to the starting position in the grid. The number in parentheses
					shows how many letters the answer contains.
				</p>
			</div>
		</div>

		<div class="instruction-card">
			<div class="instruction-number">3</div>
			<div class="instruction-content">
				<h3>Filling in Answers</h3>
				<p>
					Click on any white square to start typing. Each letter will be placed in the selected square.
					When you move to the next square, the game will automatically advance. Use arrow keys to
					navigate between squares.
				</p>
			</div>
		</div>

		<div class="instruction-card">
			<div class="instruction-number">4</div>
			<div class="instruction-content">
				<h3>Getting Feedback</h3>
				<p>
					As you type, cells will change color instantly: GREEN means your answer is correct, RED means
					it's incorrect. EMPTY means you haven't filled that cell yet.
				</p>
			</div>
		</div>
	</section>

	<!-- Dicas -->
	<section class="tips-section">
		<h2 class="section-header">Pro Tips</h2>

		<div class="tips-grid">
			<div class="tip-card">
				<i class="fa-solid fa-keyboard"></i>
				<h3>Keyboard Shortcuts</h3>
				<ul>
					<li><kbd>Arrow Keys</kbd> - Navigate between cells</li>
					<li><kbd>Backspace</kbd> - Delete and move back</li>
					<li><kbd>Tab</kbd> - Move to next cell</li>
					<li><kbd>Ctrl+Z</kbd> - Undo last move</li>
				</ul>
			</div>

			<div class="tip-card">
				<i class="fa-solid fa-lightbulb"></i>
				<h3>Use Hints Wisely</h3>
				<p>
					When stuck on a clue, click "Fill Word" to automatically complete the entire word. Use hints
					strategically to help you progress through challenging sections.
				</p>
			</div>

			<div class="tip-card">
				<i class="fa-solid fa-brain"></i>
				<h3>Strategy Tips</h3>
				<ul>
					<li>Start with clues you know well</li>
					<li>Look for crossing letters to verify answers</li>
					<li>Work on shorter words first</li>
					<li>Use intersections to solve longer words</li>
				</ul>
			</div>

			<div class="tip-card">
				<i class="fa-solid fa-arrows"></i>
				<h3>Navigation</h3>
				<p>
					You can click directly on any cell to select it. The selected cell will be highlighted, and
					related cells in the same word will also be highlighted to help you.
				</p>
			</div>
		</div>
	</section>

	<!-- Dificuldades -->
	<section class="difficulty-section">
		<h2 class="section-header">Difficulty Levels</h2>

		<div class="difficulty-cards">
			<div class="difficulty-card easy">
				<h3>Easy</h3>
				<p>Perfect for beginners with common words and straightforward clues.</p>
				<p class="example">Example: "Opposite of yes" → NO</p>
			</div>

			<div class="difficulty-card medium">
				<h3>Medium</h3>
				<p>More challenging clues requiring some vocabulary knowledge.</p>
				<p class="example">Example: "Computer network protocol" → TCP</p>
			</div>

			<div class="difficulty-card hard">
				<h3>Hard</h3>
				<p>Expert level with tricky clues and specialized terminology.</p>
				<p class="example">Example: "Seven-layer network model" → OSI</p>
			</div>
		</div>
	</section>

	<!-- FAQ -->
	<section class="faq-section">
		<h2 class="section-header">Frequently Asked Questions</h2>

		<div class="faq-list">
			<details class="faq-item">
				<summary>
					<strong>Q: Can I undo my moves?</strong>
				</summary>
				<p>
					A: Yes! Use the Undo button or press Ctrl+Z on your keyboard to take back your last move.
					You can undo multiple moves in sequence.
				</p>
			</details>

			<details class="faq-item">
				<summary>
					<strong>Q: What happens if I get an answer wrong?</strong>
				</summary>
				<p>
					A: Cells will turn red to indicate an incorrect answer. You can clear it and try again. Use
					hints if you're stuck.
				</p>
			</details>

			<details class="faq-item">
				<summary>
					<strong>Q: Can I play on mobile?</strong>
				</summary>
				<p>
					A: Absolutely! CrossWords Daily is fully responsive and works perfectly on smartphones and
					tablets.
				</p>
			</details>

			<details class="faq-item">
				<summary>
					<strong>Q: How do I clear a word?</strong>
				</summary>
				<p>
					A: Select the clue and click "Clear Word" to remove all letters from that word. Use "Clear
					All" to start over completely.
				</p>
			</details>

			<details class="faq-item">
				<summary>
					<strong>Q: What are the 5 phases?</strong>
				</summary>
				<p>
					A: Phase 1 (Easy - Teachers), Phase 2 (Medium - Networks), Phase 3 (Medium - Programming),
					Phase 4 (Hard - Infrastructure), Phase 5 (Hard - DevOps & Security).
				</p>
			</details>

			<details class="faq-item">
				<summary>
					<strong>Q: Do I need to complete phases in order?</strong>
				</summary>
				<p>
					A: No, you can jump to any phase from the home screen. However, we recommend progressing
					sequentially for a better learning experience.
				</p>
			</details>
		</div>
	</section>

	<!-- CTA -->
	<section class="cta-section">
		<h2>Ready to Play?</h2>
		<p>Start your crossword adventure now!</p>
		<a href="/play/1" class="btn btn-primary btn-large">
			<i class="fa-solid fa-play"></i>
			Play Phase 1
		</a>
	</section>
</main>

<footer class="page-footer">
	<p>&copy; 2024 CrossWords Daily. All rights reserved.</p>
</footer>

<style>
	.section-header {
		font-size: 2rem;
		color: var(--text-dark);
		margin: 2rem 0 1.5rem;
		text-align: center;
		border-bottom: 3px solid var(--accent);
		padding-bottom: 1rem;
	}
</style>