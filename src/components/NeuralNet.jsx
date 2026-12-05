import { useState } from 'react';

const LAYERS = [
  {
    name: 'Input',
    label: 'Features',
    x: 32,
    nodes: [
      { id: 'in-0', y: 34, label: 'Input[x1]', detail: 'Embedding patch · 0.82' },
      { id: 'in-1', y: 80, label: 'Input[x2]', detail: 'Feature vector · 0.91' },
      { id: 'in-2', y: 126, label: 'Input[x3]', detail: 'Context norm · 0.74' },
    ],
  },
  {
    name: 'Hidden',
    label: 'ReLU',
    x: 120,
    nodes: [
      { id: 'hid-0', y: 22, label: 'Hidden[h1]', detail: 'ReLU activation · 0.78' },
      { id: 'hid-1', y: 60, label: 'Hidden[h2]', detail: 'ReLU activation · 0.94' },
      { id: 'hid-2', y: 98, label: 'Hidden[h3]', detail: 'ReLU activation · 0.63' },
      { id: 'hid-3', y: 136, label: 'Hidden[h4]', detail: 'ReLU activation · 0.85' },
    ],
  },
  {
    name: 'Output',
    label: 'Softmax',
    x: 208,
    nodes: [
      { id: 'out-0', y: 54, label: 'Output[y1]', detail: 'Softmax conf · 0.94' },
      { id: 'out-1', y: 106, label: 'Output[y2]', detail: 'Softmax conf · 0.06' },
    ],
  },
];

// Build fully-connected synapses between adjacent layers
const EDGES = [];
for (let l = 0; l < LAYERS.length - 1; l++) {
  const fromLayer = LAYERS[l];
  const toLayer = LAYERS[l + 1];
  fromLayer.nodes.forEach((src, sIdx) => {
    toLayer.nodes.forEach((dst, dIdx) => {
      EDGES.push({
        id: `${src.id}-${dst.id}`,
        fromLayer: l,
        fromIdx: sIdx,
        toLayer: l + 1,
        toIdx: dIdx,
        x1: fromLayer.x,
        y1: src.y,
        x2: toLayer.x,
        y2: dst.y,
      });
    });
  });
}

function isEdgeActive(edge, active) {
  if (!active) return false;
  if (active.layer === 0) {
    return (edge.fromLayer === 0 && edge.fromIdx === active.index) || edge.fromLayer === 1;
  }
  if (active.layer === 1) {
    return (
      (edge.fromLayer === 1 && edge.fromIdx === active.index) ||
      (edge.toLayer === 1 && edge.toIdx === active.index)
    );
  }
  // layer === 2 (Output)
  return (edge.toLayer === 2 && edge.toIdx === active.index) || edge.toLayer === 1;
}

function isNodeHighlighted(layerIdx, nodeIdx, active) {
  if (!active) return false;
  if (active.layer === layerIdx && active.index === nodeIdx) return true;
  if (active.layer === 0) return layerIdx >= 1;
  if (active.layer === 1) return layerIdx !== 1;
  return layerIdx <= 1;
}

export default function NeuralNet() {
  const [active, setActive] = useState({ layer: 1, index: 1 });
  const activeNode = active ? LAYERS[active.layer].nodes[active.index] : null;

  return (
    <div className="w-full flex flex-col items-center gap-2 select-none my-3">
      {/* Interactive SVG Graph */}
      <div className="w-full rounded-xl bg-bg-deep/70 border border-border-primary/70 px-3 py-2">
        <svg
          viewBox="0 0 240 160"
          className="w-full h-36 overflow-visible"
          role="img"
          aria-label="Interactive 3-layer neural network forward pass visualizer"
        >
          <defs>
            <linearGradient id="synapse-active" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="50%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>

          {/* Layer Headers */}
          {LAYERS.map((layer) => (
            <text
              key={layer.name}
              x={layer.x}
              y={10}
              textAnchor="middle"
              className="fill-text-ghost text-[7px] font-mono uppercase tracking-wider"
            >
              {layer.label}
            </text>
          ))}

          {/* Synapses */}
          {EDGES.map((edge) => {
            const highlighted = isEdgeActive(edge, active);
            return (
              <line
                key={edge.id}
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
                stroke={highlighted ? 'url(#synapse-active)' : 'currentColor'}
                className={highlighted ? '' : 'text-border-secondary/50'}
                strokeWidth={highlighted ? 1.5 : 0.7}
                strokeOpacity={highlighted ? 0.9 : 0.45}
                style={{ transition: 'stroke-opacity 220ms ease, stroke-width 220ms ease' }}
              />
            );
          })}

          {/* Neurons */}
          {LAYERS.map((layer, layerIdx) =>
            layer.nodes.map((node, nodeIdx) => {
              const isSelected = active?.layer === layerIdx && active?.index === nodeIdx;
              const isLit = isNodeHighlighted(layerIdx, nodeIdx, active);
              const colorClass =
                layerIdx === 0
                  ? 'text-[#0891b2] dark:text-[#06b6d4]'
                  : layerIdx === 1
                  ? 'text-[#4f46e5] dark:text-[#818cf8]'
                  : 'text-[#059669] dark:text-[#10b981]';

              return (
                <g
                  key={node.id}
                  tabIndex={0}
                  role="button"
                  aria-label={`Trace signal through ${node.label}`}
                  onMouseEnter={() => setActive({ layer: layerIdx, index: nodeIdx })}
                  onFocus={() => setActive({ layer: layerIdx, index: nodeIdx })}
                  onClick={() => setActive({ layer: layerIdx, index: nodeIdx })}
                  className={`cursor-pointer outline-none ${colorClass}`}
                >
                  {/* Halo */}
                  <circle
                    cx={layer.x}
                    cy={node.y}
                    r={isSelected ? 11 : 8}
                    fill="currentColor"
                    fillOpacity={isSelected ? 0.25 : 0}
                    style={{ transition: 'all 200ms ease' }}
                  />
                  {/* Core Neuron */}
                  <circle
                    cx={layer.x}
                    cy={node.y}
                    r={isSelected ? 6.2 : isLit ? 5 : 4}
                    fill={isLit ? 'currentColor' : 'var(--bg-card)'}
                    stroke="currentColor"
                    strokeWidth={isSelected ? 2 : 1.3}
                    strokeOpacity={isLit ? 1 : 0.75}
                    style={{ transition: 'all 200ms ease' }}
                  />
                </g>
              );
            })
          )}
        </svg>
      </div>

      {/* Interactive Telemetry Readout */}
      <div className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-bg-subtle/80 border border-border-primary text-[10px] font-mono">
        <span className="text-text-primary font-semibold">
          {activeNode ? activeNode.label : 'Interactive Graph'}
        </span>
        <span className="text-text-dim truncate ml-2">
          {activeNode ? activeNode.detail : 'Hover neuron to trace pass'}
        </span>
      </div>
    </div>
  );
}
