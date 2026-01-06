import React, { useEffect, useState } from "react";
import PieChart from "../components/PieChart";
import AvgProcessingTimeCard from "../components/AvgProcessingTimeCard";
import "../styles/dashboard.css";



const avgProcessingData = [
  { "doc_type": "Proof of Loss Documents", "avg_ms": 15000 },
  { "doc_type": "Other", "avg_ms": 3500 },
  { "doc_type": "Subrogation Agreement", "avg_ms": 1200 },
  { "doc_type": "Litigation", "avg_ms": 18500 },
  { "doc_type": "Compensation Bill", "avg_ms": 4200 },
  { "doc_type": "Claim Submission", "avg_ms": 2800 },
  { "doc_type": "Claim Reports Submission", "avg_ms": 8900 },
  { "doc_type": "Claim Reports", "avg_ms": 19800 },
  { "doc_type": "Arbitration", "avg_ms": 950 },
  { "doc_type": "Legal and Demand Letters", "avg_ms": 6700 }
];

const docFrequencyData = [
  { "doc_type_predicted": "Proof of Loss Documents", "count": 2 },
  { "doc_type_predicted": "Other", "count": 2 },
  { "doc_type_predicted": "Subrogation Agreement", "count": 1 },
  { "doc_type_predicted": "Litigation", "count": 1 },
  { "doc_type_predicted": "Compensation Bill", "count": 1 },
  { "doc_type_predicted": "Claim Submission", "count": 1 },
  { "doc_type_predicted": "Claim Reports Submission", "count": 1 },
  { "doc_type_predicted": "Claim Reports", "count": 1 },
  { "doc_type_predicted": "Arbitration", "count": 1 },
  { "doc_type_predicted": "Legal and Demand Letters", "count": 1 }
];

export default function Dashboard() {
  const [freq, setFreq] = useState([]);
  const [avg, setAvg] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    
    Promise.all([
      fetch(' https://enzymolytic-cristiano-wartier.ngrok-free.dev/get_doc_types/', {
        headers: { 'ngrok-skip-browser-warning': '1' }
      }).then(res => res.json()),
      fetch(' https://enzymolytic-cristiano-wartier.ngrok-free.dev/get_avg_processing_time/', {
        headers: { 'ngrok-skip-browser-warning': '1' }
      }).then(res => res.json())
    ])
      .then(([docTypes, avgTime]) => {
        const freqData = docTypes.map((r) => ({
          label: r.doc_type_predicted.trim(),
          value: r.count
        }));
        const avgData = avgTime.map((r) => ({
          doc_type: r.doc_type_predicted.replace(/Classification Result:\s*/gi, '').trim(),
          avg_ms: r.avg_time
        }));
        setFreq(freqData);
        setAvg(avgData);
      })
      .catch(() => {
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