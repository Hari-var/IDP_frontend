import React from 'react';

const DocumentRow = ({ item, onView }) => {
  const truncateText = (text, maxLength = 30) => {
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  return (
    <div className="document-card" role="listitem">
      <div className="doc-left">
        <div className="file-name" title={item.fileName}>
          {truncateText(item.fileName, 40)}
        </div>
        <div className="file-pages">{item.pages}</div>
      </div>
      
      <div className="doc-col claim-col">
        <span className="badge claim-badge" title={item.claimNumber}>
          {truncateText(item.claimNumber, 12)}
        </span>
      </div>
      
      <div className="doc-col type-col">
        <span className="badge type-badge" title={item.docType}>
          {truncateText(item.docType, 20)}
        </span>
      </div>
      
      <div className="doc-col gw-col">
        <span className={`badge gw-badge ${item.gwValidated ? 'yes' : 'no'}`}>
          {item.gwValidated ? 'Yes' : 'No'}
        </span>
      </div>
      
      <div className="doc-col status-col">
        <span className="badge status-badge">{item.status}</span>
      </div>
      
      <div className="doc-col actions-col">
        <button className="view-btn" onClick={onView}>
          View
        </button>
      </div>
    </div>
  );
};

export default DocumentRow;