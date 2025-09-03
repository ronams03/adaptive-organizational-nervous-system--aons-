
import React from 'react';
import { ORG_NODES, ORG_LINKS } from '../constants';
import type { OrgNode } from '../types';

const OrgNetwork: React.FC = () => {
    const nodeMap = ORG_NODES.reduce((acc, node) => {
        acc[node.id] = node;
        return acc;
    }, {} as Record<string, OrgNode>);

    return (
        <div className="w-full h-80 relative">
            <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                        <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>
                {ORG_LINKS.map((link, i) => {
                    const sourceNode = nodeMap[link.source];
                    const targetNode = nodeMap[link.target];
                    if (!sourceNode || !targetNode) return null;
                    return (
                        <line
                            key={i}
                            x1={sourceNode.cx}
                            y1={sourceNode.cy}
                            x2={targetNode.cx}
                            y2={targetNode.cy}
                            stroke="rgba(0, 246, 255, 0.2)"
                            strokeWidth="0.5"
                            className="animate-flow"
                            strokeDasharray="5 5"
                        />
                    );
                })}
                {ORG_NODES.map(node => (
                    <g key={node.id} transform={`translate(${node.cx}, ${node.cy})`}>
                        <circle
                            r={node.size}
                            fill={node.id === 'core' ? '#8A2BE2' : '#00f6ff'}
                            stroke={node.id === 'core' ? '#c084fc' : '#67e8f9'}
                            strokeWidth="0.5"
                            className={node.id === 'core' ? 'animate-pulse' : 'animate-pulse-slow'}
                            style={{ filter: 'url(#glow)' }}
                        />
                        <text
                            textAnchor="middle"
                            y={node.size + 5}
                            fontSize="4"
                            fill="#cbd5e1"
                            className="font-sans"
                        >
                            {node.label}
                        </text>
                    </g>
                ))}
            </svg>
        </div>
    );
};

export default OrgNetwork;
