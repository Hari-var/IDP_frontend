import React, { useState } from "react";
import { Chart } from "react-google-charts";

export default function PieChart({ data = [] }) {
  const [viewMode, setViewMode] = useState('chart');
  const total = data.reduce((s, d) => s + (d.value || 0), 0) || 1;
  
  const chartData = [
    ["Document Type", "Count"],
    ...data.map(item => [item.label, item.value])
  ];
  
  const options = {
    is3D: true,
    pieStartAngle: 100,
    sliceVisibilityThreshold: 0.02,
    chartArea: { width: '90%', height: '70%' },
    legend: {
      position: "bottom",
      alignment: "center",
      textStyle: {
        color: "#303030",
        fontSize: 13,
        fontName: "Manrope"
      },
      maxLines: 3,
      pagingTextStyle: {
        color: "#3b82f6",
        fontSize: 16,
        fontName: "Manrope",
        bold: false
      },
      scrollArrows: {
        activeColor: "#056bfc",
        inactiveColor: "#9ca3af"
      }
    },
    colors: ["#fbbf24", "#f59e0b", "#d97706", "#b45309", "#92400e", "#10b981", "#059669", "#047857", "#065f46", "#064e3b", "#3b82f6", "#2563eb", "#1d4ed8", "#1e40af", "#1e3a8a"]
  };



  if (viewMode === 'table') {
    return (
      <div className="pie-chart-wrap">
        <div className="chart-header">
          <h2 className="section-title">Document Type Distribution</h2>
          <button className="view-toggle-btn" onClick={() => setViewMode('chart')}>📊</button>
        </div>
        <div className="pie-table">
          <table>
            <thead>
              <tr>
                <th>Document Type</th>
                <th>Count</th>
                <th>Percentage</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.label}</td>
                  <td>{row.value}</td>
                  <td>{((row.value / total) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="pie-chart-wrap">
      <div className="chart-header">
        <h2 className="section-title">Document Type Distribution</h2>
        <button className="view-toggle-btn" onClick={() => setViewMode('table')}>📋</button>
      </div>
      <div style={{ height: '1rem' }}></div>
      <div className="pie-container">
        <div style={{ width: '100%', height: '100%' }}>
          <Chart
            chartType="PieChart"
            data={chartData}
            options={options}
            width="100%"
            height="400px"
            chartLanguage="en"
          />
        </div>
      </div>
    </div>
  );
}