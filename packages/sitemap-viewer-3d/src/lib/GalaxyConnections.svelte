<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { T, useFrame } from '@threlte/core';
  import type { SitemapData } from '@sitemap/crawler';
  import type { LayoutNode, ConnectionLine } from './types';
  import * as THREE from 'three';

  export let data: SitemapData;
  export let layoutNodes: LayoutNode[];
  export let opacity: number = 0.6;
  export let animated: boolean = true;

  let connections: ConnectionLine[] = [];
  let lineGeometry: THREE.BufferGeometry;
  let lineMaterial: THREE.ShaderMaterial;
  let time = 0;

  onMount(() => {
    generateConnections();
    createLineMaterial();
  });

  onDestroy(() => {
    if (lineGeometry) lineGeometry.dispose();
    if (lineMaterial) lineMaterial.dispose();
  });

  function generateConnections() {
    connections = [];
    const nodePositions = new Map<string, { x: number; y: number; z: number }>();

    // Map node IDs to positions
    layoutNodes.forEach(node => {
      nodePositions.set(node.id, node.position);
    });

    // Create connection lines from edges
    data.edges.forEach(edge => {
      const sourcePos = nodePositions.get(edge.source);
      const targetPos = nodePositions.get(edge.target);

      if (sourcePos && targetPos) {
        connections.push({
          sourceId: edge.source,
          targetId: edge.target,
          sourcePosition: sourcePos,
          targetPosition: targetPos
        });
      }
    });

    createLineGeometry();
  }

  function createLineGeometry() {
    const positions: number[] = [];
    const colors: number[] = [];
    const distances: number[] = [];

    connections.forEach((connection, index) => {
      const { sourcePosition, targetPosition } = connection;

      // Add source and target positions
      positions.push(
        sourcePosition.x, sourcePosition.y, sourcePosition.z,
        targetPosition.x, targetPosition.y, targetPosition.z
      );

      // Calculate connection distance for animation
      const distance = Math.sqrt(
        Math.pow(targetPosition.x - sourcePosition.x, 2) +
        Math.pow(targetPosition.y - sourcePosition.y, 2) +
        Math.pow(targetPosition.z - sourcePosition.z, 2)
      );

      // Add colors (luminous blue-white)
      const connectionColor = new THREE.Color(0.4, 0.8, 1.0);
      colors.push(
        connectionColor.r, connectionColor.g, connectionColor.b,
        connectionColor.r * 0.7, connectionColor.g * 0.7, connectionColor.b * 0.7
      );

      // Add distance information for animation
      distances.push(0, distance);
    });

    lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    lineGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    lineGeometry.setAttribute('distance', new THREE.Float32BufferAttribute(distances, 1));
  }

  function createLineMaterial() {
    lineMaterial = new THREE.ShaderMaterial({
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexShader: `
        attribute float distance;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vDistance;
        uniform float time;
        uniform float opacity;

        void main() {
          vColor = color;
          vDistance = distance;

          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vDistance;
        uniform float time;
        uniform float opacity;

        void main() {
          // Create flowing energy effect along the line
          float flow = sin(vDistance * 0.05 - time * 2.0) * 0.5 + 0.5;

          // Add pulsing effect
          float pulse = sin(time * 3.0) * 0.2 + 0.8;

          // Combine effects
          float alpha = opacity * flow * pulse;

          gl_FragColor = vec4(vColor, alpha);
        }
      `,
      uniforms: {
        time: { value: 0 },
        opacity: { value: opacity }
      }
    });
  }

  // Animation loop for flowing energy effect
  useFrame((state, delta) => {
    if (animated && lineMaterial) {
      time += delta;
      lineMaterial.uniforms.time.value = time;
    }
  });

  // Reactively update material opacity
  $: if (lineMaterial) {
    lineMaterial.uniforms.opacity.value = opacity;
  }

  // Regenerate connections when layout changes
  $: if (layoutNodes.length > 0) {
    generateConnections();
  }
</script>

{#if lineGeometry && lineMaterial}
  <T.LineSegments geometry={lineGeometry} material={lineMaterial} />
{/if}

<!-- Optional: Add subtle particle effects along the lines -->
{#if animated}
  {#each connections.slice(0, 10) as connection, i}
    <!-- Limit particles for performance -->
    <T.Group>
      <T.Mesh>
        <T.SphereGeometry args={[0.02, 8, 8]} />
        <T.MeshBasicMaterial
          color={new THREE.Color(0.6, 0.9, 1.0)}
          transparent={true}
          opacity={0.8}
        />
      </T.Mesh>
    </T.Group>
  {/each}
{/if}