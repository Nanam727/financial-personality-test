import type { PersonalityResult } from '../types';
import {
  PERSONALITY_TYPE_LABELS,
  PERSONALITY_TYPE_SHORT_DESCS,
  PERSONALITY_TYPE_DESCS,
  PERSONALITY_TYPE_IMAGES,
  PERSONALITY_TYPE_CODES,
} from '../types';
import { DimensionChart } from './DimensionChart';

interface ResultPageProps {
  result: PersonalityResult;
  onRestart: () => void;
}

// 卡片样式
const cardStyle = {
  backgroundColor: '#fff',
  borderRadius: '16px',
  padding: '24px',
  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
  marginBottom: '16px',
};

const secondaryCardStyle = {
  backgroundColor: '#f8faf9',
  borderRadius: '12px',
  padding: '20px',
  border: '1px solid #e8efe9',
  marginBottom: '16px',
};

export function ResultPage({ result, onRestart }: ResultPageProps) {
  const { primaryType, secondaryType, dimensions, timestamp } = result;

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString('zh-CN');
  };

  // 主类型顶部展示
  const renderHeroCard = () => (
    <div style={cardStyle}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ fontSize: '15px', color: '#6b8e7a', marginBottom: '12px' }}>
          你的理财性格类型是：
        </p>
        <h2
          style={{
            fontSize: '32px',
            fontWeight: 700,
            color: '#2d5a3d',
            marginBottom: '8px',
          }}
        >
          {PERSONALITY_TYPE_LABELS[primaryType]}
        </h2>
        <p
          style={{
            fontSize: '20px',
            fontWeight: 600,
            color: '#4a9b5e',
            marginBottom: '20px',
          }}
        >
          {PERSONALITY_TYPE_CODES[primaryType]}
        </p>
        <img
          src={PERSONALITY_TYPE_IMAGES[primaryType]}
          alt={PERSONALITY_TYPE_LABELS[primaryType]}
          style={{
            width: '100%',
            maxWidth: '200px',
            height: 'auto',
            borderRadius: '12px',
            display: 'block',
            margin: '0 auto',
          }}
        />
      </div>
    </div>
  );

  // 次要类型卡片
  const renderSecondaryCard = () => {
    if (!secondaryType) return null;
    return (
      <div style={secondaryCardStyle}>
        <p style={{ fontSize: '13px', color: '#8a9a8f', marginBottom: '8px' }}>
          你的次要类型
        </p>
        <h3
          style={{
            fontSize: '22px',
            fontWeight: 600,
            color: '#4a6b52',
            marginBottom: '4px',
          }}
        >
          {PERSONALITY_TYPE_LABELS[secondaryType]}
        </h3>
        <p style={{ fontSize: '14px', color: '#6b8e7a' }}>
          {PERSONALITY_TYPE_CODES[secondaryType]}
        </p>
      </div>
    );
  };

  // 短描述卡片
  const renderShortDescCard = () => (
    <div style={{ ...cardStyle, textAlign: 'center' }}>
      <p
        style={{
          fontSize: '15px',
          color: '#5a7a62',
          lineHeight: 1.8,
          fontStyle: 'italic',
        }}
      >
        {PERSONALITY_TYPE_SHORT_DESCS[primaryType]}
      </p>
    </div>
  );

  // 详细解读卡片
  const renderDescCard = () => (
    <div style={cardStyle}>
      <h3
        style={{
          fontSize: '18px',
          fontWeight: 600,
          marginBottom: '16px',
          color: '#2d5a3d',
          borderBottom: '2px solid #e8efe9',
          paddingBottom: '12px',
        }}
      >
        该类型的详细解读
      </h3>
      <p style={{ fontSize: '15px', color: '#4a6350', lineHeight: 2 }}>
        {PERSONALITY_TYPE_DESCS[primaryType]}
      </p>
      {secondaryType && (
        <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #e8efe9' }}>
          <h4 style={{ fontSize: '15px', color: '#6b8e7a', marginBottom: '8px' }}>
            次要特征：{PERSONALITY_TYPE_LABELS[secondaryType]}
          </h4>
          <p style={{ fontSize: '14px', color: '#5a7a62', lineHeight: 1.8 }}>
            {PERSONALITY_TYPE_DESCS[secondaryType]}
          </p>
        </div>
      )}
    </div>
  );

  // 五维分析卡片
  const renderDimensionCard = () => (
    <div style={cardStyle}>
      <h3
        style={{
          fontSize: '18px',
          fontWeight: 600,
          marginBottom: '16px',
          color: '#2d5a3d',
          borderBottom: '2px solid #e8efe9',
          paddingBottom: '12px',
        }}
      >
        五维得分分析
      </h3>
      <DimensionChart dimensions={dimensions} />
    </div>
  );

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#f0f7f3',
        padding: '20px 16px',
      }}
    >
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        {/* 顶部标题和日期 */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h1
            style={{
              fontSize: '22px',
              fontWeight: 600,
              color: '#2d5a3d',
              marginBottom: '4px',
            }}
          >
            财务性格测试结果
          </h1>
          <p style={{ fontSize: '13px', color: '#8a9a8f' }}>
            测试日期: {formatDate(timestamp)}
          </p>
        </div>

        {/* 免责声明 */}
        <div
          style={{
            backgroundColor: '#fef9f0',
            borderRadius: '8px',
            padding: '12px 16px',
            marginBottom: '20px',
            border: '1px solid #f5e6d3',
          }}
        >
          <p
            style={{
              fontSize: '12px',
              color: '#9a7a5a',
              textAlign: 'center',
              margin: 0,
            }}
          >
            <strong>免责声明：</strong>本测试仅供参考，不作为投资建议。
          </p>
        </div>

        {/* 主类型展示 */}
        {renderHeroCard()}

        {/* 次要类型 */}
        {renderSecondaryCard()}

        {/* 一句话描述 */}
        {renderShortDescCard()}

        {/* 详细解读 */}
        {renderDescCard()}

        {/* 五维分析 */}
        {renderDimensionCard()}

        {/* 重新测试按钮 */}
        <div style={{ textAlign: 'center', marginTop: '24px', marginBottom: '32px' }}>
          <button
            onClick={onRestart}
            style={{
              padding: '14px 48px',
              fontSize: '16px',
              fontWeight: 600,
              color: '#fff',
              backgroundColor: '#4a9b5e',
              border: 'none',
              borderRadius: '24px',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(74, 155, 94, 0.3)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLButtonElement).style.transform = 'translateY(-2px)';
              (e.target as HTMLButtonElement).style.boxShadow = '0 6px 16px rgba(74, 155, 94, 0.4)';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLButtonElement).style.transform = 'translateY(0)';
              (e.target as HTMLButtonElement).style.boxShadow = '0 4px 12px rgba(74, 155, 94, 0.3)';
            }}
          >
            重新测试
          </button>
        </div>
      </div>
    </div>
  );
}
