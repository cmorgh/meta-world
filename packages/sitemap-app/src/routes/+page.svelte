<script lang="ts">
  import { onMount } from 'svelte';
  import { fade, fly } from 'svelte/transition';
  import { spring } from 'svelte/motion';
  import { Galaxy3DViewer } from '@sitemap/viewer-3d';
  import type { SitemapData } from '@sitemap/crawler';
  import { Globe, Sparkles, Zap, Heart } from 'lucide-svelte';

  // State
  let url = '';
  let loading = false;
  let error = '';
  let galaxyData: SitemapData | null = null;
  let showGalaxy = false;
  let mounted = false;

  // Animation springs
  const heroScale = spring(0.9, { stiffness: 0.1, damping: 0.8 });

  onMount(() => {
    mounted = true;
    heroScale.set(1);
  });

  async function generateGalaxy() {
    if (!url.trim()) {
      error = 'Please enter a valid URL';
      return;
    }

    loading = true;
    error = '';

    try {
      const response = await fetch('/api/crawl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: url.trim() })
      });

      const result = await response.json();

      if (result.success) {
        galaxyData = result.data;
        showGalaxy = true;
      } else {
        error = result.error || 'Failed to generate galaxy';
      }
    } catch (err) {
      error = 'Network error occurred. Please try again.';
      console.error('Crawl error:', err);
    } finally {
      loading = false;
    }
  }

  function handleNodeClick(node: any) {
    window.open(node.url, '_blank');
  }

  function resetDemo() {
    showGalaxy = false;
    galaxyData = null;
    url = '';
    error = '';
  }

  function handleKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      generateGalaxy();
    }
  }

  // Example URLs for demonstration
  const exampleUrls = [
    'https://example.com',
    'https://developer.mozilla.org',
    'https://svelte.dev',
    'https://threejs.org'
  ];
</script>

{#if mounted}
  <div class="relative">
    {#if !showGalaxy}
      <!-- Hero Section -->
      <section class="container mx-auto px-6 py-20">
        <div
          class="text-center max-w-4xl mx-auto"
          style="transform: scale({$heroScale})"
          transition:fade={{ duration: 800 }}
        >
          <!-- Hero Title -->
          <h1 class="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            Transform Websites into
            <span class="text-cosmic block">Cosmic Galaxies</span>
          </h1>

          <p class="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed">
            Explore the <strong class="text-white">humanistic web</strong> where creativity, ethics,
            and soulful experiences shine as bright stars in an infinite digital universe.
          </p>

          <!-- Input Section -->
          <div class="floating-card max-w-2xl mx-auto mb-16">
            <div class="space-y-6">
              <div>
                <label for="url-input" class="block text-lg font-medium mb-3 text-left">
                  Enter a website URL to explore as a galaxy
                </label>
                <div class="flex flex-col sm:flex-row gap-4">
                  <input
                    id="url-input"
                    type="url"
                    bind:value={url}
                    on:keypress={handleKeyPress}
                    placeholder="https://example.com"
                    class="cosmic-input flex-1 text-lg"
                    disabled={loading}
                  />
                  <button
                    on:click={generateGalaxy}
                    disabled={loading || !url.trim()}
                    class="cosmic-button text-lg px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {#if loading}
                      <span class="animate-spin inline-block">🌌</span>
                      Generating...
                    {:else}
                      <Globe class="inline w-5 h-5 mr-2" />
                      Create Galaxy
                    {/if}
                  </button>
                </div>
              </div>

              {#if error}
                <div class="text-red-400 text-left p-4 bg-red-900/20 rounded-lg border border-red-500/30" transition:fly={{ y: 20 }}>
                  ⚠️ {error}
                </div>
              {/if}

              <!-- Example URLs -->
              <div class="text-left">
                <p class="text-sm text-gray-400 mb-2">Try these examples:</p>
                <div class="flex flex-wrap gap-2">
                  {#each exampleUrls as exampleUrl}
                    <button
                      on:click={() => url = exampleUrl}
                      class="text-xs px-3 py-1 bg-gray-700/50 hover:bg-gray-600/50 rounded-full transition-colors"
                      disabled={loading}
                    >
                      {exampleUrl.replace('https://', '')}
                    </button>
                  {/each}
                </div>
              </div>
            </div>
          </div>

          <!-- Features Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div class="floating-card text-center" style="animation-delay: 0.2s">
              <div class="w-12 h-12 cosmic-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles class="w-6 h-6 text-white" />
              </div>
              <h3 class="text-lg font-semibold mb-2">Soul ID Analysis</h3>
              <p class="text-gray-400 text-sm">
                AI-powered assessment of creativity, ethics, richness, and soulful UX
              </p>
            </div>

            <div class="floating-card text-center" style="animation-delay: 0.4s">
              <div class="w-12 h-12 cosmic-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe class="w-6 h-6 text-white" />
              </div>
              <h3 class="text-lg font-semibold mb-2">3D Visualization</h3>
              <p class="text-gray-400 text-sm">
                Navigate through websites as immersive cosmic structures
              </p>
            </div>

            <div class="floating-card text-center" style="animation-delay: 0.6s">
              <div class="w-12 h-12 cosmic-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap class="w-6 h-6 text-white" />
              </div>
              <h3 class="text-lg font-semibold mb-2">Live Connections</h3>
              <p class="text-gray-400 text-sm">
                See how pages connect through flowing energy streams
              </p>
            </div>

            <div class="floating-card text-center" style="animation-delay: 0.8s">
              <div class="w-12 h-12 cosmic-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart class="w-6 h-6 text-white" />
              </div>
              <h3 class="text-lg font-semibold mb-2">Humanistic Web</h3>
              <p class="text-gray-400 text-sm">
                Beyond metrics - see the soul and creativity in digital spaces
              </p>
            </div>
          </div>

          <!-- Philosophy Quote -->
          <div class="floating-card text-center max-w-3xl mx-auto">
            <blockquote class="text-lg italic text-gray-300 leading-relaxed">
              "We are not building just another visualization tool. We are creating a new way to perceive
              the web - one that values <span class="text-cosmic font-semibold">human creativity</span>,
              <span class="text-cosmic font-semibold">ethical design</span>, and
              <span class="text-cosmic font-semibold">soulful experiences</span> over pure algorithmic optimization."
            </blockquote>
            <cite class="block mt-4 text-gray-400">— The MetaWorld Philosophy</cite>
          </div>
        </div>
      </section>

    {:else}
      <!-- Galaxy Viewer Section -->
      <section class="relative">
        <!-- Controls Bar -->
        <div class="absolute top-4 left-4 right-4 z-20 flex justify-between items-center">
          <div class="glass-morphism rounded-lg px-4 py-2">
            <span class="text-sm text-gray-300">
              🌌 Galaxy: <span class="text-white font-medium">{url}</span>
            </span>
          </div>

          <div class="flex gap-2">
            <button
              on:click={resetDemo}
              class="glass-morphism rounded-lg px-4 py-2 text-sm hover:bg-white/20 transition-colors"
            >
              ← Back to Demo
            </button>
            <button
              on:click={() => window.open(url, '_blank')}
              class="cosmic-button text-sm"
            >
              Visit Original Site
            </button>
          </div>
        </div>

        <!-- 3D Galaxy Viewer -->
        <div class="h-screen w-full">
          {#if galaxyData}
            <Galaxy3DViewer
              data={galaxyData}
              onNodeClick={handleNodeClick}
              backgroundColor="#0a0a0f"
              cameraPosition={[50, 50, 50]}
            />
          {/if}
        </div>

        <!-- Legend -->
        <div class="absolute bottom-4 left-4 glass-morphism rounded-lg p-4 max-w-sm">
          <h3 class="text-sm font-semibold mb-2">Navigation</h3>
          <ul class="text-xs text-gray-300 space-y-1">
            <li>• <strong>Click & Drag:</strong> Rotate view</li>
            <li>• <strong>Scroll:</strong> Zoom in/out</li>
            <li>• <strong>Click Frame:</strong> Visit page</li>
            <li>• <strong>Hover:</strong> See Soul ID glow</li>
          </ul>
        </div>
      </section>
    {/if}
  </div>
{/if}