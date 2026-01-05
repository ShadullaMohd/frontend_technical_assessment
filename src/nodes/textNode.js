// textNode.js
import { useEffect, useRef, useState } from 'react';
import { BaseNode } from './BaseNode';

const VARIABLE_REGEX = /{{\s*([a-zA-Z_$][\w$]*)\s*}}/g;

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  // Auto resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + 'px';
    }
  }, [text]);

  // Extract variables from {{variable}}
  useEffect(() => {
    const matches = [...text.matchAll(VARIABLE_REGEX)];
    const uniqueVars = [...new Set(matches.map(m => m[1]))];
    setVariables(uniqueVars);
  }, [text]);

  return (
    <BaseNode
      title="Text"
      inputHandles={variables.map((v, i) => ({
        id: `${id}-${v}`,
        top: `${((i + 1) * 100) / (variables.length + 1)}%`,
      }))}
      outputHandles={[
        { id: `${id}-output`, top: '50%' },
      ]}
      minHeight={variables.length ? 120 : 80}
    >
      <label>
        Text:
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            width: '100%',
            resize: 'none',
            boxSizing: 'border-box',
          }}
        />
      </label>
    </BaseNode>
  );
};
