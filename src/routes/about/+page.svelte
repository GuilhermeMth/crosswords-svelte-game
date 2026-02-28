<script lang="ts">
import '../../styles/about.css';
import Fa from 'svelte-fa';
import { faSvelte } from '@fortawesome/free-brands-svg-icons';
// Dados dos desenvolvedores
const devs = [
  {
    nome: 'Caio Vinícius',
    email: 'cvsn@discente.ifpe.edu.br',
    github: 'https://github.com/Vini1227',
    foto: '/assets/devs/Caio.jpg'
  },
  {
    nome: 'Guilherme',
    email: 'gmfs1@discente.ifpe.edu.br',
    github: 'https://github.com/GuilhermeMth',
    foto: '/assets/devs/Guilherme.jpg'
  },
  {
    nome: 'João Manoel',
    email: 'jmlcr@discente.ifpe.edu.br',
    github: 'https://github.com/JoaoManoel01',
    foto: '/assets/devs/Joao.jpg'
  },
  {
    nome: 'Kauã José',
    email: 'kjfm@discente.ifpe.edu.br',
    github: 'https://github.com/kaua17742',
    foto: '/assets/devs/Kaua.jpg'
  },
  {
    nome: 'Ryon Xavier',
    email: 'rxl@discente.ifpe.edu.br',
    github: 'https://github.com/Ryonxl',
    foto: '/assets/devs/Ryon.jpg'
  }
];

const techs = [
  {
    nome: 'SvelteKit',
    descricao: 'Framework moderno para aplicações web rápidas e reativas.',
    icone: faSvelte,
    link: 'https://kit.svelte.dev/',
    isFa: true
  },
  {
    nome: 'TypeScript',
    descricao: 'Superset do JavaScript que adiciona tipagem estática.',
    icone: 'fa-brands fa-js',
    link: 'https://www.typescriptlang.org/'
  },
  {
    nome: 'Vite',
    descricao: 'Ferramenta de build ultrarrápida para projetos web modernos.',
    icone: 'fa-solid fa-bolt',
    link: 'https://vitejs.dev/'
  },
  {
    nome: 'CSS3',
    descricao: 'Folhas de estilo para design responsivo e moderno.',
    icone: 'fa-brands fa-css3-alt',
    link: 'https://developer.mozilla.org/docs/Web/CSS'
  }
];
</script>

<svelte:head>
  <title>About - CrossWords Daily</title>
  <meta name="description" content="Sobre os desenvolvedores e tecnologias do projeto CrossWords Daily" />
</svelte:head>

<div class="about-container">
  <h1 class="section-title">Sobre os Desenvolvedores</h1>
  <div class="devs-grid">
    <!-- Primeira linha: dev1, dev3, dev5 -->
    <div class="devs-row">
      <div class="dev-card dev1">
        <img src={devs[0].foto} alt={devs[0].nome} class="dev-photo" />
        <h3>{devs[0].nome}</h3>
        <p>{devs[0].email}</p>
        <a href={devs[0].github} target="_blank" rel="noopener" class="github-link">
          <i class="fa-brands fa-github"></i> GitHub
        </a>
      </div>
      <div class="dev-card dev3">
        <img src={devs[2].foto} alt={devs[2].nome} class="dev-photo" />
        <h3>{devs[2].nome}</h3>
        <p>{devs[2].email}</p>
        <a href={devs[2].github} target="_blank" rel="noopener" class="github-link">
          <i class="fa-brands fa-github"></i> GitHub
        </a>
      </div>
      <div class="dev-card dev5">
        <img src={devs[4].foto} alt={devs[4].nome} class="dev-photo" />
        <h3>{devs[4].nome}</h3>
        <p>{devs[4].email}</p>
        <a href={devs[4].github} target="_blank" rel="noopener" class="github-link">
          <i class="fa-brands fa-github"></i> GitHub
        </a>
      </div>
    </div>
    <!-- Segunda linha: dev2, dev4 -->
    <div class="devs-row">
      <div class="dev-card dev2">
        <img src={devs[1].foto} alt={devs[1].nome} class="dev-photo" />
        <h3>{devs[1].nome}</h3>
        <p>{devs[1].email}</p>
        <a href={devs[1].github} target="_blank" rel="noopener" class="github-link">
          <i class="fa-brands fa-github"></i> GitHub
        </a>
      </div>
      <div class="dev-card dev4">
        <img src={devs[3].foto} alt={devs[3].nome} class="dev-photo" />
        <h3>{devs[3].nome}</h3>
        <p>{devs[3].email}</p>
        <a href={devs[3].github} target="_blank" rel="noopener" class="github-link">
          <i class="fa-brands fa-github"></i> GitHub
        </a>
      </div>
    </div>
  </div>

  <h2 class="section-title">Tecnologias Utilizadas</h2>
  <div class="techs-grid">
    {#each techs as tech}
      <div class="tech-card">
        {#if tech.isFa}
          <Fa icon={tech.icone} class="tech-icon" style="color: #111; width:2.5rem; height:2.5rem;" />
        {:else}
          <i class={tech.icone + ' tech-icon'}></i>
        {/if}
        <h3>{tech.nome}</h3>
        <p>{tech.descricao}</p>
        <a href={tech.link} target="_blank" rel="noopener" class="tech-link">
          Saiba mais
        </a>
      </div>
    {/each}
  </div>
  <div style="display: flex; justify-content: center; margin-top: 3rem;">
    <a href="/" class="btn btn-secondary btn-large btn-back-home">
      <i class="fa-solid fa-arrow-left"></i>
      <span>Voltar para Home</span>
    </a>
  </div>
</div>
