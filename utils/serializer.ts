import { Node, Edge } from '@xyflow/react';
import { GraphSpec, NodeSpec, EdgeSpec, NodeType, StateFieldSpec, CustomNodeData } from '@/types/schema';

/**
 * Serializes React Flow nodes and edges into the exact GraphSpec JSON schema.
 */
export function serializeGraph(
  nodes: Node[],
  edges: Edge[],
  entryPoint: string,
  stateSchema: Record<string, StateFieldSpec>
): GraphSpec {
  // 1. Serialize Nodes
  const nodeSpecs: NodeSpec[] = nodes.map((node) => {
    const data = node.data as unknown as CustomNodeData;
    return {
      id: node.id,
      type: data.nodeType || 'llm',
      config: data.config || {},
    };
  });

  // 2. Serialize Edges
  const edgeSpecs: EdgeSpec[] = [];

  // Group edges by source node
  const edgesBySource = new Map<string, Edge[]>();
  for (const edge of edges) {
    if (!edgesBySource.has(edge.source)) {
      edgesBySource.set(edge.source, []);
    }
    edgesBySource.get(edge.source)!.push(edge);
  }

  for (const node of nodes) {
    const data = node.data as unknown as CustomNodeData;
    const nodeType = data.nodeType || 'llm';
    const outgoing = edgesBySource.get(node.id) || [];

    if (nodeType === 'condition') {
      // Build single EdgeSpec with ConditionSpec for condition node
      const config = data.config || {};
      const mappings: Record<string, string> = { ...(config.mappings || {}) };
      let defaultTarget: string | undefined = config.default_target || undefined;

      // Inspect canvas edges attached to this condition node
      for (const edge of outgoing) {
        const edgeData = edge.data as { conditionValue?: string; isDefaultTarget?: boolean } | undefined;
        if (edgeData?.isDefaultTarget) {
          defaultTarget = edge.target;
        } else if (edgeData?.conditionValue) {
          mappings[edgeData.conditionValue] = edge.target;
        } else if (edge.label && edge.label !== 'DEFAULT') {
          mappings[String(edge.label)] = edge.target;
        }
      }

      edgeSpecs.push({
        source: node.id,
        condition: {
          state_key: config.state_key || 'category',
          mappings,
          default_target: defaultTarget,
        },
      });
    } else {
      // Direct edges for standard nodes
      for (const edge of outgoing) {
        edgeSpecs.push({
          source: edge.source,
          target: edge.target,
        });
      }
    }
  }

  return {
    state_schema: stateSchema,
    entry_point: entryPoint || (nodes[0]?.id ?? 'start'),
    nodes: nodeSpecs,
    edges: edgeSpecs,
  };
}

/**
 * Reconstructs React Flow nodes and edges from a backend GraphSpec JSON object.
 */
export function deserializeGraph(graphSpec: GraphSpec): {
  nodes: Node[];
  edges: Edge[];
  entryPoint: string;
  stateSchema: Record<string, StateFieldSpec>;
} {
  const entryPoint = graphSpec.entry_point || graphSpec.nodes[0]?.id || '';
  const stateSchema = graphSpec.state_schema || {};

  // Auto-layout grid helper
  const nodesPerRow = 3;
  const nodes: Node[] = graphSpec.nodes.map((nodeSpec, idx) => {
    const row = Math.floor(idx / nodesPerRow);
    const col = idx % nodesPerRow;

    return {
      id: nodeSpec.id,
      type: 'customNode',
      position: {
        x: 100 + col * 320,
        y: 80 + row * 220,
      },
      data: {
        label: `${nodeSpec.type.toUpperCase()} Node`,
        nodeType: nodeSpec.type,
        config: nodeSpec.config || {},
        isEntryPoint: nodeSpec.id === entryPoint,
      },
    };
  });

  const edges: Edge[] = [];

  for (const edgeSpec of graphSpec.edges) {
    const source = edgeSpec.source;

    if (edgeSpec.condition) {
      const cond = edgeSpec.condition;

      // Reconstruct conditional edges from mappings dictionary
      for (const [val, target] of Object.entries(cond.mappings || {})) {
        edges.push({
          id: `e_${source}_${target}_${val}`,
          source,
          target,
          label: val,
          animated: true,
          style: { stroke: '#10b981', strokeWidth: 2 },
          labelStyle: { fill: '#10b981', fontWeight: 700, fontSize: 11 },
          labelBgStyle: { fill: '#022c22', fillOpacity: 0.9, rx: 6, ry: 6 },
          data: { conditionValue: val, isDefaultTarget: false },
        });
      }

      // Reconstruct default target edge
      if (cond.default_target) {
        edges.push({
          id: `e_${source}_${cond.default_target}_default`,
          source,
          target: cond.default_target,
          label: 'DEFAULT',
          animated: true,
          style: { stroke: '#10b981', strokeWidth: 2 },
          labelStyle: { fill: '#10b981', fontWeight: 700, fontSize: 11 },
          labelBgStyle: { fill: '#022c22', fillOpacity: 0.9, rx: 6, ry: 6 },
          data: { isDefaultTarget: true },
        });
      }
    } else if (edgeSpec.target) {
      edges.push({
        id: `e_${source}_${edgeSpec.target}`,
        source,
        target: edgeSpec.target,
        animated: true,
        style: { stroke: '#06b6d4', strokeWidth: 2 },
      });
    }
  }

  return { nodes, edges, entryPoint, stateSchema };
}
