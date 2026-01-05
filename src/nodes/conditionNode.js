import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id }) => {
  return (
    <BaseNode
      title="Condition"
      inputHandles={[
        { id: `${id}-input`, top: '50%' },
      ]}
      outputHandles={[
        { id: `${id}-true`, top: '40%' },
        { id: `${id}-false`, top: '60%' },
      ]}
    >
      <span>Conditional routing</span>
    </BaseNode>
  );
};
