import { useState, useEffect, useCallback } from 'react';
import { patrolApi } from '../../services/api';
import type { MapElder, PatrolStats, RiskAlert, VisitType } from '../../types/patrol';
import VisitModal from '../../components/VisitModal';
import RiskPanel from '../../components/RiskPanel';
import './index.less';

const VISIT_TYPE_LABELS: Record<VisitType, string> = {
  phone: '电话问候',
  door: '上门确认',
  observe: '重点观察',
};

const VISIT_TYPE_ICONS: Record<VisitType, string> = {
  phone: '📞',
  door: '🏠',
  observe: '👁',
};

function formatTime(date: Date) {
  return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
}

function getMarkerClass(mapElder: MapElder): string {
  const { elder, task } = mapElder;
  if (elder.riskLevel === 'red') return 'marker-risk';
  if (task?.status === 'completed') return 'marker-completed';
  if (elder.riskLevel === 'yellow') return 'marker-warning';
  if (!task) return 'marker-idle';
  return `marker-${task.type}`;
}

function getMarkerLabel(mapElder: MapElder): string {
  const { elder, task } = mapElder;
  if (elder.riskLevel === 'red') return '⚠';
  if (task?.status === 'completed') return '✓';
  if (!task) return '';
  return VISIT_TYPE_ICONS[task.type];
}

export default function PatrolMap() {
  const [mapElders, setMapElders] = useState<MapElder[]>([]);
  const [stats, setStats] = useState<PatrolStats | null>(null);
  const [riskAlerts, setRiskAlerts] = useState<RiskAlert[]>([]);
  const [selectedElder, setSelectedElder] = useState<MapElder | null>(null);
  const [showVisitModal, setShowVisitModal] = useState(false);
  const [showRiskPanel, setShowRiskPanel] = useState(false);
  const [filterType, setFilterType] = useState<VisitType | 'all'>('all');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const [hoveredElder, setHoveredElder] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const [elders, statsData, alerts] = await Promise.all([
        patrolApi.getMapElders(),
        patrolApi.getStats(),
        patrolApi.getRiskAlerts(),
      ]);
      setMapElders(elders);
      setStats(statsData);
      setRiskAlerts(alerts);
    } catch {
      console.error('Failed to fetch patrol data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [fetchData]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleElderClick = (mapElder: MapElder) => {
    setSelectedElder(mapElder);
  };

  const handleStartVisit = () => {
    if (selectedElder?.task && selectedElder.task.status === 'pending') {
      setShowVisitModal(true);
    }
  };

  const handleVisitComplete = () => {
    setShowVisitModal(false);
    setSelectedElder(null);
    fetchData();
  };

  const filteredElders = mapElders.filter((me) => {
    if (filterType === 'all') return true;
    return me.task?.type === filterType;
  });

  const pendingElders = mapElders.filter(
    (me) => me.task?.status === 'pending',
  );
  const routeElders = pendingElders.filter((me) => {
    if (filterType === 'all') return true;
    return me.task?.type === filterType;
  });

  if (loading) {
    return (
      <div className="patrol-loading">
        <div className="loading-spinner" />
        <p>正在加载巡访数据...</p>
      </div>
    );
  }

  return (
    <div className="patrol-map-page">
      <header className="patrol-header">
        <div className="header-left">
          <div className="header-title">
            <span className="title-icon">🌙</span>
            <h1>夜间独居老人巡访</h1>
          </div>
          <div className="header-time">
            <span className="time-date">{currentTime.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' })}</span>
            <span className="time-clock">{formatTime(currentTime)}</span>
          </div>
        </div>
        <div className="header-stats">
          <div className="stat-item stat-pending">
            <span className="stat-number">{stats?.pendingCount || 0}</span>
            <span className="stat-label">待巡访</span>
          </div>
          <div className="stat-item stat-completed">
            <span className="stat-number">{stats?.completedCount || 0}</span>
            <span className="stat-label">已完成</span>
          </div>
          <div className="stat-item stat-risk" onClick={() => setShowRiskPanel(true)}>
            <span className="stat-number">{stats?.riskCount || 0}</span>
            <span className="stat-label">风险预警</span>
          </div>
        </div>
      </header>

      {riskAlerts.length > 0 && (
        <div className="risk-banner" onClick={() => setShowRiskPanel(true)}>
          <div className="risk-banner-pulse" />
          <span className="risk-banner-icon">⚠️</span>
          <span className="risk-banner-text">
            {riskAlerts.length}位老人存在风险预警，请及时处理
          </span>
          <span className="risk-banner-action">查看详情 →</span>
        </div>
      )}

      <div className="patrol-body">
        <div className="map-section">
          <div className="map-toolbar">
            <div className="filter-group">
              <button
                className={`filter-btn ${filterType === 'all' ? 'active' : ''}`}
                onClick={() => setFilterType('all')}
              >
                全部
              </button>
              <button
                className={`filter-btn filter-phone ${filterType === 'phone' ? 'active' : ''}`}
                onClick={() => setFilterType('phone')}
              >
                📞 电话问候
              </button>
              <button
                className={`filter-btn filter-door ${filterType === 'door' ? 'active' : ''}`}
                onClick={() => setFilterType('door')}
              >
                🏠 上门确认
              </button>
              <button
                className={`filter-btn filter-observe ${filterType === 'observe' ? 'active' : ''}`}
                onClick={() => setFilterType('observe')}
              >
                👁 重点观察
              </button>
            </div>
            <div className="map-legend">
              <span className="legend-item"><i className="legend-dot legend-phone" />电话</span>
              <span className="legend-item"><i className="legend-dot legend-door" />上门</span>
              <span className="legend-item"><i className="legend-dot legend-observe" />观察</span>
              <span className="legend-item"><i className="legend-dot legend-completed" />完成</span>
              <span className="legend-item"><i className="legend-dot legend-risk" />风险</span>
            </div>
          </div>

          <div className="community-map">
            <svg className="route-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.2" />
                </pattern>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="0.5" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />

              {[1,2,3,4,5].map(row => (
                [1,2].map(col => (
                  <g key={`b-${row}-${col}`}>
                    <rect
                      x={col === 1 ? 15 : 31}
                      y={row * 16 + 2}
                      width={12}
                      height={11}
                      rx={0.8}
                      fill="rgba(255,255,255,0.04)"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth={0.3}
                    />
                  </g>
                ))
              ))}
              {[6,7,8,9].map(row => (
                [1,2].map(col => (
                  <g key={`b-${row}-${col}`}>
                    <rect
                      x={col === 1 ? 47 : 63}
                      y={(row - 5) * 16 + 2}
                      width={12}
                      height={11}
                      rx={0.8}
                      fill="rgba(255,255,255,0.04)"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth={0.3}
                    />
                  </g>
                ))
              ))}
              {[7,8].map(row => (
                [1,2].map(col => (
                  <g key={`b-${row + 2}-${col}`}>
                    <rect
                      x={col === 1 ? 79 : 79}
                      y={(row - 5) * 16 + 2 + (col === 2 ? 32 : 0)}
                      width={12}
                      height={11}
                      rx={0.8}
                      fill="rgba(255,255,255,0.04)"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth={0.3}
                    />
                  </g>
                ))
              ))}

              {[3, 6, 9, 12, 15].map(i => (
                <line
                  key={`road-h-${i}`}
                  x1={0} y1={i * 6} x2={100} y2={i * 6}
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth={1}
                  strokeDasharray="2,4"
                />
              ))}
              {[3, 6, 9].map(i => (
                <line
                  key={`road-v-${i}`}
                  x1={i * 12 + 6} y1={0} x2={i * 12 + 6} y2={100}
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth={1}
                  strokeDasharray="2,4"
                />
              ))}

              {routeElders.length > 1 && (
                <polyline
                  points={routeElders
                    .sort((a, b) => (a.task?.order || 0) - (b.task?.order || 0))
                    .map((me) => `${me.position.x},${me.position.y}`)
                    .join(' ')}
                  fill="none"
                  stroke="rgba(100,180,255,0.3)"
                  strokeWidth={0.4}
                  strokeDasharray="1,1.5"
                  filter="url(#glow)"
                />
              )}

              {filteredElders.map((me) => (
                <g
                  key={me.elder.id}
                  className={`map-marker ${getMarkerClass(me)} ${hoveredElder === me.elder.id ? 'hovered' : ''}`}
                  transform={`translate(${me.position.x}, ${me.position.y})`}
                  onClick={() => handleElderClick(me)}
                  onMouseEnter={() => setHoveredElder(me.elder.id)}
                  onMouseLeave={() => setHoveredElder(null)}
                >
                  {me.elder.riskLevel === 'red' && (
                    <circle r={3.5} fill="none" stroke="rgba(255,60,60,0.3)" strokeWidth={0.3}>
                      <animate attributeName="r" values="2.5;4;2.5" dur="2s" repeatCount="indefinite" />
                      <animate attributeName="stroke-opacity" values="0.5;0.1;0.5" dur="2s" repeatCount="indefinite" />
                    </circle>
                  )}
                  <circle r={2.2} className="marker-bg" />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={1.8}
                    className="marker-icon"
                  >
                    {getMarkerLabel(me)}
                  </text>
                  {(hoveredElder === me.elder.id || selectedElder?.elder.id === me.elder.id) && (
                    <>
                      <rect
                        x={-12} y={-8}
                        width={24} height={4.5}
                        rx={0.5}
                        fill="rgba(10,15,30,0.92)"
                        stroke="rgba(100,180,255,0.3)"
                        strokeWidth={0.2}
                      />
                      <text
                        y={-6.2}
                        textAnchor="middle"
                        fontSize={1.6}
                        fill="white"
                        fontWeight={500}
                      >
                        {me.elder.name}
                      </text>
                      {me.task && (
                        <text
                          y={-4.2}
                          textAnchor="middle"
                          fontSize={1.2}
                          fill="rgba(255,255,255,0.6)"
                        >
                          {VISIT_TYPE_LABELS[me.task.type]}
                        </text>
                      )}
                    </>
                  )}
                </g>
              ))}
            </svg>

            <div className="map-labels">
              <span className="map-label" style={{ left: '18%', top: '5%' }}>1栋</span>
              <span className="map-label" style={{ left: '18%', top: '21%' }}>3栋</span>
              <span className="map-label" style={{ left: '18%', top: '37%' }}>5栋</span>
              <span className="map-label" style={{ left: '18%', top: '53%' }}>7栋</span>
              <span className="map-label" style={{ left: '18%', top: '69%' }}>9栋</span>
              <span className="map-label" style={{ left: '50%', top: '13%' }}>2栋</span>
              <span className="map-label" style={{ left: '50%', top: '37%' }}>6栋</span>
              <span className="map-label" style={{ left: '67%', top: '29%' }}>4栋</span>
              <span className="map-label" style={{ left: '67%', top: '61%' }}>8栋</span>
              <span className="map-label" style={{ left: '83%', top: '61%' }}>8栋西</span>
            </div>
          </div>
        </div>

        <aside className="sidebar">
          <div className="sidebar-section">
            <h3 className="sidebar-title">
              <span className="title-dot pending" />
              待巡访任务
              <span className="task-count">{pendingElders.length}</span>
            </h3>
            <div className="task-list">
              {pendingElders
                .sort((a, b) => (a.task?.order || 0) - (b.task?.order || 0))
                .map((me) => (
                  <div
                    key={me.elder.id}
                    className={`task-card ${selectedElder?.elder.id === me.elder.id ? 'selected' : ''} ${me.elder.riskLevel === 'red' ? 'risk' : ''}`}
                    onClick={() => handleElderClick(me)}
                  >
                    <div className="task-card-left">
                      <span className={`task-type-badge type-${me.task?.type}`}>
                        {VISIT_TYPE_ICONS[me.task?.type || 'phone']}
                      </span>
                    </div>
                    <div className="task-card-center">
                      <div className="task-elder-name">
                        {me.elder.name}
                        {me.elder.riskLevel === 'red' && <span className="risk-tag">风险</span>}
                        {me.elder.riskLevel === 'yellow' && <span className="warn-tag">关注</span>}
                      </div>
                      <div className="task-elder-addr">{me.elder.address}</div>
                      <div className="task-elder-info">
                        {me.elder.age}岁 · {me.task?.caregiverName}
                      </div>
                    </div>
                    <div className="task-card-right">
                      <span className="task-order">#{me.task?.order}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {selectedElder && (
            <div className="sidebar-section elder-detail">
              <h3 className="sidebar-title">
                <span className="title-dot info" />
                老人详情
                <button className="close-btn" onClick={() => setSelectedElder(null)}>✕</button>
              </h3>
              <div className="elder-info-card">
                <div className="elder-info-header">
                  <div className={`elder-avatar risk-${selectedElder.elder.riskLevel}`}>
                    {selectedElder.elder.name.slice(-2)}
                  </div>
                  <div className="elder-info-basic">
                    <div className="elder-name">
                      {selectedElder.elder.name}
                      <span className="elder-age">{selectedElder.elder.age}岁</span>
                      <span className={`elder-risk risk-${selectedElder.elder.riskLevel}`}>
                        {selectedElder.elder.riskLevel === 'red' ? '高风险' : selectedElder.elder.riskLevel === 'yellow' ? '关注' : '正常'}
                      </span>
                    </div>
                    <div className="elder-addr">{selectedElder.elder.address}</div>
                  </div>
                </div>
                <div className="elder-info-grid">
                  <div className="info-row">
                    <span className="info-label">健康状况</span>
                    <span className="info-value">{selectedElder.elder.healthNotes}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">联系电话</span>
                    <span className="info-value">{selectedElder.elder.phone}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">家属联系</span>
                    <span className="info-value">{selectedElder.elder.familyContact.name}({selectedElder.elder.familyContact.relation}) {selectedElder.elder.familyContact.phone}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">片区管家</span>
                    <span className="info-value">{selectedElder.elder.areaManager.name} {selectedElder.elder.areaManager.phone}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">今晚任务</span>
                    <span className="info-value">
                      {selectedElder.task ? VISIT_TYPE_LABELS[selectedElder.task.type] : '无'}
                      {selectedElder.task?.status === 'completed' && ' ✓'}
                    </span>
                  </div>
                  {selectedElder.consecutiveNoAnswer > 0 && (
                    <div className="info-row warning">
                      <span className="info-label">连续未应答</span>
                      <span className="info-value">{selectedElder.consecutiveNoAnswer}次</span>
                    </div>
                  )}
                </div>
                {selectedElder.task?.status === 'pending' && (
                  <button className="start-visit-btn" onClick={handleStartVisit}>
                    开始巡访记录
                  </button>
                )}
              </div>
            </div>
          )}
        </aside>
      </div>

      {showVisitModal && selectedElder && selectedElder.task && (
        <VisitModal
          elder={selectedElder.elder}
          task={selectedElder.task}
          onClose={() => setShowVisitModal(false)}
          onComplete={handleVisitComplete}
        />
      )}

      {showRiskPanel && (
        <RiskPanel
          alerts={riskAlerts}
          onClose={() => setShowRiskPanel(false)}
        />
      )}
    </div>
  );
}
