import React, { useState, useEffect } from 'react';
import K8sSettings from './K8sSettings.jsx';
import K8sViewer from './K8sViewer.jsx';
// Placeholder for the replacer tool component
// import K8sReplacer from './K8sReplacer';

const K8sTool = () => {
  const [settings, setSettings] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [activeTab, setActiveTab] = useState('viewer'); // 'viewer' or 'replacer'

  // Load settings from the main process
  useEffect(() => {
    window.electronAPI.getK8sSettings().then(setSettings);
  }, []);

  // Save settings back to the main process
  const handleSettingsChange = (newSettings) => {
    setSettings(newSettings);
    window.electronAPI.setK8sSettings(newSettings);
  };

  if (!settings) {
    return <div>Loading settings...</div>;
  }

  return (
    <div>
      <button onClick={() => setShowSettings(!showSettings)}>
        {showSettings ? 'Hide Settings' : 'Show Settings'}
      </button>

      {showSettings ? (
        <K8sSettings settings={settings} onSettingsChange={handleSettingsChange} />
      ) : (
        <div>
          <nav>
            <button onClick={() => setActiveTab('viewer')} disabled={activeTab === 'viewer'}>
              Version Viewer
            </button>
            <button onClick={() => setActiveTab('replacer')} disabled={activeTab === 'replacer'}>
              Content Replacer
            </button>
          </nav>
          <hr />
          {activeTab === 'viewer' && (
            <K8sViewer environments={settings.environments} keywords={settings.keywords} />
          )}
          {activeTab === 'replacer' && (
            <div>
              <h4>PKG Content Replacer</h4>
              <p>Feature coming soon.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default K8sTool;