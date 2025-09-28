<script lang="ts">
  import '../app.css';
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import { fade } from 'svelte/transition';

  let mounted = false;

  onMount(() => {
    mounted = true;
  });
</script>

<svelte:head>
  <title>
    {$page.route.id === '/' ? 'Sitemap Galaxy Demo - MetaWorld' : `${$page.route.id} - Sitemap Galaxy Demo`}
  </title>
</svelte:head>

{#if mounted}
  <div class="min-h-screen flex flex-col" transition:fade={{ duration: 500 }}>
    <!-- Cosmic background stars -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none">
      {#each Array(50) as _, i}
        <div
          class="absolute w-1 h-1 bg-white rounded-full animate-pulse"
          style="
            left: {Math.random() * 100}%;
            top: {Math.random() * 100}%;
            animation-delay: {Math.random() * 3}s;
            opacity: {0.3 + Math.random() * 0.7};
          "
        />
      {/each}
    </div>

    <!-- Header Navigation -->
    <header class="relative z-10 glass-morphism border-b border-white/10">
      <nav class="container mx-auto px-6 py-4">
        <div class="flex items-center justify-between">
          <a href="/" class="flex items-center space-x-3 group">
            <div class="w-8 h-8 cosmic-gradient rounded-full flex items-center justify-center">
              <span class="text-white font-bold text-sm">🌌</span>
            </div>
            <span class="text-xl font-bold text-cosmic group-hover:text-white transition-colors">
              Sitemap Galaxy
            </span>
          </a>

          <div class="flex items-center space-x-6">
            <a
              href="/"
              class="text-gray-300 hover:text-white transition-colors font-medium"
              class:text-white={$page.route.id === '/'}
            >
              Demo
            </a>
            <a
              href="/about"
              class="text-gray-300 hover:text-white transition-colors font-medium"
              class:text-white={$page.route.id === '/about'}
            >
              About
            </a>
            <a
              href="https://github.com/metaworld/sitemap-galaxy"
              target="_blank"
              rel="noopener noreferrer"
              class="cosmic-button text-sm"
            >
              View on GitHub
            </a>
          </div>
        </div>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="flex-1 relative z-10">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="relative z-10 glass-morphism border-t border-white/10 mt-12">
      <div class="container mx-auto px-6 py-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 class="text-lg font-semibold mb-4 text-cosmic">MetaWorld</h3>
            <p class="text-gray-400 text-sm">
              Transforming the web into a navigable universe of human creativity and connection.
            </p>
          </div>

          <div>
            <h3 class="text-lg font-semibold mb-4">Philosophy</h3>
            <ul class="space-y-2 text-sm text-gray-400">
              <li>• Creativity over optimization</li>
              <li>• Ethics over engagement</li>
              <li>• Meaning over metrics</li>
              <li>• Peace over attention</li>
            </ul>
          </div>

          <div>
            <h3 class="text-lg font-semibold mb-4">Soul ID Dimensions</h3>
            <div class="space-y-2 text-sm">
              <div class="flex items-center space-x-2">
                <div class="w-3 h-3 bg-soul-creativity rounded-full"></div>
                <span class="text-gray-400">Creativity & Originality</span>
              </div>
              <div class="flex items-center space-x-2">
                <div class="w-3 h-3 bg-soul-ethics rounded-full"></div>
                <span class="text-gray-400">Ethics & Transparency</span>
              </div>
              <div class="flex items-center space-x-2">
                <div class="w-3 h-3 bg-soul-richness rounded-full"></div>
                <span class="text-gray-400">Content Richness</span>
              </div>
              <div class="flex items-center space-x-2">
                <div class="w-3 h-3 bg-soul-soulful rounded-full"></div>
                <span class="text-gray-400">Soulful Experience</span>
              </div>
            </div>
          </div>
        </div>

        <div class="border-t border-white/10 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© 2024 MetaWorld. Building a more beautiful digital universe, together.</p>
        </div>
      </div>
    </footer>
  </div>
{/if}