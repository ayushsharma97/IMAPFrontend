import React from 'react';

export default function Timeline({ nodes = [] }) {
  if (!nodes.length) return <div className="muted">No Received headers found</div>;
  return (
    <ol className="timeline">
      {nodes.map((n, idx) => (
        <li key={n.id}>
          <div className="dot">{idx+1}</div>
          <div className="text"><pre>{n.text}</pre></div>
        </li>
      ))}
    </ol>
  );
}
