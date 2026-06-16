import { operators, Status } from '../data/factoryData'

const statusLabels: Record<Status, string> = {
  green: '正常',
  yellow: '预警',
  red: '故障',
}

function getProgressColor(rate: number): string {
  if (rate >= 90) return '#4caf50'
  if (rate >= 70) return '#ffb74d'
  return '#ef5350'
}

export default function RightPanel() {
  return (
    <div className="right-panel">
      {operators.map((op) => {
        const rate = (op.count / op.dailyTarget) * 100
        const progressColor = getProgressColor(rate)
        return (
          <div
            key={op.stationId}
            className={`station-card${op.status === 'red' ? ' alarm' : ''}`}
          >
            <div className="station-name">
              <span className={`station-dot ${op.status}`} />
              {op.stationName}
            </div>
            <div className="station-info">
              操作员：<span>{op.operator}</span>
            </div>
            <div className="station-info">
              当前工序：<span>{op.process}</span>
            </div>
            <div className="station-info">
              状态：<span style={{ color: op.status === 'red' ? '#ef5350' : op.status === 'yellow' ? '#ffb74d' : '#4caf50' }}>
                {statusLabels[op.status]}
              </span>
            </div>
            <div className="station-count">{op.count.toLocaleString()}</div>
            <div className="station-progress-wrap">
              <div className="station-progress-header">
                <span className="station-progress-label">目标达成</span>
                <span className="station-progress-value" style={{ color: progressColor }}>
                  {rate.toFixed(1)}%
                </span>
              </div>
              <div className="station-progress-bar">
                <div
                  className="station-progress-fill"
                  style={{
                    width: `${Math.min(rate, 100)}%`,
                    background: `linear-gradient(90deg, ${progressColor}99, ${progressColor})`,
                  }}
                />
              </div>
              <div className="station-progress-info">
                {op.count.toLocaleString()} / {op.dailyTarget.toLocaleString()} 件
              </div>
            </div>
            {op.alert && (
              <div className="station-info" style={{ color: '#ff8a80', marginTop: 2 }}>
                {op.alert}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
