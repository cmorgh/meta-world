/**
 * 3D Force-Directed Layout Algorithm
 * Creates the natural galactic structure with exponential distribution
 */

import { forceSimulation, forceLink, forceManyBody, forceCenter, forceX, forceY, forceZ } from 'd3-force-3d';
import type { SitemapData, SitemapNode, SitemapEdge } from '@sitemap/crawler';
import type { LayoutNode, NodePosition } from './types';

export class GalaxyLayoutEngine {
  private simulation: any;
  private nodes: LayoutNode[] = [];
  private links: any[] = [];

  constructor() {
    this.simulation = forceSimulation()
      .force('link', forceLink().id((d: any) => d.id).distance(50).strength(0.8))
      .force('charge', forceManyBody().strength(-300).distanceMax(200))
      .force('center', forceCenter(0, 0, 0).strength(0.1))
      .force('x', forceX().strength(0.05))
      .force('y', forceY().strength(0.05))
      .force('z', forceZ().strength(0.05))
      .alphaDecay(0.02)
      .velocityDecay(0.3);
  }

  /**
   * Generate 3D layout for sitemap data
   * Creates the exponential galactic distribution with root at center
   */
  async generateLayout(data: SitemapData): Promise<LayoutNode[]> {
    // Prepare nodes for force simulation
    this.nodes = data.nodes.map(node => ({
      id: node.id,
      position: { x: 0, y: 0, z: 0 },
      node,
      connections: this.getNodeConnections(node.id, data.edges)
    }));

    // Prepare links for force simulation
    this.links = data.edges.map(edge => ({
      source: edge.source,
      target: edge.target
    }));

    // Position root node at center
    const rootNode = this.nodes.find(n => n.id === data.rootNodeId);
    if (rootNode) {
      rootNode.position = { x: 0, y: 0, z: 0 };
      // Pin root node to center
      (rootNode as any).fx = 0;
      (rootNode as any).fy = 0;
      (rootNode as any).fz = 0;
    }

    // Apply hierarchical positioning for better galaxy structure
    this.applyHierarchicalPositioning(data);

    // Run force simulation
    return new Promise((resolve) => {
      this.simulation
        .nodes(this.nodes)
        .force('link').links(this.links);

      this.simulation.on('tick', () => {
        // Update positions from simulation
        this.nodes.forEach(node => {
          node.position.x = (node as any).x || 0;
          node.position.y = (node as any).y || 0;
          node.position.z = (node as any).z || 0;
        });
      });

      this.simulation.on('end', () => {
        // Apply final exponential distribution adjustments
        this.applyExponentialDistribution();
        resolve([...this.nodes]);
      });

      // Run simulation for a fixed number of iterations
      this.simulation.alpha(1).restart();

      // Stop after reasonable convergence
      setTimeout(() => {
        this.simulation.stop();
        this.applyExponentialDistribution();
        resolve([...this.nodes]);
      }, 3000);
    });
  }

  /**
   * Apply hierarchical positioning based on link depth from root
   */
  private applyHierarchicalPositioning(data: SitemapData): void {
    const depths = this.calculateNodeDepths(data);
    const maxDepth = Math.max(...Object.values(depths));

    this.nodes.forEach(node => {
      const depth = depths[node.id] || 0;
      const normalizedDepth = depth / maxDepth;

      // Create layered structure with some randomization
      const angle = Math.random() * Math.PI * 2;
      const elevation = (Math.random() - 0.5) * Math.PI * 0.5; // -45° to +45°
      const radius = (normalizedDepth + 0.2) * 100; // Base distance from center

      // Convert spherical to cartesian with some noise
      const x = radius * Math.cos(elevation) * Math.cos(angle) + (Math.random() - 0.5) * 20;
      const y = radius * Math.sin(elevation) + (Math.random() - 0.5) * 20;
      const z = radius * Math.cos(elevation) * Math.sin(angle) + (Math.random() - 0.5) * 20;

      // Set initial position (simulation will refine this)
      (node as any).x = x;
      (node as any).y = y;
      (node as any).z = z;
    });
  }

  /**
   * Calculate depth of each node from root using BFS
   */
  private calculateNodeDepths(data: SitemapData): Record<string, number> {
    const depths: Record<string, number> = {};
    const queue: Array<{ id: string; depth: number }> = [{ id: data.rootNodeId, depth: 0 }];
    const visited = new Set<string>();

    // Build adjacency list
    const adjacency: Record<string, string[]> = {};
    data.edges.forEach(edge => {
      if (!adjacency[edge.source]) adjacency[edge.source] = [];
      if (!adjacency[edge.target]) adjacency[edge.target] = [];
      adjacency[edge.source].push(edge.target);
    });

    // BFS traversal
    while (queue.length > 0) {
      const { id, depth } = queue.shift()!;

      if (visited.has(id)) continue;
      visited.add(id);
      depths[id] = depth;

      // Add connected nodes to queue
      const connections = adjacency[id] || [];
      connections.forEach(connectedId => {
        if (!visited.has(connectedId)) {
          queue.push({ id: connectedId, depth: depth + 1 });
        }
      });
    }

    return depths;
  }

  /**
   * Apply exponential distribution for natural galactic spread
   */
  private applyExponentialDistribution(): void {
    this.nodes.forEach(node => {
      if (node.id === this.nodes.find(n => (n as any).fx === 0)?.id) {
        return; // Skip root node
      }

      const currentDistance = Math.sqrt(
        node.position.x ** 2 +
        node.position.y ** 2 +
        node.position.z ** 2
      );

      if (currentDistance === 0) return;

      // Apply exponential scaling (nodes farther from center spread more)
      const exponentialFactor = 1 + Math.pow(currentDistance / 50, 1.5);
      const scaleFactor = exponentialFactor / currentDistance;

      node.position.x *= scaleFactor;
      node.position.y *= scaleFactor;
      node.position.z *= scaleFactor;

      // Add some organic noise for natural distribution
      const noise = 10;
      node.position.x += (Math.random() - 0.5) * noise;
      node.position.y += (Math.random() - 0.5) * noise;
      node.position.z += (Math.random() - 0.5) * noise;
    });
  }

  /**
   * Get all connections for a node
   */
  private getNodeConnections(nodeId: string, edges: SitemapEdge[]): string[] {
    const connections: string[] = [];

    edges.forEach(edge => {
      if (edge.source === nodeId) {
        connections.push(edge.target);
      } else if (edge.target === nodeId) {
        connections.push(edge.source);
      }
    });

    return connections;
  }

  /**
   * Clean up simulation resources
   */
  destroy(): void {
    if (this.simulation) {
      this.simulation.stop();
    }
  }
}