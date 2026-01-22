import React, { useEffect, useState } from "react";
import PieChart from "../components/PieChart";
import AvgProcessingTimeCard from "../components/AvgProcessingTimeCard";
import "../styles/dashboard.css";



const avgProcessingData = [];

const docFrequencyData = [];

export default function Dashboard() {
  const [freq, setFreq] = useState([]);
  const [avg, setAvg] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    
    Promise.all([
      fetch('http://localhost:8000/crud_ops/get_doc_types/', {
        headers: { 'ngrok-skip-browser-warning': '1' }
      }).then(res => res.json()),
      fetch('http://localhost:8000/crud_ops/get_avg_processing_time/', {
        headers: { 'ngrok-skip-browser-warning': '1' }
      }).then(res => res.json())
    ])
      .then(([docTypes, avgTime]) => {
        console.log('Doc Types Full:', JSON.stringify(docTypes, null, 2));
        console.log('Avg Time Full:', JSON.stringify(avgTime, null, 2));
        
        // Handle both array and wrapped response
        const docTypesArray = Array.isArray(docTypes) ? docTypes : docTypes.data || [];
        const avgTimeArray = Array.isArray(avgTime) ? avgTime : avgTime.data || [];
        
        console.log('Doc Types Array:', docTypesArray);
        console.log('Avg Time Array:', avgTimeArray);
        
        const freqData = docTypesArray.map((r) => ({
          label: (r.doc_type_predicted || r.doc_type || 'Unknown').trim(),
          value: r.count || 0
        }));
        
        const avgData = avgTimeArray.map((r) => {
          const docType = (r.doc_type_predicted || r.doc_type || 'Unknown');
          return {
            doc_type: (typeof docType === 'string' ? docType : String(docType)).replace(/Classification Result:\s*/gi, '').trim(),
            avg_ms: r.avg_processing_time || r.avg_time || r.avg_ms || 0
          };
        });
        
        console.log('Processed Freq:', freqData);
        console.log('Processed Avg:', avgData);
        
        setFreq(freqData);
        setAvg(avgData);
      })
      .catch((err) => {
        console.error('Fetch error:', err);
        const freqData = docFrequencyData.map((r) => ({
          label: r.doc_type_predicted,
          value: r.count
        }));
        setFreq(freqData);
        setAvg(avgProcessingData);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="header-left">
          <div className="doc-ico">📊</div>
          <h1 className="dashboard-title">Intelligent Document Processing Dashboard</h1>
        </div>
      </header>

      <main className="dashboard-main">
        <section className="card row">
          <div className="card-left">
            {loading ? (
              <div className="loading">Loading...</div>
            ) : (
              <PieChart data={freq} />
            )}
          </div>

          <div className="card-right">
            {loading ? <div className="loading">Loading...</div> : <AvgProcessingTimeCard data={avg} />}
          </div>
        </section>


      </main>
    </div>
  );
}