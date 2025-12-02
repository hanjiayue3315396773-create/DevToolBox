import React, { useState } from 'react';
import FileMerger from './components/FileMerger.jsx';
import K8sTool from './components/K8sTool.jsx';
import TimestampConverter from './components/TimestampConverter.jsx';
import QrGenerator from './components/QrGenerator.jsx';

const App = () => {
  const [activeTool, setActiveTool] = useState('file-merger');

  const renderTool = () => {
    switch (activeTool) {
      case 'file-merger':
        return <FileMerger />;
      case 'k8s-tool':
        return <K8sTool />;
      case 'timestamp-converter':
        return <TimestampConverter />;
      case 'qr-generator':
        return <QrGenerator />;
      default:
        return <div>Select a tool</div>;
    }
  };

  return (
    <div className="app-container">
      <nav className="sidebar">
        <h2>Developer Toolbox</h2>
        <button onClick={() => setActiveTool('file-merger')}>File Content Merger</button>
        <button onClick={() => setActiveTool('k8s-tool')}>K8s Env Operator</button>
        <button onClick={() => setActiveTool('timestamp-converter')}>Timestamp Converter</button>
        <button onClick={() => setActiveTool('qr-generator')}>QR Code Generator</button>
      </nav>
      <main className="main-content">
        {renderTool()}
      </main>
    </div>
  );
};

export default App;