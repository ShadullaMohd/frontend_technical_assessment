import { BaseNode } from './BaseNode';

export const MergeNode = ({ id }) => {
  return (
    <BaseNode
      title="Merge"
      inputHandles={[
        { id: `${id}-left`, top: '40%' },
        { id: `${id}-right`, top: '60%' },
      ]}
      outputHandles={[
        { id: `${id}-merged`, top: '50%' },
      ]}
    >
      <span>Merges two inputs</span>
    </BaseNode>
  );
};
