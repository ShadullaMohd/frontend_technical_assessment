import { BaseNode } from './BaseNode';

export const LoggerNode = ({ id }) => {
  return (
    <BaseNode
      title="Logger"
      inputHandles={[
        { id: `${id}-input`, top: '50%' },
      ]}
    >
      <span>Logs input data</span>
    </BaseNode>
  );
};
