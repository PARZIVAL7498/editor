import { NodeType } from '@/types/schema';

export function getDefaultConfig(type: NodeType): Record<string, any> {
  switch (type) {
    case 'llm':
      return {
        prompt_template: 'Process input: {user_input}',
        output_key: 'response',
        model_name: 'gpt-4o-mini',
        temperature: 0.0,
      };
    case 'condition':
      return {
        state_key: 'category',
        mappings: {
          technical: '',
          general: '',
        },
        default_target: '',
      };
    case 'tool':
      return {
        action: 'api_fetch',
        output_key: 'tool_output',
      };
    case 'human_input':
      return {
        prompt_message: 'User review required for output.',
        output_key: 'human_feedback',
      };
    default:
      return {};
  }
}
