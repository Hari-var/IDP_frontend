import React, { useState } from "react";

export default function AvgProcessingTimeCard({ data = [] }) {
  const [viewMode, setViewMode] = useState('chart');
  const [scale, setScale] = useState('auto');
  const [scrollPosition, setScrollPosition] = useState(0);
  const [hoveredBar, setHoveredBar] = useState(null);
  
  const max = Math.max(...data.map((d) => d.avg_ms || 0), 1);
  const scaleMax = scale === 'auto' ? max : parseInt(scale);
  
  const yAxisTicks = [scaleMax, scaleMax * 0.75, scaleMax * 0.5, scaleMax * 0.25, 0];
  const maxScroll = Math.max(0, (data.length * 80) - 400);

  if (viewMode === 'table') {
    return (
      <div className="avg-card">
        <div className="chart-header">
          <h3 className="avg-card-title">Average Processing Time (ms)</h3>
          <button className="view-toggle-btn" onClick={() => setViewMode('chart')}>📊</button>
        </div>
        <div className="processing-table">
          <table>
            <thead>
              <tr>
                <th>Document Type</th>
                <th>Processing Time (ms)</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.doc_type}</td>
                  <td>{row.avg_ms}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="avg-card">
      <div className="chart-header">
        <h3 className="avg-card-title">Average Processing Time (ms)</h3>
        <div className="chart-controls">
          <select value={scale} onChange={(e) => setScale(e.target.value)} className="scale-select">
            <option value="auto">Auto</option>
            <option value="5000">5s</option>
            <option value="10000">10s</option>
            <option value="20000">20s</option>
            <option value="30000">30s</option>
          </select>
          <button className="view-toggle-btn" onClick={() => setViewMode('table')}>📋</button>
        </div>
      </div>
      <div className="vertical-chart">
        <div className="chart-with-axis">
          <div className="y-axis">
            {yAxisTicks.map((tick, idx) => (
              <div key={idx} className="y-tick">{Math.round(tick)}</div>
            ))}
          </div>
          <div className="chart-container">
            <div className="chart-bars" style={{ transform: `translateX(-${scrollPosition}px)` }}>
              {data.map((row, idx) => (
                <div className="bar-container" key={idx}>
                  <div
                    className="vertical-bar"
                    style={{ height: `${Math.min((row.avg_ms / scaleMax) * 200, 200)}px` }}
                    onMouseEnter={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      setHoveredBar({ ...row, idx, x: rect.right + 10, y: rect.top + rect.height / 2 });
                    }}
                    onMouseLeave={() => setHoveredBar(null)}
                  />
                  <div className="bar-label">{row.doc_type.split(' ')[0]}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {hoveredBar && (
          <div className="bar-tooltip" style={{ left: `${hoveredBar.x}px`, top: `${hoveredBar.y}px` }}>
            <div className="tooltip-title">{hoveredBar.doc_type}</div>
            <div className="tooltip-value">{hoveredBar.avg_ms} ms</div>
          </div>
        )}
        <div className="chart-with-axis-end">
        </div>
        <div className="chart-sliders">
          <input
            type="range"
            min="0"
            max={maxScroll}
            value={scrollPosition}
            onChange={(e) => setScrollPosition(parseInt(e.target.value))}
            className="slider"
          />
        </div>
      </div>
    </div>
  );
}