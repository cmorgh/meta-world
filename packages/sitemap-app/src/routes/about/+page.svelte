<script lang="ts">
  import { onMount } from 'svelte';
  import { fade, fly } from 'svelte/transition';
  import { Brain, Heart, Lightbulb, Shield } from 'lucide-svelte';

  let mounted = false;

  onMount(() => {
    mounted = true;
  });
</script>

{#if mounted}
  <div class="container mx-auto px-6 py-12" transition:fade={{ duration: 800 }}>
    <!-- Hero Section -->
    <section class="text-center max-w-4xl mx-auto mb-20">
      <h1 class="text-5xl md:text-6xl font-bold mb-8" transition:fly={{ y: 30, delay: 200 }}>
        The Philosophy of
        <span class="text-cosmic block">MetaWorld</span>
      </h1>

      <p class="text-xl md:text-2xl text-gray-300 leading-relaxed" transition:fly={{ y: 30, delay: 400 }}>
        We believe the web deserves a layer that sees beyond algorithms—one that recognizes
        <strong class="text-white">human creativity</strong>, values <strong class="text-white">ethical design</strong>,
        and celebrates the <strong class="text-cosmic">soul in digital experiences</strong>.
      </p>
    </section>

    <!-- Two-Layer Architecture -->
    <section class="mb-20">
      <div class="floating-card max-w-5xl mx-auto" transition:fly={{ y: 50, delay: 600 }}>
        <h2 class="text-3xl font-bold mb-8 text-center">The Two-Layer Digital Civilization</h2>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <!-- Machine Web -->
          <div class="space-y-6">
            <div class="flex items-center space-x-3 mb-4">
              <div class="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
                <span class="text-white font-bold">⚙️</span>
              </div>
              <h3 class="text-2xl font-semibold">The Machine Web</h3>
            </div>

            <p class="text-gray-300 leading-relaxed">
              The current internet layer—powerful, efficient, and optimized for machine readability.
              It excels at speed, scalability, and algorithmic processing.
            </p>

            <ul class="space-y-3 text-gray-300">
              <li class="flex items-start space-x-3">
                <span class="text-blue-400 mt-1">•</span>
                <span><strong>Quantitative metrics:</strong> Load times, SEO scores, click rates</span>
              </li>
              <li class="flex items-start space-x-3">
                <span class="text-blue-400 mt-1">•</span>
                <span><strong>Algorithmic optimization:</strong> Designed for search engines</span>
              </li>
              <li class="flex items-start space-x-3">
                <span class="text-blue-400 mt-1">•</span>
                <span><strong>Machine-first thinking:</strong> Performance over experience</span>
              </li>
            </ul>

            <div class="bg-gray-800/50 p-4 rounded-lg border-l-4 border-gray-500">
              <p class="text-sm text-gray-400">
                <strong>Essential and valuable</strong> for its purpose, but limited in perceiving human nuance and spiritual depth.
              </p>
            </div>
          </div>

          <!-- Humanistic Web -->
          <div class="space-y-6">
            <div class="flex items-center space-x-3 mb-4">
              <div class="w-10 h-10 cosmic-gradient rounded-full flex items-center justify-center">
                <span class="text-white font-bold">🌟</span>
              </div>
              <h3 class="text-2xl font-semibold text-cosmic">The Humanistic Web</h3>
            </div>

            <p class="text-gray-300 leading-relaxed">
              MetaWorld's vision—a complementary layer that enriches the machine web with
              human wisdom, ethical judgment, and recognition of digital soul.
            </p>

            <ul class="space-y-3 text-gray-300">
              <li class="flex items-start space-x-3">
                <span class="text-purple-400 mt-1">•</span>
                <span><strong>Qualitative assessment:</strong> Creativity, ethics, meaning</span>
              </li>
              <li class="flex items-start space-x-3">
                <span class="text-purple-400 mt-1">•</span>
                <span><strong>Soul ID analysis:</strong> AI trained on human values</span>
              </li>
              <li class="flex items-start space-x-3">
                <span class="text-purple-400 mt-1">•</span>
                <span><strong>Human-centered curation:</strong> Quality over quantity</span>
              </li>
            </ul>

            <div class="bg-purple-900/20 p-4 rounded-lg border-l-4 border-purple-500">
              <p class="text-sm text-gray-300">
                <strong>Not a replacement,</strong> but an enhancement—like colored lenses that reveal the full spectrum of digital creativity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Soul ID System -->
    <section class="mb-20">
      <div class="floating-card max-w-6xl mx-auto" transition:fly={{ y: 50, delay: 800 }}>
        <h2 class="text-3xl font-bold mb-8 text-center">The Soul ID System</h2>
        <p class="text-xl text-gray-300 text-center mb-12 leading-relaxed">
          Four dimensions that capture the essence of digital spaces beyond traditional metrics
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Creativity -->
          <div class="text-center space-y-4">
            <div class="w-16 h-16 bg-soul-creativity rounded-full flex items-center justify-center mx-auto soul-glow">
              <Lightbulb class="w-8 h-8 text-white" />
            </div>
            <h3 class="text-xl font-semibold">Creativity</h3>
            <p class="text-gray-400 text-sm leading-relaxed">
              Originality, innovation, unique design patterns, and authentic expression over template conformity.
            </p>
          </div>

          <!-- Ethics -->
          <div class="text-center space-y-4">
            <div class="w-16 h-16 bg-soul-ethics rounded-full flex items-center justify-center mx-auto soul-glow">
              <Shield class="w-8 h-8 text-white" />
            </div>
            <h3 class="text-xl font-semibold">Ethics</h3>
            <p class="text-gray-400 text-sm leading-relaxed">
              Transparency, user respect, absence of dark patterns, and genuine care for visitor well-being.
            </p>
          </div>

          <!-- Richness -->
          <div class="text-center space-y-4">
            <div class="w-16 h-16 bg-soul-richness rounded-full flex items-center justify-center mx-auto soul-glow">
              <Brain class="w-8 h-8 text-white" />
            </div>
            <h3 class="text-xl font-semibold">Richness</h3>
            <p class="text-gray-400 text-sm leading-relaxed">
              Content depth, meaningful information, thoughtful structure, and substantial value for visitors.
            </p>
          </div>

          <!-- Soulful UX -->
          <div class="text-center space-y-4">
            <div class="w-16 h-16 bg-soul-soulful rounded-full flex items-center justify-center mx-auto soul-glow">
              <Heart class="w-8 h-8 text-white" />
            </div>
            <h3 class="text-xl font-semibold">Soulful UX</h3>
            <p class="text-gray-400 text-sm leading-relaxed">
              Calming vs. stressful experience, peace over attention-grabbing, mindful interaction design.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- The Intergalactic Republic -->
    <section class="mb-20">
      <div class="floating-card max-w-5xl mx-auto" transition:fly={{ y: 50, delay: 1000 }}>
        <h2 class="text-3xl font-bold mb-8 text-center">The Intergalactic Republic</h2>

        <div class="prose prose-invert max-w-none">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 class="text-xl font-semibold mb-4 text-cosmic">Justice by Design</h3>
              <p class="text-gray-300 leading-relaxed mb-6">
                MetaWorld implements a unique governance model that balances AI insights with human wisdom.
                This isn't just technology—it's democracy for the digital age.
              </p>

              <ul class="space-y-3 text-gray-300">
                <li class="flex items-start space-x-3">
                  <span class="text-yellow-400 mt-1">⭐</span>
                  <span><strong>AI Soul Analysis:</strong> Initial assessment based on human-trained values</span>
                </li>
                <li class="flex items-start space-x-3">
                  <span class="text-yellow-400 mt-1">🗳️</span>
                  <span><strong>Democratic Elections:</strong> Every approved galaxy gets one vote</span>
                </li>
                <li class="flex items-start space-x-3">
                  <span class="text-yellow-400 mt-1">👥</span>
                  <span><strong>Human Council:</strong> Final curation decisions by elected representatives</span>
                </li>
                <li class="flex items-start space-x-3">
                  <span class="text-yellow-400 mt-1">🔍</span>
                  <span><strong>Full Transparency:</strong> All decisions logged and publicly visible</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 class="text-xl font-semibold mb-4 text-cosmic">The Dance of Earth and Sky</h3>
              <p class="text-gray-300 leading-relaxed mb-6">
                AI provides the "sky"—vast analytical capability and pattern recognition.
                Humans provide the "earth"—grounded wisdom, ethical judgment, and soul recognition.
              </p>

              <div class="bg-gradient-to-r from-purple-900/30 to-blue-900/30 p-6 rounded-lg border border-purple-500/30">
                <blockquote class="text-lg italic text-gray-200 leading-relaxed">
                  "This creates a perfect republic—merit-based through AI assessment,
                  yet democratic through human oversight. Quality rises naturally,
                  but dignity and equality are preserved through design."
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Vision Statement -->
    <section class="mb-20">
      <div class="floating-card max-w-4xl mx-auto text-center" transition:fly={{ y: 50, delay: 1200 }}>
        <h2 class="text-3xl font-bold mb-8">Our Vision</h2>

        <div class="space-y-8">
          <p class="text-xl text-gray-300 leading-relaxed">
            We envision a digital future where technology serves contemplation, where algorithms
            recognize artistry, and where the web becomes a navigable universe of human creativity.
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-cosmic">What We're Building</h3>
              <ul class="space-y-2 text-gray-300">
                <li>• A curated layer above the machine web</li>
                <li>• AI that recognizes human soul and creativity</li>
                <li>• Democratic governance for digital spaces</li>
                <li>• Tools for peaceful, mindful web navigation</li>
              </ul>
            </div>

            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-cosmic">What We Value</h3>
              <ul class="space-y-2 text-gray-300">
                <li>• Human dignity over engagement metrics</li>
                <li>• Authentic expression over viral content</li>
                <li>• Ethical design over dark patterns</li>
                <li>• Quality curation over algorithmic feeds</li>
              </ul>
            </div>
          </div>

          <div class="pt-8 border-t border-white/10">
            <p class="text-lg text-cosmic font-medium">
              Join us in building a more beautiful digital universe, together.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
{/if}