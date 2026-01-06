import React, { useState } from 'react';
import './DocumentUpload.css';

const DocumentUpload = ({ onProcess }) => {
  const [files, setFiles] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);

  const acceptedTypes = ['.pdf', '.docx', '.msg', '.tiff', '.eml', '.jpg', '.png'];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const droppedFiles = Array.from(e.dataTransfer.files);
    const validFiles = droppedFiles.filter(file => 
      acceptedTypes.some(type => file.name.toLowerCase().endsWith(type.slice(1)))
    );
    setFiles(prev => [...prev, ...validFiles]);
  };

  const handleFileSelect = (e) => {
    
    const selectedFiles = Array.from(e.target.files);
    selectedFiles.forEach(file => {
      console.log('[info] : Uploading file -> ', file.name);
    });
    setFiles(prev => [...prev, ...selectedFiles]);
  };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
    console.log('[info] : Removed file  -> ', files[index].name);
  };

  const handleProcess = async () => {
    if (files.length === 0) return;
    
    setUploading(true);
    setUploadStatus(null);
    
    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append('file', file);

        console.log('[info] : Processing file -> ', file.name);
        const response = await fetch('https://enzymolytic-cristiano-wartier.ngrok-free.dev/process/', {
          method: 'POST',
          headers: { 'ngrok-skip-browser-warning': '1' },
          body: formData
        });
        
        
        
        const result = await response.json();
        console.log('[info] : Server response -> ', result);
        
        if (result.error) {
          setUploadStatus({ type: 'error', message: result.error });
          console.log('[error] : Processing failed for file -> ', file.name, result.error);
          break;
        } else if (result.message) {
          setUploadStatus({ type: 'success', message: result.message });
          console.log('[info] : Processing succeeded for file -> ', file.name);
        }
      }
      
      if (uploadStatus?.type === 'success') {
        onProcess(files);
        setFiles([]);
      }
    } catch (error) {
      setUploadStatus({ type: 'error', message: 'Failed to process documents' });
      console.log('[error] : Exception during processing -> ', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="upload-container">
      <div 
        className={`upload-zone ${dragActive ? 'drag-active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="upload-content">
          <div className="ai-icon">🤖</div>
          <h2>AI Document Processing</h2>
          <p>Drop files here or click to select</p>
          <p className="file-types">Supports: PDF, DOCX, MSG, TIFF, EML, JPG, PNG</p>
          <input
            type="file"
            multiple
            accept={acceptedTypes.join(',')}
            onChange={handleFileSelect}
            className="file-input"
          />
        </div>
      </div>

      {files.length > 0 && (
        <div className="file-list">
          <h3>Selected Files ({files.length})</h3>
          {files.map((file, index) => (
            <div key={index} className="file-item">
              <span className="file-name">{file.name}</span>
              <span className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
              <button onClick={() => removeFile(index)} className="remove-btn" disabled={uploading}>×</button>
            </div>
          ))}
          {uploadStatus && (
            <div className={`upload-status ${uploadStatus.type}`}>
              {uploadStatus.message}
            </div>
          )}
          <button onClick={handleProcess} className="process-btn" disabled={uploading}>
            {uploading ? 'Processing...' : 'Process Documents'}
          </button>
        </div>
      )}
    </div>
  );
};

export default DocumentUpload;