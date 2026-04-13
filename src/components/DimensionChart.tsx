import type { PersonalityDimension } from '../types';
import { DIMENSION_LABELS } from '../types';
import { getDimensionPercentage } from '../utils/scoring';

interface DimensionChartProps {
  dimensions: Record<PersonalityDimension, number>;
}

const DIMENSION_ORDER: PersonalityDimension[] = ['RT', 'TH', 'AM', 'GO', 'DP'];

function RadarChart({ dimensions }: { dimensions: Record<PersonalityDimension, number> }) {
  const size = 280;
  const center = size / 2;
  const radius = 90;
  const maxScore = 20;

  // 计算五边形的顶点坐标
  const getPoint = (index: number, r: number) => {
    const angle = (Math.PI * 2 * index) / 5 - Math.PI / 2;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  // 生成网格线（5个同心五边形）
  const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0];
  const gridPolygons = gridLevels.map((level) => {
    const points = DIMENSION_ORDER.map((_, i) => {
      const p = getPoint(i, radius * level);
      return `${p.x},${p.y}`;
    }).join(' ');
    return points;
  });

  // 计算数据点的位置
  const dataPoints = DIMENSION_ORDER.map((dim, i) => {
    const score = dimensions[dim];
    const r = (score / maxScore) * radius;
    return getPoint(i, r);
  });

  const dataPolygon = dataPoints.map((p) => `${p.x},${p.y}`).join(' ');

  // 标签位置（稍微外移）
  const labelRadius = radius + 30;
  const labelPoints = DIMENSION_ORDER.map((dim, i) => {
    const p = getPoint(i, labelRadius);
    return { x: p.x, y: p.y, label: DIMENSION_LABELS[dim], value: dimensions[dim] };
  });

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* 背景网格 */}
        {gridPolygons.map((points, i) => (
          <polygon
            key={i}
            points={points}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="1"
          />
        ))}

        {/* 从中心到顶点的轴线 */}
        {DIMENSION_ORDER.map((_, i) => {
          const p = getPoint(i, radius);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={p.x}
              y2={p.y}
              stroke="#e5e7eb"
              strokeWidth="1"
            />
          );
        })}

        {/* 数据区域 */}
        <polygon
          points={dataPolygon}
          fill="rgba(59, 130, 246, 0.3)"
          stroke="#3b82f6"
          strokeWidth="2"
          style={{ transition: 'all 0.5s ease' }}
        />

        {/* 数据点 */}
        {dataPoints.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="4"
            fill="#3b82f6"
            stroke="#fff"
            strokeWidth="2"
          />
        ))}

        {/* 标签 */}
        {labelPoints.map((p, i) => (
          <text
            key={i}
            x={p.x}
            y={p.y}
            textAnchor={p.x > center ? 'start' : p.x < center ? 'end' : 'middle'}
            dominantBaseline="middle"
            fontSize="12"
            fill="#6b7280"
          >
            {p.label}
          </text>
        ))}
      </svg>
    </div>
  );
}

export function DimensionChart({ dimensions }: DimensionChartProps) {
  return (
    <div>
      {/* 雷达图 */}
      <RadarChart dimensions={dimensions} />
      {/* 条形图 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {DIMENSION_ORDER.map((dim) => {
          const score = dimensions[dim];
          const percentage = getDimensionPercentage(score);
          return (
            <div key={dim} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '100px', fontSize: '14px', color: '#6b7280', flexShrink: 0 }}>
                {DIMENSION_LABELS[dim]}
              </div>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  style={{
                    flex: 1,
                    height: '8px',
                    backgroundColor: '#e5e7eb',
                    borderRadius: '4px',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${percentage}%`,
                      height: '100%',
                      backgroundColor: '#3b82f6',
                      borderRadius: '4px',
                      transition: 'width 0.5s ease',
                    }}
                  />
                </div>
                <span style={{ fontSize: '14px', fontWeight: 500, color: '#374151', minWidth: '40px' }}>
                  {score}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
