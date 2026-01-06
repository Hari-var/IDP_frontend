import React, { useEffect, useState } from 'react';
import AIChat from './AIChat';
import ChatToggle from './ChatToggle';
import './DocumentModal.css';

const DUMMY_PDF = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';

const DocumentModal = ({ id, onClose }) => {
  const [loading, setLoading] = useState(true);
  const [doc, setDoc] = useState(null);
  const [viewMode, setViewMode] = useState('doc');
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    if (!id) {
      console.log('[info] : No document ID provided');
      return;
    }
    setLoading(true);
    console.log('[info] : Fetching document details for ID -> ', id);
    fetch(`https://enzymolytic-cristiano-wartier.ngrok-free.dev/get_details_by_id/${id}`, {
      headers: { 'ngrok-skip-browser-warning': '1' }
    })
      .then((res) => res.json())
      .then((data) => {
        const mapped = {
          id: data.id,
          fileName: data.document_name,
          claimNumber: `CLM-${100000 + data.id}`,
          docType: data.doc_type_predicted.toUpperCase(),
          pages: `${Math.floor(Math.random() * 5) + 1} page${Math.floor(Math.random() * 5) + 1 > 1 ? 's' : ''}`,
          gwValidated: data.id % 2 === 0,
          status: 'Processed',
          overview: data.summary || 'No overview available.',
          pdfUrl: `https://enzymolytic-cristiano-wartier.ngrok-free.dev/view_document/${data.id}`,
          textContent: data.summary || 'No extracted text available.',
          timestamp: data.timestamp,
          source: data.source,
          processingTime: data.processing_time_ms,
          filePath: data.file_path
        };
        setDoc(mapped);
      })
      .catch(() => {
        setDoc({
          id,
          fileName: `Document-${id}.pdf`,
          claimNumber: `CLM-${100000 + id}`,
          docType: 'UNKNOWN',
          pages: '1 page',
          gwValidated: false,
          status: 'Error',
          overview: 'Failed to load document details.',
          pdfUrl: DUMMY_PDF,
          textContent: 'No text available.'
        });
      })
      .finally(() => setLoading(false));
  }, [id]);

  console.log('[info] : Document Data retrieved -> ', doc );

  if (!id) {
    console.log('[info] : DocumentModal not rendered due to missing ID');
    return null;
  }

  return (
    <div className="doc-modal-backdrop" role="dialog" aria-modal="true">
      <div className="doc-modal">
        <div className="doc-modal-top">
          <h2 className="modal-title">Document Viewer</h2>
          <button className="doc-modal-close" onClick={onClose}>×</button>
        </div>

        <div className="doc-modal-body">
          <aside className="doc-details">
            {loading ? (
              <div className="doc-loading">Loading...</div>
            ) : (
              <>
                <div className="doc-detail-row">
                  <div className="label">FILE NAME</div>
                  <div className="value file-name">{doc.fileName}</div>
                </div>

                <div className="doc-detail-row">
                  <div className="label">CLAIM NUMBER</div>
                  <div className="value">{doc.claimNumber}</div>
                </div>

                <div className="doc-detail-row">
                  <div className="label">DOCUMENT TYPE</div>
                  <div className="value">{doc.docType}</div>
                </div>

                <div className="doc-detail-row overview">
                  <div className="label">OVERVIEW</div>
                  <div className="value">{doc.overview}</div>
                </div>

                <div className="doc-meta">
                  <div className="doc-meta-item">
                    <span className="doc-meta-label">Pages</span>
                    <span className="doc-meta-value">{doc.pages}</span>
                  </div>
                  <div className="doc-meta-item">
                    <span className="doc-meta-label">GW Validated</span>
                    <span className={`validation-badge ${doc.gwValidated ? 'yes' : 'no'}`}>
                      {doc.gwValidated ? 'Yes' : 'No'}
                    </span>
                  </div>
                  <div className="doc-meta-item">
                    <span className="doc-meta-label">Status</span>
                    <span className="status-badge">{doc.status}</span>
                  </div>
                </div>
              </>
            )}
          </aside>

          <section className="doc-preview">
            <div className="view-switch-container">
              <div className="view-switch">
                <input 
                  type="checkbox" 
                  id="viewToggle" 
                  checked={viewMode === 'text'} 
                  onChange={(e) => setViewMode(e.target.checked ? 'text' : 'doc')}
                />
                <label htmlFor="viewToggle" className="switch-label">
                  <span className="switch-text left">Document</span>
                  <span className="switch-slider"></span>
                  <span className="switch-text right">Text</span>
                </label>
              </div>
            </div>
            {loading ? (
              <div className="doc-loading">Loading preview...</div>
            ) : (
              <>
                {viewMode === 'doc' && (
                  <iframe
                    title="document-preview"
                    src={doc.pdfUrl}
                    className="doc-iframe"
                  />
                )}
                {viewMode === 'text' && (
                  <div className="doc-text">
                    <pre>{doc.textContent}</pre>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
        
        <ChatToggle 
          showChat={showChat} 
          onToggle={() => setShowChat(!showChat)} 
        />
        
        {showChat && (
          <div className="modal-chat-overlay">
            <div className="modal-chat-container">
              <AIChat onClose={() => setShowChat(false)} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentModal;