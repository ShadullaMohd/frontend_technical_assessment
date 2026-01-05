// BaseNode.js
import { Handle, Position } from 'reactflow';
import './nodes.css';

export const BaseNode = ({
  title,
  children,
  inputHandles = [],
  outputHandles = [],
  width = 220,
  minHeight = 80,
}) => {
  return (
    <div
      className="node"
      style={{ width, minHeight }}
    >
      <div className="node-header">{title}</div>

      <div className="node-content">
        {children}
      </div>

      {/* Input Handles */}
      {inputHandles.map((handle) => (
        <Handle
          key={handle.id}
          type="target"
          position={Position.Left}
          id={handle.id}
          style={{ top: handle.top }}
        />
      ))}

      {/* Output Handles */}
      {outputHandles.map((handle) => (
        <Handle
          key={handle.id}
          type="source"
          position={Position.Right}
          id={handle.id}
          style={{ top: handle.top }}
        />
      ))}
    </div>
  );
};
