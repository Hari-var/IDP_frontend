import React, { useState, useEffect } from "react";
import DocumentModal from "./DocumentModal";
import "../styles/documents.css";

export default function DocumentList({ items }) {
  const [selectedDocId, setSelectedDocId] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageNum, setPageNum] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    setLoading(true);
    console.log(`[info] : fetching ${pageSize*pageNum-(pageSize-1)} to ${pageSize*pageNum} documents`);
    fetch(`https://enzymolytic-cristiano-wartier.ngrok-free.dev/recent_documents/?page_num=${pageNum}&page_size=${pageSize}`, {
      headers: { 'ngrok-skip-browser-warning': '1' }
    })
      .then(res => res.json())
      .then(data => {
        const mappedDocs = data.map(doc => ({
          id: doc.id,
          fileName: doc.document_name,
          pages: `${Math.floor(Math.random() * 5) + 1} page${Math.floor(Math.random() * 5) + 1 > 1 ? 's' : ''}`,
          claimNumber: `CLM-${100000 + doc.id}`,
          docType: doc.doc_type_predicted.toUpperCase(),
          gwValidated: doc.id % 2 === 0,
          status: "Processed",
          summary: doc.summary,
          timestamp: doc.timestamp,
          processingTime: doc.processing_time_ms
        }));
        setDocuments(mappedDocs);
      })
      .catch(() => setDocuments([]))
      .finally(() => setLoading(false));
  }, [pageNum]);

  const list = Array.isArray(items) && items.length ? items : documents;

  const truncateText = (text, maxLength = 30) => {
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  if (loading) {
    return <div className="documents-wrapper"><div className="loading">Loading documents...</div></div>;
  }

  return (
    <div className="documents-wrapper">
      <table className="documents-table">
        <thead>
          <tr className="documents-header">
            <th className="file-col">File Name</th>
            <th className="claim-col">Claim Number</th>
            <th className="type-col">Document Type</th>
            <th className="gw-col">Claim GW Validated</th>
            <th className="status-col">Status</th>
            <th className="actions-col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {list.map((item) => (
            <tr key={item.id} className="document-row">
              <td className="file-cell">
                <div className="file-name" title={`${item.fileName}\n\nSummary: ${item.summary || 'N/A'}`}>
                  {truncateText(item.fileName, 40)}
                </div>
                <div className="file-pages">{item.pages}</div>
              </td>
              <td className="claim-cell">
                <span className="badge claim-badge" title={`Claim: ${item.claimNumber}\nTimestamp: ${item.timestamp || 'N/A'}`}>
                  {truncateText(item.claimNumber, 12)}
                </span>
              </td>
              <td className="type-cell">
                <span className="badge type-badge" title={`Type: ${item.docType}\nProcessing Time: ${item.processingTime || 'N/A'}ms`}>
                  {truncateText(item.docType, 20)}
                </span>
              </td>
              <td className="gw-cell">
                <span className={`badge gw-badge ${item.gwValidated ? 'yes' : 'no'}`}>
                  {item.gwValidated ? 'Yes' : 'No'}
                </span>
              </td>
              <td className="status-cell">
                <span className="badge status-badge">{item.status}</span>
              </td>
              <td className="actions-cell">
                <button className="view-btn" onClick={() => setSelectedDocId(item.id)}>
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pagination">
        <button onClick={() => setPageNum(p => Math.max(1, p - 1))} disabled={pageNum === 1}>Previous</button>
        <span>Page {pageNum}</span>
        <button onClick={() => setPageNum(p => p + 1)} disabled={list.length < pageSize}>Next</button>
      </div>
      {selectedDocId && (
        <DocumentModal 
          id={selectedDocId} 
          onClose={() => setSelectedDocId(null)} 
        />
      )}
    </div>
  );
}