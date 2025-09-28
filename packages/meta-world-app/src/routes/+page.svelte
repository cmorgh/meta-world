<script lang="ts">
  import { onMount } from 'svelte';
  import { fade, fly } from 'svelte/transition';
  import { spring } from 'svelte/motion';
  import { Galaxy3DViewer } from '@sitemap/viewer-3d';
  import type { GalaxyProfile } from '$types/governance';
  import { Search, Plus, Star, Users, TrendingUp } from 'lucide-svelte';

  // State
  let galaxies: GalaxyProfile[] = [];
  let filteredGalaxies: GalaxyProfile[] = [];
  let searchQuery = '';
  let loading = true;
  let error = '';
  let mounted = false;
  let selectedGalaxy: GalaxyProfile | null = null;
  let showUniverse = false;
  let viewMode: 'grid' | 'universe' = 'grid';

  // Statistics
  let stats = {
    totalGalaxies: 0,
    pendingSubmissions: 0,
    activeCouncilMembers: 0
  };

  // Animation spring
  const heroScale = spring(0.9, { stiffness: 0.1, damping: 0.8 });

  onMount(async () => {
    mounted = true;
    heroScale.set(1);
    await loadGalaxies();
    await loadStats();
  });

  async function loadGalaxies() {
    try {
      loading = true;
      const response = await fetch('/api/galaxies');
      if (response.ok) {
        const data = await response.json();
        galaxies = data.galaxies || [];
        filteredGalaxies = galaxies;
      } else {
        error = 'Failed to load galaxies';
      }
    } catch (err) {
      error = 'Network error loading galaxies';
    } finally {
      loading = false;
    }
  }

  async function loadStats() {
    try {
      const response = await fetch('/api/governance/stats');
      if (response.ok) {
        stats = await response.json();
      }
    } catch (err) {
      console.error('Failed to load stats:', err);
    }
  }

  function handleSearch() {
    if (!searchQuery.trim()) {
      filteredGalaxies = galaxies;
    } else {
      const query = searchQuery.toLowerCase();
      filteredGalaxies = galaxies.filter(galaxy =>
        galaxy.domain.toLowerCase().includes(query) ||
        galaxy.title.toLowerCase().includes(query) ||
        galaxy.description?.toLowerCase().includes(query)
      );
    }
  }

  function handleGalaxyClick(galaxy: GalaxyProfile) {
    selectedGalaxy = galaxy;
    viewMode = 'universe';
    showUniverse = true;
  }

  function handleNodeClick(node: any) {
    window.open(node.url, '_blank');
  }

  function exitUniverse() {
    showUniverse = false;
    selectedGalaxy = null;
    viewMode = 'grid';
  }

  function getSoulColor(value: number): string {
    if (value >= 0.8) return 'text-green-400';
    if (value >= 0.6) return 'text-yellow-400';
    if (value >= 0.4) return 'text-orange-400';
    return 'text-red-400';
  }

  // Reactive search
  $: if (searchQuery !== undefined) {
    handleSearch();
  }
</script>

{#if mounted}
  <div class="relative">
    {#if !showUniverse}
      <!-- Hero Section -->
      <section class="container mx-auto px-6 py-16">
        <div
          class="text-center max-w-5xl mx-auto mb-16"
          style="transform: scale({$heroScale})"
          transition:fade={{ duration: 800 }}
        >
          <h1 class="text-6xl md:text-8xl font-bold mb-8 leading-tight">
            Welcome to
            <span class="text-metaworld block">MetaWorld</span>
          </h1>

          <p class="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed">
            Explore a curated universe of websites as interactive 3D galaxies.
            Where <strong class="text-white">creativity</strong>, <strong class="text-white">ethics</strong>,
            and <strong class="text-metaworld">soulful experiences</strong> are valued over pure metrics.
          </p>

          <!-- Statistics -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div class="floating-card text-center" style="animation-delay: 0.2s">
              <div class="text-3xl font-bold text-metaworld mb-2">{stats.totalGalaxies}</div>
              <div class="text-gray-400">Approved Galaxies</div>
            </div>

            <div class="floating-card text-center" style="animation-delay: 0.4s">
              <div class="text-3xl font-bold text-governance-pending mb-2">{stats.pendingSubmissions}</div>
              <div class="text-gray-400">Pending Review</div>
            </div>

            <div class="floating-card text-center" style="animation-delay: 0.6s">
              <div class="text-3xl font-bold text-governance-council mb-2">{stats.activeCouncilMembers}</div>
              <div class="text-gray-400">Council Members</div>
            </div>
          </div>

          <!-- Search Bar -->
          <div class="floating-card max-w-2xl mx-auto mb-8">
            <div class="flex flex-col sm:flex-row gap-4">
              <div class="relative flex-1">
                <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  bind:value={searchQuery}
                  placeholder="Search galaxies by domain or description..."
                  class="metaworld-input pl-12"
                />
              </div>
              <a href="/submit" class="metaworld-button flex items-center justify-center space-x-2 whitespace-nowrap">
                <Plus class="w-4 h-4" />
                <span>Submit Galaxy</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Galaxy Grid -->
        {#if loading}
          <div class="text-center py-20" transition:fade>
            <div class="animate-spin w-16 h-16 border-4 border-metaworld-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p class="text-gray-400">Loading galaxies...</p>
          </div>

        {:else if error}
          <div class="text-center py-20" transition:fade>
            <div class="text-red-400 text-xl mb-4">⚠️ {error}</div>
            <button on:click={loadGalaxies} class="metaworld-button">
              Try Again
            </button>
          </div>

        {:else if filteredGalaxies.length === 0}
          <div class="text-center py-20" transition:fade>
            <div class="text-gray-400 text-xl mb-4">
              {searchQuery ? `No galaxies found for "${searchQuery}"` : 'No galaxies available yet'}
            </div>
            {#if !searchQuery}
              <a href="/submit" class="metaworld-button">
                Submit the First Galaxy
              </a>
            {/if}
          </div>

        {:else}
          <div class="galaxy-grid" transition:fade={{ delay: 200 }}>
            {#each filteredGalaxies as galaxy, i}
              <div
                class="governance-card group cursor-pointer hover:cosmic-glow"
                style="animation-delay: {i * 0.1}s"
                transition:fly={{ y: 30, delay: i * 50 }}
                on:click={() => handleGalaxyClick(galaxy)}
                on:keydown={(e) => e.key === 'Enter' && handleGalaxyClick(galaxy)}
                role="button"
                tabindex="0"
              >
                <!-- Galaxy Preview (placeholder for now) -->
                <div class="w-full h-40 bg-gradient-to-br from-metaworld-primary/20 to-metaworld-secondary/20 rounded-lg mb-4 flex items-center justify-center group-hover:from-metaworld-primary/30 group-hover:to-metaworld-secondary/30 transition-all duration-300">
                  <div class="text-4xl animate-galaxy-spin">{['🌌', '✨', '🌟', '💫', '🔮'][i % 5]}</div>
                </div>

                <!-- Galaxy Info -->
                <h3 class="text-lg font-semibold mb-2 group-hover:text-metaworld transition-colors">
                  {galaxy.domain}
                </h3>

                {#if galaxy.description}
                  <p class="text-gray-400 text-sm mb-4 line-clamp-2">
                    {galaxy.description}
                  </p>
                {/if}

                <!-- Soul ID Display -->
                <div class="grid grid-cols-2 gap-2 mb-4">
                  <div class="flex items-center space-x-2">
                    <div class="w-3 h-3 bg-soul-creativity rounded-full"></div>
                    <span class="text-xs text-gray-400">Creativity</span>
                    <span class="text-xs {getSoulColor(galaxy.soulId.creativity)} font-medium">
                      {(galaxy.soulId.creativity * 100).toFixed(0)}%
                    </span>
                  </div>

                  <div class="flex items-center space-x-2">
                    <div class="w-3 h-3 bg-soul-ethics rounded-full"></div>
                    <span class="text-xs text-gray-400">Ethics</span>
                    <span class="text-xs {getSoulColor(galaxy.soulId.ethics)} font-medium">
                      {(galaxy.soulId.ethics * 100).toFixed(0)}%
                    </span>
                  </div>

                  <div class="flex items-center space-x-2">
                    <div class="w-3 h-3 bg-soul-richness rounded-full"></div>
                    <span class="text-xs text-gray-400">Richness</span>
                    <span class="text-xs {getSoulColor(galaxy.soulId.richness)} font-medium">
                      {(galaxy.soulId.richness * 100).toFixed(0)}%
                    </span>
                  </div>

                  <div class="flex items-center space-x-2">
                    <div class="w-3 h-3 bg-soul-soulful rounded-full"></div>
                    <span class="text-xs text-gray-400">Soulful UX</span>
                    <span class="text-xs {getSoulColor(galaxy.soulId.soulfulUx)} font-medium">
                      {(galaxy.soulId.soulfulUx * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>

                <!-- Galaxy Stats -->
                <div class="flex items-center justify-between text-xs text-gray-500">
                  <span>Approved {new Date(galaxy.approvedAt).toLocaleDateString()}</span>
                  <div class="flex items-center space-x-4">
                    <span class="flex items-center space-x-1">
                      <Star class="w-3 h-3" />
                      <span>{galaxy.metrics.totalVisits}</span>
                    </span>
                    <span class="flex items-center space-x-1">
                      <TrendingUp class="w-3 h-3" />
                      <span>{Math.round(galaxy.metrics.averageSessionTime / 1000)}s</span>
                    </span>
                  </div>
                </div>
              </div>
            {/each}
          </div>
        {/if}
      </section>

    {:else}
      <!-- 3D Universe View -->
      <section class="universe-view">
        <!-- Universe Controls -->
        <div class="absolute top-4 left-4 right-4 z-50 flex justify-between items-center">
          <div class="glass-morphism-strong rounded-lg px-4 py-2">
            <h2 class="text-lg font-semibold text-metaworld">
              {selectedGalaxy?.domain}
            </h2>
            <p class="text-xs text-gray-400 mt-1">
              Exploring galaxy with {Object.keys(selectedGalaxy?.sitemapData?.nodes || {}).length} celestial bodies
            </p>
          </div>

          <div class="flex space-x-2">
            <button
              on:click={exitUniverse}
              class="glass-morphism-strong rounded-lg px-4 py-2 hover:bg-white/20 transition-colors"
            >
              ← Back to Universe
            </button>
            <button
              on:click={() => window.open(`https://${selectedGalaxy?.domain}`, '_blank')}
              class="metaworld-button"
            >
              Visit Original
            </button>
          </div>
        </div>

        <!-- 3D Galaxy Viewer -->
        {#if selectedGalaxy?.sitemapData}
          <Galaxy3DViewer
            data={selectedGalaxy.sitemapData}
            onNodeClick={handleNodeClick}
            backgroundColor="#0a0a0f"
            cameraPosition={[60, 60, 60]}
          />
        {/if}

        <!-- Navigation Help -->
        <div class="absolute bottom-4 left-4 glass-morphism-strong rounded-lg p-4 max-w-sm">
          <h3 class="text-sm font-semibold mb-2 text-metaworld">Navigation</h3>
          <ul class="text-xs text-gray-300 space-y-1">
            <li>• <strong>Drag:</strong> Rotate galaxy view</li>
            <li>• <strong>Scroll:</strong> Zoom in/out</li>
            <li>• <strong>Click Frame:</strong> Visit page</li>
            <li>• <strong>Hover:</strong> See Soul Glyph glow</li>
          </ul>
        </div>

        <!-- Soul ID Legend -->
        <div class="absolute bottom-4 right-4 glass-morphism-strong rounded-lg p-4 max-w-xs">
          <h3 class="text-sm font-semibold mb-2 text-metaworld">Soul ID</h3>
          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-2">
                <div class="w-3 h-3 bg-soul-creativity rounded-full"></div>
                <span class="text-xs text-gray-300">Creativity</span>
              </div>
              <span class="text-xs {getSoulColor(selectedGalaxy?.soulId.creativity || 0)} font-medium">
                {((selectedGalaxy?.soulId.creativity || 0) * 100).toFixed(0)}%
              </span>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-2">
                <div class="w-3 h-3 bg-soul-ethics rounded-full"></div>
                <span class="text-xs text-gray-300">Ethics</span>
              </div>
              <span class="text-xs {getSoulColor(selectedGalaxy?.soulId.ethics || 0)} font-medium">
                {((selectedGalaxy?.soulId.ethics || 0) * 100).toFixed(0)}%
              </span>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-2">
                <div class="w-3 h-3 bg-soul-richness rounded-full"></div>
                <span class="text-xs text-gray-300">Richness</span>
              </div>
              <span class="text-xs {getSoulColor(selectedGalaxy?.soulId.richness || 0)} font-medium">
                {((selectedGalaxy?.soulId.richness || 0) * 100).toFixed(0)}%
              </span>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-2">
                <div class="w-3 h-3 bg-soul-soulful rounded-full"></div>
                <span class="text-xs text-gray-300">Soulful UX</span>
              </div>
              <span class="text-xs {getSoulColor(selectedGalaxy?.soulId.soulfulUx || 0)} font-medium">
                {((selectedGalaxy?.soulId.soulfulUx || 0) * 100).toFixed(0)}%
              </span>
            </div>
          </div>
        </div>
      </section>
    {/if}
  </div>
{/if}