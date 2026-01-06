import React from 'react';
import './ProcessingStatus.css';

const ProcessingStatus = ({ processedFiles }) => {
  if (processedFiles.length === 0) return null;

  return (
    <div className="processing-status">
      <h3>Processing Status</h3>
      {processedFiles.map((file, index) => (
        <div key={index} className="status-item">
          <span className="file-name">{file.name}</span>
          <span className={`status ${file.status.toLowerCase()}`}>
            {file.status}
          </span>
        </div>
      ))}
    </div>
  );
};

export default ProcessingStatus;