/**
 * TypeScript definitions matching backend Pydantic schema field-for-field.
 */

export type NodeType = 'llm' | 'tool' | 'condition' | 'human_input';

export interface StateFieldSpec {
  type: string;
  default?: any;
  description?: string;
}

export interface ConditionSpec {
  state_key: string;
  mappings: Record<string, string>;
  default_target?: string;
}

export interface NodeSpec {
  id: string;
  type: NodeType;
  config: Record<string, any>;
}

export interface EdgeSpec {
  source: string;
  target?: string;
  condition?: ConditionSpec;
}

export interface GraphSpec {
  nodes: NodeSpec[];
  edges: EdgeSpec[];
  entry_point: string;
  state_schema: Record<string, StateFieldSpec>;
}

/**
 * Data stored in React Flow node's data property.
 */
export interface CustomNodeData {
  label: string;
  nodeType: NodeType;
  config: Record<string, any>;
  isEntryPoint?: boolean;
  [key: string]: unknown;
}
