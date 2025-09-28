<script lang="ts">
  import { onMount, onDestroy, createEventDispatcher } from 'svelte';
  import { Canvas, T, useFrame } from '@threlte/core';
  import { OrbitControls, Stars } from '@threlte/extras';
  import { spring } from 'svelte/motion';
  import type { SitemapData, SitemapNode } from '@sitemap/crawler';
  import type { GalaxyViewerProps, LayoutNode } from './types';
  import { GalaxyLayoutEngine } from './layout';
  import GalaxyFrame from './GalaxyFrame.svelte';
  import GalaxyConnections from './GalaxyConnections.svelte';
  import * as THREE from 'three';

  // Props
  export let data: SitemapData;
  export let onNodeClick: ((node: SitemapNode) => void) | undefined = undefined;
  export let showSoulGlyphs: boolean = true;
  export let enableOrbitControls: boolean = true;
  export let cameraPosition: [number, number, number] = [50, 50, 50];
  export let backgroundColor: string = '#0a0a0f';
  export let enableDamping: boolean = true;
  export let dampingFactor: number = 0.05;

  const dispatch = createEventDispatcher<{
    nodeClick: { node: SitemapNode };
    nodeHover: { node: SitemapNode; hovered: boolean };
    layoutComplete: { nodes: LayoutNode[] };
  }>();

  // State
  let layoutEngine: GalaxyLayoutEngine;
  let layoutNodes: LayoutNode[] = [];
  let loading = true;
  let error: string | null = null;
  let cameraRef: THREE.PerspectiveCamera;
  let currentCameraPosition = new THREE.Vector3(...cameraPosition);

  // Animation state
  const loadingRotation = spring(0, { stiffness: 0.1, damping: 0.8 });
  const sceneOpacity = spring(0, { stiffness: 0.05, damping: 0.7 });

  onMount(async () => {
    try {
      layoutEngine = new GalaxyLayoutEngine();
      await generateLayout();
      sceneOpacity.set(1);
    } catch (err) {
      error = err instanceof Error ? err.message : 'Failed to create galaxy layout';
      console.error('Galaxy layout error:', err);
    }
  });

  onDestroy(() => {
    if (layoutEngine) {
      layoutEngine.destroy();
    }
  });

  async function generateLayout() {
    if (!data || data.nodes.length === 0) {
      error = 'No data provided for galaxy visualization';
      return;
    }

    loading = true;

    try {
      layoutNodes = await layoutEngine.generateLayout(data);
      loading = false;
      dispatch('layoutComplete', { nodes: layoutNodes });
    } catch (err) {
      error = err instanceof Error ? err.message : 'Layout generation failed';
      loading = false;
    }
  }

  // Handle frame clicks
  function handleFrameClick(event: CustomEvent<{ node: SitemapNode }>) {
    const { node } = event.detail;
    if (onNodeClick) {
      onNodeClick(node);
    }
    dispatch('nodeClick', { node });
  }

  // Handle frame hover
  function handleFrameHover(event: CustomEvent<{ node: SitemapNode; hovered: boolean }>) {
    dispatch('nodeHover', event.detail);
  }

  // Update camera position tracking
  function handleCameraUpdate(camera: THREE.PerspectiveCamera) {
    cameraRef = camera;
    currentCameraPosition.copy(camera.position);
  }

  // Loading animation
  useFrame((state, delta) => {
    if (loading) {
      loadingRotation.update(n => n + delta);
    }
  });

  // Regenerate layout when data changes
  $: if (data) {
    generateLayout();
  }
</script>

<div class="galaxy-viewer" style="background-color: {backgroundColor};">
  <Canvas>
    <!-- Scene setup -->
    <T.PerspectiveCamera
      makeDefault
      position={cameraPosition}
      fov={75}
      on:create={({ ref }) => handleCameraUpdate(ref)}
    />

    <!-- Ambient lighting for subtle illumination -->
    <T.AmbientLight intensity={0.3} />

    <!-- Starfield background -->
    <Stars radius={200} depth={100} count={5000} factor={6} />

    <!-- Orbit controls for navigation -->
    {#if enableOrbitControls}
      <OrbitControls
        {enableDamping}
        dampingFactor={dampingFactor * 2}
        enablePan={true}
        enableZoom={true}
        maxDistance={300}
        minDistance={5}
      />
    {/if}

    <!-- Main scene content -->
    <T.Group opacity={$sceneOpacity}>
      {#if loading}
        <!-- Loading indicator -->
        <T.Group rotation={[0, $loadingRotation, 0]}>
          <T.Mesh>
            <T.TorusGeometry args={[10, 2, 8, 20]} />
            <T.MeshBasicMaterial color="#4a9eff" wireframe={true} />
          </T.Mesh>
        </T.Group>

        <!-- Loading text placeholder -->
        <T.Group position={[0, -15, 0]}>
          <T.Mesh>
            <T.PlaneGeometry args={[20, 4]} />
            <T.MeshBasicMaterial color="white" transparent={true} opacity={0.8} />
          </T.Mesh>
        </T.Group>

      {:else if error}
        <!-- Error display -->
        <T.Group position={[0, 0, 0]}>
          <T.Mesh>
            <T.PlaneGeometry args={[30, 10]} />
            <T.MeshBasicMaterial color="#ff4444" transparent={true} opacity={0.8} />
          </T.Mesh>
        </T.Group>

      {:else if layoutNodes.length > 0}
        <!-- Galaxy frames -->
        {#each layoutNodes as layoutNode (layoutNode.id)}
          <GalaxyFrame
            node={layoutNode.node}
            position={layoutNode.position}
            cameraPosition={currentCameraPosition}
            {dampingFactor}
            enableBillboarding={true}
            on:click={handleFrameClick}
            on:hover={handleFrameHover}
          />
        {/each}

        <!-- Connection lines between frames -->
        <GalaxyConnections
          {data}
          {layoutNodes}
          opacity={0.4}
          animated={true}
        />

        <!-- Central root indicator -->
        {#if data.rootNodeId}
          {@const rootNode = layoutNodes.find(n => n.id === data.rootNodeId)}
          {#if rootNode}
            <T.Group position={[rootNode.position.x, rootNode.position.y, rootNode.position.z]}>
              <!-- Glowing center point -->
              <T.Mesh>
                <T.SphereGeometry args={[0.5, 16, 16]} />
                <T.MeshBasicMaterial
                  color="#ffdd44"
                  transparent={true}
                  opacity={0.8}
                />
              </T.Mesh>

              <!-- Pulsing outer ring -->
              <T.Mesh>
                <T.RingGeometry args={[2, 2.5, 32]} />
                <T.MeshBasicMaterial
                  color="#ffdd44"
                  transparent={true}
                  opacity={0.3}
                  side={THREE.DoubleSide}
                />
              </T.Mesh>
            </T.Group>
          {/if}
        {/if}
      {/if}
    </T.Group>
  </Canvas>

  <!-- UI overlay -->
  <div class="ui-overlay">
    {#if loading}
      <div class="loading-message">
        <h3>🌌 Generating Galaxy...</h3>
        <p>Creating cosmic structure for {data?.nodes?.length || 0} celestial bodies</p>
      </div>
    {:else if error}
      <div class="error-message">
        <h3>❌ Galaxy Generation Failed</h3>
        <p>{error}</p>
      </div>
    {:else}
      <div class="info-panel">
        <div class="galaxy-stats">
          <span>🌟 {layoutNodes.length} Nodes</span>
          <span>🔗 {data.edges.length} Connections</span>
        </div>
      </div>
    {/if}
  </div>
</div>

<style>
  .galaxy-viewer {
    width: 100%;
    height: 100%;
    position: relative;
    overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }

  .ui-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    pointer-events: none;
    z-index: 10;
  }

  .loading-message,
  .error-message {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    background: rgba(0, 0, 0, 0.8);
    padding: 2rem;
    border-radius: 12px;
    color: white;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .loading-message h3 {
    margin: 0 0 1rem 0;
    font-size: 1.5rem;
    font-weight: 300;
  }

  .loading-message p {
    margin: 0;
    opacity: 0.8;
    font-size: 0.9rem;
  }

  .error-message {
    border-color: rgba(255, 68, 68, 0.3);
  }

  .error-message h3 {
    margin: 0 0 1rem 0;
    color: #ff4444;
    font-size: 1.5rem;
    font-weight: 300;
  }

  .info-panel {
    position: absolute;
    top: 1rem;
    left: 1rem;
    background: rgba(0, 0, 0, 0.6);
    padding: 1rem;
    border-radius: 8px;
    color: white;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    pointer-events: auto;
  }

  .galaxy-stats {
    display: flex;
    gap: 1rem;
    font-size: 0.9rem;
  }

  .galaxy-stats span {
    opacity: 0.9;
  }
</style>