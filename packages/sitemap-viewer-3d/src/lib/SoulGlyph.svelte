<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { T, useFrame } from '@threlte/core';
  import { spring } from 'svelte/motion';
  import type { SoulId } from '@sitemap/crawler';
  import { SoulGlyphGenerator } from './soul-glyph-generator';
  import * as THREE from 'three';

  export let soulId: SoulId;
  export let position: [number, number, number] = [0, 0, 0];
  export let scale: number = 1;
  export let interactive: boolean = true;

  let glyphGenerator: SoulGlyphGenerator;
  let geometry: THREE.BufferGeometry | null = null;
  let material: THREE.ShaderMaterial | null = null;
  let texture: THREE.Texture | null = null;

  // Animation state
  let time = 0;
  const animatedScale = spring(scale, { stiffness: 0.1, damping: 0.8 });
  const hoverScale = spring(1, { stiffness: 0.2, damping: 0.9 });

  // Reactive scale update
  $: animatedScale.set(scale);

  onMount(() => {
    glyphGenerator = new SoulGlyphGenerator();
    generateGlyph();
  });

  onDestroy(() => {
    if (geometry) geometry.dispose();
    if (material) material.dispose();
    if (texture) texture.dispose();
  });

  function generateGlyph() {
    const glyph = glyphGenerator.generateGlyph(soulId);

    // Create Three.js geometry from glyph data
    geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(glyph.geometry.vertices, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(glyph.geometry.colors, 4));
    geometry.setIndex(new THREE.BufferAttribute(glyph.geometry.indices, 1));

    // Create texture from glyph
    if (glyph.texture) {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;
      canvas.width = 256;
      canvas.height = 256;
      ctx.putImageData(glyph.texture, 0, 0);

      texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;
    }

    // Create custom shader material for the glyph
    material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute vec4 color;
        varying vec4 vColor;
        varying vec2 vUv;
        uniform float time;
        uniform float pulseFrequency;
        uniform float morphingSpeed;

        void main() {
          vColor = color;
          vUv = uv;

          vec3 pos = position;

          // Gentle pulsing based on soulful UX
          float pulse = 1.0 + sin(time * pulseFrequency) * 0.1;
          pos *= pulse;

          // Subtle morphing based on richness
          float morph = sin(time * morphingSpeed + position.x * 5.0) * 0.05;
          pos.y += morph;

          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = 3.0;
        }
      `,
      fragmentShader: `
        varying vec4 vColor;
        varying vec2 vUv;
        uniform sampler2D glyphTexture;
        uniform float time;
        uniform float colorShiftSpeed;

        void main() {
          vec4 texColor = texture2D(glyphTexture, vUv);

          // Gentle color shifting for less ethical sites
          float colorShift = sin(time * colorShiftSpeed) * 0.1;
          vec3 shiftedColor = vColor.rgb + vec3(colorShift, -colorShift * 0.5, colorShift * 0.7);

          gl_FragColor = vec4(shiftedColor, vColor.a) * texColor;
        }
      `,
      uniforms: {
        time: { value: 0 },
        pulseFrequency: { value: glyph.animation.pulseFrequency },
        morphingSpeed: { value: glyph.animation.morphingSpeed },
        colorShiftSpeed: { value: glyph.animation.colorShiftSpeed },
        glyphTexture: { value: texture }
      }
    });
  }

  // Animation loop
  useFrame((state, delta) => {
    time += delta;
    if (material) {
      material.uniforms.time.value = time;
    }
  });

  function handlePointerEnter() {
    if (interactive) {
      hoverScale.set(1.2);
    }
  }

  function handlePointerLeave() {
    if (interactive) {
      hoverScale.set(1);
    }
  }
</script>

{#if geometry && material}
  <T.Group
    {position}
    scale={[$animatedScale * $hoverScale, $animatedScale * $hoverScale, $animatedScale * $hoverScale]}
    on:pointerenter={handlePointerEnter}
    on:pointerleave={handlePointerLeave}
  >
    <!-- Main glyph geometry -->
    <T.Mesh {geometry} {material} />

    <!-- Outer glow ring for enhanced mystical effect -->
    <T.Ring
      args={[0.8, 1.2, 16]}
      material={new THREE.MeshBasicMaterial({
        color: new THREE.Color(soulId.creativity, soulId.ethics, soulId.soulfulUx),
        transparent: true,
        opacity: 0.2 * soulId.richness,
        side: THREE.DoubleSide
      })}
    />
  </T.Group>
{/if}