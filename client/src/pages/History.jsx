import React from 'react';
import { useStore } from '../store/useStore';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, LineChart, Line } from 'recharts';
import { Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import '../styles/History.css';

const typeLabels = { outfit: 'Outfit', skincare: 'Skincare', tryon: 'Try-On', analysis: 'AI Analysis', palette: 'Palette' };
const typeColors = { outfit: '#a855f7', skincare: '#06b6d4', tryon: '#ec4899', analysis: '#f59e0b', palette: '#10b981' };
const typeIcons = { outfit: '', skincare: '', tryon: '', analysis: '', palette: '' };

function getChartData(history) {
  const counts = {};
  history.forEach((h) => {
    const t = typeLabels[h.type] || h.type;
    counts[t] = (counts[t] || 0) + 1;
  });
  return Object.entries(counts).map(([name, count]) => ({ name, count }));
}

function getWeekData(history) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const counts = Object.fromEntries(days.map((d) => [d, 0]));
  history.forEach((h) => {
    const day = days[new Date(h.timestamp).getDay()] || 'Mon';
    counts[day]++;
  });
  return days.map((d) => ({ day: d, activity: counts[d] }));
}

export default function History() {
  const { history, clearHistory } = useStore();

  const chartData = getChartData(history);
  const weekData = getWeekData(history);

  const insights = history.length > 0
    ? `You've explored ${history.length} style choices! ${chartData[0] ? `Most active in ${chartData[0].name}.` : ''}`
    : 'Start exploring outfits and skincare to build your style history!';

  return (
    <div className="history-page">
      <div className="container" style={{ paddingTop: 100, paddingBottom: 60 }}>
        <div className="history-header reveal">
          <div>
            <h1> Style <span className="gradient-text">Analytics</span></h1>
            <p className="text-muted">Your personal fashion journey, tracked and visualized</p>
          </div>
          {history.length > 0 && (
            <button className="btn btn-secondary btn-sm" onClick={() => { clearHistory(); toast.success('History cleared'); }}>
              <Trash2 size={14} /> Clear History
            </button>
          )}
        </div>

        {/* Stat cards */}
        <div className="stats-row reveal">
          <div className="stat-card glass">
            <div className="stat-icon"></div>
            <div className="stat-num">{history.length}</div>
            <div className="stat-lbl">Total Activities</div>
          </div>
          <div className="stat-card glass">
            <div className="stat-icon"></div>
            <div className="stat-num">{history.filter((h) => h.type === 'outfit').length}</div>
            <div className="stat-lbl">Outfits Explored</div>
          </div>
          <div className="stat-card glass">
            <div className="stat-icon"></div>
            <div className="stat-num">{history.filter((h) => h.type === 'skincare').length}</div>
            <div className="stat-lbl">Skincare Routines</div>
          </div>
          <div className="stat-card glass">
            <div className="stat-icon"></div>
            <div className="stat-num">{history.filter((h) => h.type === 'tryon').length}</div>
            <div className="stat-lbl">Try-Ons</div>
          </div>
        </div>

        {history.length === 0 ? (
          <div className="history-empty glass reveal">
            <div style={{ fontSize: '3rem', marginBottom: 16 }}></div>
            <h3>No History Yet</h3>
            <p>Start exploring outfits, trying on clothes, and saving skincare routines to build your analytics dashboard.</p>
          </div>
        ) : (
          <>
            {/* Charts */}
            <div className="charts-grid reveal">
              <div className="chart-card glass">
                <h3>Activity by Category</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="name" tick={{ fill: 'rgba(248,250,252,0.5)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: 'rgba(248,250,252,0.5)', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                    <Tooltip
                      contentStyle={{ background: 'rgba(10,10,20,0.95)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 10, color: '#f8fafc', fontSize: 12 }}
                      cursor={{ fill: 'rgba(168,85,247,0.08)' }}
                    />
                    <Bar dataKey="count" fill="#a855f7" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card glass">
                <h3>Weekly Activity</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={weekData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="day" tick={{ fill: 'rgba(248,250,252,0.5)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: 'rgba(248,250,252,0.5)', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                    <Tooltip
                      contentStyle={{ background: 'rgba(10,10,20,0.95)', border: '1px solid rgba(6,182,212,0.3)', borderRadius: 10, color: '#f8fafc', fontSize: 12 }}
                      cursor={{ stroke: 'rgba(6,182,212,0.2)' }}
                    />
                    <Line type="monotone" dataKey="activity" stroke="#06b6d4" strokeWidth={2.5} dot={{ fill: '#06b6d4', strokeWidth: 0 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Insights */}
            <div className="insight-banner glass reveal">
              <div className="insight-icon"></div>
              <div>
                <div className="insight-title">AI Insight</div>
                <div className="insight-text">{insights}</div>
              </div>
            </div>

            {/* History list */}
            <div className="history-list reveal">
              <h3 style={{ marginBottom: 16 }}>Recent Activity</h3>
              <div className="history-items">
                {history.slice(0, 20).map((item, i) => (
                  <div key={item.id || i} className="history-item glass" style={{ animationDelay: `${i * 0.03}s` }}>
                    <div className="history-type-icon" style={{ color: typeColors[item.type] || '#a855f7' }}>
                      {typeIcons[item.type] || '⭐'}
                    </div>
                    <div className="history-item-info">
                      <div className="history-item-name">{item.emoji} {item.name}</div>
                      <div className="history-item-meta">
                        <span className="badge" style={{ background: `${typeColors[item.type]}15`, color: typeColors[item.type] || '#a855f7', border: `1px solid ${typeColors[item.type]}30` }}>
                          {typeLabels[item.type] || item.type}
                        </span>
                        {item.occasion && <span className="history-occasion">via {item.occasion}</span>}
                      </div>
                    </div>
                    <div className="history-time">
                      {item.timestamp ? new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
