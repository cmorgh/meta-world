<script lang="ts">
  import '../app.css';
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import { authStore, isAuthenticated, currentUser } from '$stores/auth';
  import { fade } from 'svelte/transition';
  import { Globe, Users, Vote, Settings, LogOut, Menu, X } from 'lucide-svelte';

  let mounted = false;
  let mobileMenuOpen = false;

  onMount(() => {
    mounted = true;
    authStore.init();
  });

  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }

  async function handleLogout() {
    await authStore.logout();
    mobileMenuOpen = false;
  }
</script>

<svelte:head>
  <title>
    {$page.route.id === '/' ? 'MetaWorld - The Intergalactic Republic' : `${$page.route.id} - MetaWorld`}
  </title>
</svelte:head>

{#if mounted}
  <div class="min-h-screen flex flex-col" transition:fade={{ duration: 500 }}>
    <!-- Cosmic background stars -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none">
      {#each Array(100) as _, i}
        <div
          class="absolute w-1 h-1 bg-white rounded-full animate-pulse"
          style="
            left: {Math.random() * 100}%;
            top: {Math.random() * 100}%;
            animation-delay: {Math.random() * 3}s;
            opacity: {0.2 + Math.random() * 0.6};
            animation-duration: {2 + Math.random() * 4}s;
          "
        />
      {/each}
    </div>

    <!-- Navigation Header -->
    <header class="relative z-50 glass-morphism-strong border-b border-white/10">
      <nav class="container mx-auto px-6 py-4">
        <div class="flex items-center justify-between">
          <!-- Logo -->
          <a href="/" class="flex items-center space-x-3 group">
            <div class="w-10 h-10 metaworld-gradient rounded-full flex items-center justify-center animate-galaxy-spin">
              <span class="text-white font-bold text-lg">🌌</span>
            </div>
            <div class="flex flex-col">
              <span class="text-xl font-bold text-metaworld group-hover:text-white transition-colors">
                MetaWorld
              </span>
              <span class="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">
                Intergalactic Republic
              </span>
            </div>
          </a>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center space-x-8">
            <a
              href="/"
              class="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors font-medium"
              class:text-white={$page.route.id === '/'}
            >
              <Globe class="w-4 h-4" />
              <span>Universe</span>
            </a>

            <a
              href="/submit"
              class="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors font-medium"
              class:text-white={$page.route.id === '/submit'}
            >
              <Users class="w-4 h-4" />
              <span>Submit Galaxy</span>
            </a>

            <a
              href="/governance"
              class="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors font-medium"
              class:text-white={$page.route.id === '/governance'}
            >
              <Vote class="w-4 h-4" />
              <span>Governance</span>
            </a>

            {#if $isAuthenticated}
              <a
                href="/admin"
                class="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors font-medium"
                class:text-white={$page.route.id?.startsWith('/admin')}
              >
                <Settings class="w-4 h-4" />
                <span>Council</span>
              </a>

              <div class="flex items-center space-x-4">
                <span class="text-sm text-gray-400">
                  Welcome, {$currentUser?.username}
                </span>
                <button
                  on:click={handleLogout}
                  class="flex items-center space-x-2 text-gray-300 hover:text-red-400 transition-colors"
                >
                  <LogOut class="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            {:else}
              <a
                href="/login"
                class="metaworld-button text-sm"
              >
                Council Login
              </a>
            {/if}
          </div>

          <!-- Mobile menu button -->
          <button
            on:click={toggleMobileMenu}
            class="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {#if mobileMenuOpen}
              <X class="w-6 h-6" />
            {:else}
              <Menu class="w-6 h-6" />
            {/if}
          </button>
        </div>

        <!-- Mobile Navigation -->
        {#if mobileMenuOpen}
          <div class="md:hidden mt-4 py-4 border-t border-white/10" transition:fade={{ duration: 200 }}>
            <div class="flex flex-col space-y-4">
              <a
                href="/"
                class="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
                on:click={toggleMobileMenu}
              >
                <Globe class="w-4 h-4" />
                <span>Universe</span>
              </a>

              <a
                href="/submit"
                class="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
                on:click={toggleMobileMenu}
              >
                <Users class="w-4 h-4" />
                <span>Submit Galaxy</span>
              </a>

              <a
                href="/governance"
                class="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
                on:click={toggleMobileMenu}
              >
                <Vote class="w-4 h-4" />
                <span>Governance</span>
              </a>

              {#if $isAuthenticated}
                <a
                  href="/admin"
                  class="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
                  on:click={toggleMobileMenu}
                >
                  <Settings class="w-4 h-4" />
                  <span>Council Dashboard</span>
                </a>

                <button
                  on:click={handleLogout}
                  class="flex items-center space-x-2 text-gray-300 hover:text-red-400 transition-colors text-left"
                >
                  <LogOut class="w-4 h-4" />
                  <span>Logout</span>
                </button>
              {:else}
                <a
                  href="/login"
                  class="metaworld-button text-sm inline-block text-center"
                  on:click={toggleMobileMenu}
                >
                  Council Login
                </a>
              {/if}
            </div>
          </div>
        {/if}
      </nav>
    </header>

    <!-- Main Content -->
    <main class="flex-1 relative z-10">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="relative z-10 glass-morphism border-t border-white/10 mt-12">
      <div class="container mx-auto px-6 py-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 class="text-lg font-semibold mb-4 text-metaworld">MetaWorld</h3>
            <p class="text-gray-400 text-sm">
              A curated universe of websites where creativity, ethics, and soulful experiences
              are recognized and celebrated through democratic governance.
            </p>
          </div>

          <div>
            <h3 class="text-lg font-semibold mb-4">Core Values</h3>
            <ul class="space-y-2 text-sm text-gray-400">
              <li>• Quality over quantity</li>
              <li>• Ethics over engagement</li>
              <li>• Creativity over conformity</li>
              <li>• Democracy over algorithms</li>
            </ul>
          </div>

          <div>
            <h3 class="text-lg font-semibold mb-4">Soul ID Dimensions</h3>
            <div class="space-y-2 text-sm">
              <div class="flex items-center space-x-2">
                <div class="w-3 h-3 bg-soul-creativity rounded-full"></div>
                <span class="text-gray-400">Creativity</span>
              </div>
              <div class="flex items-center space-x-2">
                <div class="w-3 h-3 bg-soul-ethics rounded-full"></div>
                <span class="text-gray-400">Ethics</span>
              </div>
              <div class="flex items-center space-x-2">
                <div class="w-3 h-3 bg-soul-richness rounded-full"></div>
                <span class="text-gray-400">Richness</span>
              </div>
              <div class="flex items-center space-x-2">
                <div class="w-3 h-3 bg-soul-soulful rounded-full"></div>
                <span class="text-gray-400">Soulful UX</span>
              </div>
            </div>
          </div>

          <div>
            <h3 class="text-lg font-semibold mb-4">Governance</h3>
            <ul class="space-y-2 text-sm text-gray-400">
              <li>• AI-assisted analysis</li>
              <li>• Human council oversight</li>
              <li>• Democratic elections</li>
              <li>• Transparent decisions</li>
            </ul>
          </div>
        </div>

        <div class="border-t border-white/10 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© 2024 MetaWorld Intergalactic Republic. Building a more beautiful digital universe through justice by design.</p>
        </div>
      </div>
    </footer>
  </div>
{/if}