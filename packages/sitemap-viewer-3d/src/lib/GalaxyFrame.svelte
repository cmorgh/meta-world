<script lang="ts">
  import { onMount, onDestroy, createEventDispatcher } from 'svelte';
  import { T, useFrame } from '@threlte/core';
  import { spring } from 'svelte/motion';
  import type { SitemapNode } from '@sitemap/crawler';
  import type { NodePosition } from './types';
  import SoulGlyph from './SoulGlyph.svelte';
  import * as THREE from 'three';

  export let node: SitemapNode;
  export let position: NodePosition;
  export let cameraPosition: THREE.Vector3;
  export let dampingFactor: number = 0.1;
  export let enableBillboarding: boolean = true;

  const dispatch = createEventDispatcher<{
    click: { node: SitemapNode };
    hover: { node: SitemapNode; hovered: boolean };
  }>();

  let frameRef: THREE.Group;
  let screenshotTexture: THREE.Texture | null = null;
  let frameGeometry: THREE.PlaneGeometry;
  let frameMaterial: THREE.MeshBasicMaterial;

  // Animation springs
  const animatedPosition = spring(
    { x: position.x, y: position.y, z: position.z },
    { stiffness: 0.1, damping: 0.8 }
  );

  const hoverScale = spring(1, { stiffness: 0.2, damping: 0.9 });
  const glowIntensity = spring(0.3, { stiffness: 0.15, damping: 0.7 });

  // Billboarding rotation state
  let targetQuaternion = new THREE.Quaternion();
  let currentQuaternion = new THREE.Quaternion();

  // Reactive position updates
  $: animatedPosition.set({ x: position.x, y: position.y, z: position.z });

  onMount(async () => {
    // Load screenshot texture
    if (node.screenshotPath) {
      try {
        const loader = new THREE.TextureLoader();
        screenshotTexture = await new Promise((resolve, reject) => {
          loader.load(
            node.screenshotPath,
            resolve,
            undefined,
            reject
          );
        });
        screenshotTexture.minFilter = THREE.LinearFilter;
        screenshotTexture.magFilter = THREE.LinearFilter;
      } catch (error) {
        console.warn(`Failed to load screenshot for ${node.title}:`, error);
      }
    }

    // Create frame geometry and material
    frameGeometry = new THREE.PlaneGeometry(2, 2);
    frameMaterial = new THREE.MeshBasicMaterial({
      map: screenshotTexture,
      transparent: true,
      side: THREE.DoubleSide
    });
  });

  onDestroy(() => {
    if (screenshotTexture) screenshotTexture.dispose();
    if (frameGeometry) frameGeometry.dispose();
    if (frameMaterial) frameMaterial.dispose();
  });

  // Billboarding animation - make frames face the camera like sunflowers to the sun
  useFrame((state, delta) => {
    if (!frameRef || !enableBillboarding) return;

    // Calculate target rotation to face camera
    const framePosition = new THREE.Vector3(
      $animatedPosition.x,
      $animatedPosition.y,
      $animatedPosition.z
    );

    const lookDirection = new THREE.Vector3()
      .subVectors(cameraPosition, framePosition)
      .normalize();

    // Create target quaternion for looking at camera
    const matrix = new THREE.Matrix4().lookAt(
      framePosition,
      framePosition.clone().add(lookDirection),
      new THREE.Vector3(0, 1, 0)
    );

    targetQuaternion.setFromRotationMatrix(matrix);

    // Smooth interpolation towards target (damped motion)
    currentQuaternion.slerp(targetQuaternion, dampingFactor);
    frameRef.quaternion.copy(currentQuaternion);
  });

  function handleClick() {
    dispatch('click', { node });
  }

  function handlePointerEnter() {
    hoverScale.set(1.1);
    glowIntensity.set(0.6);
    dispatch('hover', { node, hovered: true });
  }

  function handlePointerLeave() {
    hoverScale.set(1);
    glowIntensity.set(0.3);
    dispatch('hover', { node, hovered: false });
  }
</script>

<T.Group
  bind:ref={frameRef}
  position={[$animatedPosition.x, $animatedPosition.y, $animatedPosition.z]}
  scale={[$hoverScale, $hoverScale, $hoverScale]}
  on:click={handleClick}
  on:pointerenter={handlePointerEnter}
  on:pointerleave={handlePointerLeave}
>
  <!-- Main frame with screenshot -->
  {#if frameGeometry && frameMaterial}
    <T.Mesh geometry={frameGeometry} material={frameMaterial} />
  {/if}

  <!-- Glowing border effect -->
  <T.Mesh>
    <T.RingGeometry args={[1.0, 1.1, 32]} />
    <T.MeshBasicMaterial
      color={node.soulId ?
        new THREE.Color(node.soulId.creativity, node.soulId.ethics, node.soulId.soulfulUx) :
        new THREE.Color(0.5, 0.7, 1.0)
      }
      transparent={true}
      opacity={$glowIntensity}
      side={THREE.DoubleSide}
    />
  </T.Mesh>

  <!-- Soul Glyph as identification plaque -->
  {#if node.soulId}
    <SoulGlyph
      soulId={node.soulId}
      position={[0, 1.5, 0]}
      scale={0.3}
      interactive={false}
    />
  {/if}

  <!-- Title text above frame -->
  <T.Group position={[0, 1.8, 0]}>
    <!-- Note: Text rendering would require @threlte/extras Text component -->
    <!-- For now, we'll use a simple plane with canvas-generated text texture -->
    <T.Mesh>
      <T.PlaneGeometry args={[3, 0.4]} />
      <T.MeshBasicMaterial
        color="white"
        transparent={true}
        opacity={0.9}
      />
    </T.Mesh>
  </T.Group>
</T.Group>

<style>
  /* Component-specific styles if needed */
</style>