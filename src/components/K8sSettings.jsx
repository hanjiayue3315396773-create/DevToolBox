import React from 'react';

const K8sSettings = ({ settings, onSettingsChange }) => {
  // This is a simplified settings manager. A real implementation would have more robust state management.

  const handleEnvChange = (index, field, value) => {
    const newEnvs = [...settings.environments];
    newEnvs[index][field] = value;
    onSettingsChange({ ...settings, environments: newEnvs });
  };

  const addEnv = () => {
    onSettingsChange({
      ...settings,
      environments: [...settings.environments, { name: '', ip: '', user: '', pass: '' }],
    });
  };

  const removeEnv = (index) => {
    const newEnvs = settings.environments.filter((_, i) => i !== index);
    onSettingsChange({ ...settings, environments: newEnvs });
  };

  const handleKeywordsChange = (listName, value) => {
    onSettingsChange({
      ...settings,
      keywords: {
        ...settings.keywords,
        [listName]: value.split('\n'), // Store as an array
      }
    });
  };

  const styles = {
    // Styles for the settings component
  };

  return (
    <div>
      <h3>Environments</h3>
      {settings.environments.map((env, index) => (
        <div key={index}>
          <input value={env.name} onChange={e => handleEnvChange(index, 'name', e.target.value)} placeholder="Env Name" />
          <input value={env.ip} onChange={e => handleEnvChange(index, 'ip', e.target.value)} placeholder="IP Address" />
          <input value={env.user} onChange={e => handleEnvChange(index, 'user', e.target.value)} placeholder="Username" />
          <input type="password" value={env.pass} onChange={e => handleEnvChange(index, 'pass', e.target.value)} placeholder="Password" />
          <button onClick={() => removeEnv(index)}>Remove</button>
        </div>
      ))}
      <button onClick={addEnv}>Add Environment</button>

      <h3>Keywords</h3>
      <div>
        <label>Deployment Keywords (one per line)</label>
        <textarea
          value={settings.keywords.deploymentList.join('\n')}
          onChange={e => handleKeywordsChange('deploymentList', e.target.value)}
        />
      </div>
      <div>
        <label>PKG Keywords (one per line)</label>
        <textarea
          value={settings.keywords.pkgList.join('\n')}
          onChange={e => handleKeywordsChange('pkgList', e.target.value)}
        />
      </div>
      <div>
        <label>JAR Keywords (one per line)</label>
        <textarea
          value={settings.keywords.jarList.join('\n')}
          onChange={e => handleKeywordsChange('jarList', e.target.value)}
        />
      </div>
    </div>
  );
};

export default K8sSettings;