// llmNode.js
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      title="LLM"
      inputHandles={[
        { id: `${id}-system`, top: '33%' },
        { id: `${id}-prompt`, top: '66%' },
      ]}
      outputHandles={[
        { id: `${id}-response`, top: '50%' },
      ]}
    >
      <span>This is a LLM.</span>
    </BaseNode>
  );
};
