import { useState, useRef } from 'react';
import { patrolApi } from '../../services/api';
import type { Elder, VisitTask, VisitMethod, VisitResult } from '../../types/patrol';
import './index.less';

const METHOD_OPTIONS: { key: VisitMethod; label: string; icon: string }[] = [
  { key: 'doorbell', label: '按门铃', icon: '🔔' },
  { key: 'phone', label: '打电话', icon: '📞' },
  { key: 'neighbor', label: '邻里确认', icon: '🏘' },
  { key: 'photo', label: '现场拍照', icon: '📸' },
];

const RESULT_OPTIONS: { key: VisitResult; label: string; desc: string; color: string }[] = [
  { key: 'answered', label: '有人应答', desc: '老人正常应答，状况良好', color: '#34d399' },
  { key: 'no_answer', label: '无人应答', desc: '多次尝试后仍无人应答', color: '#ef4444' },
  { key: 'other', label: '其他情况', desc: '异常情况需备注说明', color: '#fbbf24' },
];

interface Props {
  elder: Elder;
  task: VisitTask;
  onClose: () => void;
  onComplete: () => void;
}

export default function VisitModal({ elder, task, onClose, onComplete }: Props) {
  const [methods, setMethods] = useState<VisitMethod[]>([]);
  const [result, setResult] = useState<VisitResult | ''>('');
  const [notes, setNotes] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoPreview, setPhotoPreview] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleMethod = (method: VisitMethod) => {
    setMethods((prev) =>
      prev.includes(method) ? prev.filter((m) => m !== method) : [...prev, method],
    );
  };

  const handlePhotoCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setPhotoPreview(ev.target?.result as string);
        setPhotoUrl(`photo_${Date.now()}.jpg`);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (methods.length === 0) {
      setError('请至少选择一种确认方式');
      return;
    }
    if (!result) {
      setError('请选择巡访结果');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await patrolApi.createRecord({
        taskId: task.id,
        elderId: elder.id,
        caregiverId: task.caregiverId,
        methods,
        result: result as VisitResult,
        notes,
        photoUrl,
      });
      onComplete();
    } catch {
      setError('提交失败，请重试');
      setSubmitting(false);
    }
  };

  return (
    <div className="visit-modal-overlay" onClick={onClose}>
      <div className="visit-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <span className="modal-type-badge">
              {task.type === 'phone' ? '📞' : task.type === 'door' ? '🏠' : '👁'}
            </span>
            <div>
              <h2>巡访记录</h2>
              <span className="modal-subtitle">{elder.name} · {elder.address}</span>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="form-section">
            <label className="form-label">确认方式 <span className="required">*</span></label>
            <div className="method-grid">
              {METHOD_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  className={`method-btn ${methods.includes(opt.key) ? 'active' : ''}`}
                  onClick={() => toggleMethod(opt.key)}
                >
                  <span className="method-icon">{opt.icon}</span>
                  <span className="method-label">{opt.label}</span>
                  {methods.includes(opt.key) && <span className="method-check">✓</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="form-section">
            <label className="form-label">巡访结果 <span className="required">*</span></label>
            <div className="result-options">
              {RESULT_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  className={`result-btn ${result === opt.key ? 'active' : ''}`}
                  onClick={() => setResult(opt.key)}
                  style={{
                    '--result-color': opt.color,
                  } as React.CSSProperties}
                >
                  <div className="result-indicator" />
                  <div className="result-content">
                    <span className="result-label">{opt.label}</span>
                    <span className="result-desc">{opt.desc}</span>
                  </div>
                  {result === opt.key && <span className="result-check">✓</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="form-section">
            <label className="form-label">备注说明</label>
            <textarea
              className="notes-input"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="请输入巡访情况备注..."
              rows={3}
            />
          </div>

          <div className="form-section">
            <label className="form-label">现场照片</label>
            <div className="photo-section">
              {photoPreview ? (
                <div className="photo-preview">
                  <img src={photoPreview} alt="现场照片" />
                  <button className="photo-retake" onClick={() => {
                    setPhotoPreview('');
                    setPhotoUrl('');
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}>重拍</button>
                </div>
              ) : (
                <button
                  className="photo-capture-btn"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <span className="capture-icon">📸</span>
                  <span>拍摄现场照片</span>
                </button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handlePhotoCapture}
                style={{ display: 'none' }}
              />
            </div>
          </div>

          {error && <div className="form-error">{error}</div>}
        </div>

        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>取消</button>
          <button
            className="btn-submit"
            onClick={handleSubmit}
            disabled={submitting}
          >
            {submitting ? '提交中...' : '提交记录'}
          </button>
        </div>
      </div>
    </div>
  );
}
