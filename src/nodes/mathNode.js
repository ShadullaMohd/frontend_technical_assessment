import { BaseNode } from './BaseNode';

export const MathNode = ({ id }) => {
  return (
    <BaseNode
      title="Math"
      inputHandles={[
        { id: `${id}-a`, top: '33%' },
        { id: `${id}-b`, top: '66%' },
      ]}
      outputHandles={[
        { id: `${id}-result`, top: '50%' },
      ]}
    >
      <span>Performs a math operation</span>
    </BaseNode>
  );
};
