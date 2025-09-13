import { GraphNode, GraphEdge } from '../types';

export class ForceSimulation {
  private nodes: GraphNode[] = [];
  private edges: GraphEdge[] = [];
  private width: number;
  private height: number;
  private alpha = 1;
  private alphaDecay = 0.01;
  private velocityDecay = 0.8;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  setNodes(nodes: GraphNode[]): this {
    this.nodes = nodes;
    return this;
  }

  setEdges(edges: GraphEdge[]): this {
    this.edges = edges;
    return this;
  }

  tick(): void {
    this.alpha = Math.max(0, this.alpha - this.alphaDecay);
    
    // Apply forces
    this.applyCenteringForce();
    this.applyRepulsionForce();
    this.applyLinkForce();
    this.applyBoundaryForce();
    
    // Update positions
    this.nodes.forEach(node => {
      node.vx *= this.velocityDecay;
      node.vy *= this.velocityDecay;
      node.x += node.vx * this.alpha;
      node.y += node.vy * this.alpha;
    });
  }

  private applyCenteringForce(): void {
    const centerX = this.width / 2;
    const centerY = this.height / 2;
    const strength = 0.02;
    
    this.nodes.forEach(node => {
      node.vx += (centerX - node.x) * strength * this.alpha;
      node.vy += (centerY - node.y) * strength * this.alpha;
    });
  }

  private applyRepulsionForce(): void {
    const strength = -80;
    
    for (let i = 0; i < this.nodes.length; i++) {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const nodeA = this.nodes[i];
        const nodeB = this.nodes[j];
        
        const dx = nodeB.x - nodeA.x;
        const dy = nodeB.y - nodeA.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance > 0) {
          const force = strength / Math.max(distance * distance, 100);
          const fx = (dx / distance) * force * this.alpha;
          const fy = (dy / distance) * force * this.alpha;
          
          nodeA.vx -= fx;
          nodeA.vy -= fy;
          nodeB.vx += fx;
          nodeB.vy += fy;
        }
      }
    }
  }

  private applyLinkForce(): void {
    this.edges.forEach(edge => {
      const dx = edge.target.x - edge.source.x;
      const dy = edge.target.y - edge.source.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const targetDistance = 150;
      
      if (distance > 0) {
        const force = (distance - targetDistance) * edge.strength * this.alpha * 0.1;
        const fx = (dx / distance) * force * 0.3;
        const fy = (dy / distance) * force * 0.3;
        
        edge.source.vx += fx;
        edge.source.vy += fy;
        edge.target.vx -= fx;
        edge.target.vy -= fy;
      }
    });
  }

  private applyBoundaryForce(): void {
    const padding = 80;
    const strength = 0.05;
    
    this.nodes.forEach(node => {
      if (node.x < padding) {
        node.vx += (padding - node.x) * strength;
      } else if (node.x > this.width - padding) {
        node.vx += (this.width - padding - node.x) * strength;
      }
      
      if (node.y < padding) {
        node.vy += (padding - node.y) * strength;
      } else if (node.y > this.height - padding) {
        node.vy += (this.height - padding - node.y) * strength;
      }
    });
  }

  restart(): this {
    this.alpha = 0.3;
    return this;
  }

  getAlpha(): number {
    return this.alpha;
  }
}