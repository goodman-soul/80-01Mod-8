import type { RiskAlert } from '../../types/patrol';
import './index.less';

interface Props {
  alerts: RiskAlert[];
  onClose: () => void;
}

function formatTimeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes}分钟前`;
  const hours = Math.floor(minutes / 60);
  return `${hours}小时前`;
}

export default function RiskPanel({ alerts, onClose }: Props) {
  return (
    <div className="risk-panel-overlay" onClick={onClose}>
      <div className="risk-panel" onClick={(e) => e.stopPropagation()}>
        <div className="risk-panel-header">
          <div className="risk-panel-title">
            <span className="risk-icon">⚠️</span>
            <h2>风险预警面板</h2>
            <span className="alert-count">{alerts.length}</span>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="risk-panel-body">
          <div className="risk-summary">
            <div className="summary-card summary-danger">
              <span className="summary-number">{alerts.length}</span>
              <span className="summary-label">待处理预警</span>
            </div>
            <div className="summary-card summary-family">
              <span className="summary-number">{alerts.filter(a => a.notifiedFamily).length}</span>
              <span className="summary-label">已通知家属</span>
            </div>
            <div className="summary-card summary-manager">
              <span className="summary-number">{alerts.filter(a => a.notifiedManager).length}</span>
              <span className="summary-label">已通知管家</span>
            </div>
          </div>

          <div className="alert-list">
            {alerts.map((alert) => (
              <div key={alert.id} className="alert-card">
                <div className="alert-card-header">
                  <div className="alert-elder">
                    <div className="alert-avatar">
                      {alert.elderName.slice(-2)}
                    </div>
                    <div className="alert-elder-info">
                      <span className="alert-elder-name">{alert.elderName}</span>
                      <span className="alert-elder-addr">{alert.elderAddress}</span>
                    </div>
                  </div>
                  <div className="alert-level">
                    <span className="level-badge level-danger">高风险</span>
                  </div>
                </div>

                <div className="alert-reason">
                  <span className="reason-icon">🚨</span>
                  <span>{alert.reason}（连续{alert.consecutiveNoAnswer}次无人应答）</span>
                </div>

                <div className="alert-time">
                  <span className="time-icon">🕐</span>
                  <span>预警时间：{formatTimeAgo(alert.createdAt)}</span>
                </div>

                <div className="alert-notifications">
                  <div className={`notification-item ${alert.notifiedFamily ? 'done' : 'pending'}`}>
                    <span className="notification-status">
                      {alert.notifiedFamily ? '✓' : '○'}
                    </span>
                    <span className="notification-label">家属通知</span>
                    <span className="notification-detail">
                      {alert.notifiedFamily ? '已通知' : '待通知'}
                    </span>
                  </div>
                  <div className={`notification-item ${alert.notifiedManager ? 'done' : 'pending'}`}>
                    <span className="notification-status">
                      {alert.notifiedManager ? '✓' : '○'}
                    </span>
                    <span className="notification-label">片区管家</span>
                    <span className="notification-detail">
                      {alert.notifiedManager ? '已通知' : '待通知'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
