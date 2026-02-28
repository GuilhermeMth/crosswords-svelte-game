<script lang="ts">
	import { onMount } from 'svelte';
	import '../styles/home.css';

	let scrollProgress = 0;

	onMount(() => {
		const handleScroll = () => {
			const scrollTop = window.scrollY;
			const docHeight = document.documentElement.scrollHeight - window.innerHeight;
			scrollProgress = (scrollTop / docHeight) * 100;
		};

		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	});
</script>

<svelte:head>
	<title>CrossWords Daily - Jogo de Palavras Cruzadas</title>
	<meta name="description" content="Jogue palavras cruzadas educativas e desafiantes" />
</svelte:head>

<div class="scroll-progress" style="width: {scrollProgress}%"></div>

<header class="newspaper-masthead">
	<div class="masthead-content">
		<h1 class="main-title">CROSSWORDS DAILY</h1>
		<p class="subtitle">Educational Word Puzzle Game</p>
		<p class="tagline">Learning Made Fun</p>
	</div>
	<div class="masthead-decoration"></div>
</header>

<main class="home-container">
	<!-- Seção Hero -->
	<section class="hero-section">
		   <div class="hero-cta">
			   <a href="/play/1" class="btn btn-primary btn-large">
				   <i class="fa-solid fa-play"></i>
				   Start Playing
			   </a>
			   <a href="/howtoplay" class="btn btn-secondary btn-large">
				   <i class="fa-solid fa-graduation-cap"></i>
				   How to Play
			   </a>
			   <a href="/about" class="btn btn-secondary btn-large btn-about">
				   <i class="fa-solid fa-circle-info"></i>
				   About
			   </a>
		   </div>
	</section>

	<!-- Seção Estatísticas -->
	<section class="stats-section">
		<div class="stat-card">
			<div class="stat-icon">
				<i class="fa-solid fa-puzzle-piece"></i>
			</div>
			<h3>5 Phases</h3>
			<p>From easy to expert difficulty levels</p>
		</div>

		<div class="stat-card">
			<div class="stat-icon">
				<i class="fa-solid fa-network-wired"></i>
			</div>
			<h3>Tech Topics</h3>
			<p>Learn networking, programming & security</p>
		</div>

		<div class="stat-card">
			<div class="stat-icon">
				<i class="fa-solid fa-chart-line"></i>
			</div>
			<h3>Track Progress</h3>
			<p>Monitor your improvement over time</p>
		</div>

		<div class="stat-card">
			<div class="stat-icon">
				<i class="fa-solid fa-brain"></i>
			</div>
			<h3>Cognitive Fun</h3>
			<p>Enhance vocabulary and logic skills</p>
		</div>
	</section>

	<!-- Seção Fases -->
	<section class="phases-section">
		<h2 class="section-title">Choose Your Challenge</h2>
		<div class="phases-grid">
			<div class="phase-card phase-1">
				<div class="phase-header">
					<h3>Phase 1</h3>
					<span class="difficulty easy">Easy</span>
				</div>
				<p class="phase-theme">Teachers & School</p>
				<p class="phase-description">Perfect for beginners. Start your crossword journey here.</p>
				<a href="/play/1" class="phase-link">Play Phase 1</a>
			</div>

			<div class="phase-card phase-2">
				<div class="phase-header">
					<h3>Phase 2</h3>
					<span class="difficulty medium">Medium</span>
				</div>
				<p class="phase-theme">Computer Networks</p>
				<p class="phase-description">Explore networking concepts and technologies.</p>
				<a href="/play/2" class="phase-link">Play Phase 2</a>
			</div>

			<div class="phase-card phase-3">
				<div class="phase-header">
					<h3>Phase 3</h3>
					<span class="difficulty medium">Medium</span>
				</div>
				<p class="phase-theme">Programming Concepts</p>
				<p class="phase-description">Test your knowledge of programming structures.</p>
				<a href="/play/3" class="phase-link">Play Phase 3</a>
			</div>

			<div class="phase-card phase-4">
				<div class="phase-header">
					<h3>Phase 4</h3>
					<span class="difficulty hard">Hard</span>
				</div>
				<p class="phase-theme">Network Infrastructure</p>
				<p class="phase-description">Advanced networking concepts await.</p>
				<a href="/play/4" class="phase-link">Play Phase 4</a>
			</div>

			<div class="phase-card phase-5">
				<div class="phase-header">
					<h3>Phase 5</h3>
					<span class="difficulty hard">Hard</span>
				</div>
				<p class="phase-theme">DevOps & Security</p>
				<p class="phase-description">Master the most challenging puzzles.</p>
				<a href="/play/5" class="phase-link">Play Phase 5</a>
			</div>
		</div>
	</section>

	<!-- Seção How it Works -->
	<section class="how-it-works">
		<h2 class="section-title">How It Works</h2>
		<div class="steps">
			<div class="step">
				<div class="step-number">1</div>
				<h3>Read the Clue</h3>
				<p>Each numbered clue corresponds to a word in the grid.</p>
			</div>
			<div class="step">
				<div class="step-number">2</div>
				<h3>Fill in the Grid</h3>
				<p>Type letters into the grid to match the clues.</p>
			</div>
			<div class="step">
				<div class="step-number">3</div>
				<h3>Get Instant Feedback</h3>
				<p>Cells turn green when correct, red when incorrect.</p>
			</div>
			<div class="step">
				<div class="step-number">4</div>
				<h3>Complete the Puzzle</h3>
				<p>Advance to the next phase when done!</p>
			</div>
		</div>
	</section>
</main>

<footer class="newspaper-footer">
	<div class="footer-content">
		<p>&copy; 2024 CrossWords Daily. Educational Gaming.</p>
		<div class="footer-links">
			<a href="/about">About</a>
			<a href="/howtoplay">How to Play</a>
		</div>
	</div>
</footer>