import React, { useState } from 'react';
import DocumentUpload from '../components/DocumentUpload';
import ProcessingStatus from '../components/ProcessingStatus';

const HomePage = () => {
  const [processedFiles, setProcessedFiles] = useState([]);

  const handleProcess = (files) => {
    const processed = files.map(file => ({
      name: file.name,
      status: 'Processing...',
      progress: 0
    }));
    
    setProcessedFiles(processed);
    
    setTimeout(() => {
      setProcessedFiles(prev => prev.map(file => ({
        ...file,
        status: 'Completed',
        progress: 100
      })));
    }, 3000);
  };

  return (
    <>
      <DocumentUpload onProcess={handleProcess} />
      <ProcessingStatus processedFiles={processedFiles} />
    </>
  );
};

export default HomePage;