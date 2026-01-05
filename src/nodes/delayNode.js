import { BaseNode } from './BaseNode';

export const DelayNode = ({ id }) => {
  return (
    <BaseNode
      title="Delay"
      inputHandles={[
        { id: `${id}-input`, top: '50%' },
      ]}
      outputHandles={[
        { id: `${id}-output`, top: '50%' },
      ]}
    >
      <span>Adds a delay</span>
    </BaseNode>
  );
};
