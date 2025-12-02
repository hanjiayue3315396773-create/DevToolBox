import React, { useState } from 'react';

const K8sViewer = ({ environments, keywords }) => {
  const [selectedEnv, setSelectedEnv] = useState('');
  const [deployments, setDeployments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFetchDeployments = async () => {
    if (!selectedEnv) {
      setError('Please select an environment.');
      return;
    }
    setLoading(true);
    setError('');

    const env = environments.find(e => e.name === selectedEnv);
    const result = await window.electronAPI.fetchDeployments(env);

    if (result.success) {
      const allDeployments = result.data.split('\n').slice(1); // remove header
      const filtered = allDeployments.filter(dep =>
        keywords.deploymentList.some(kw => dep.includes(kw))
      );
      setDeployments(filtered);
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  return (
    <div>
      <h4>PKG & JAR Version Viewer</h4>
      <select onChange={e => setSelectedEnv(e.target.value)} value={selectedEnv}>
        <option value="">-- Select Environment --</option>
        {environments.map(env => <option key={env.name} value={env.name}>{env.name}</option>)}
      </select>
      <button onClick={handleFetchDeployments} disabled={loading}>
        {loading ? 'Fetching...' : 'Fetch Deployments'}
      </button>

      {error && <p style={{color: 'red'}}>{error}</p>}

      {deployments.length > 0 && (
        <div>
          <h5>Filtered Deployments:</h5>
          <ul>
            {deployments.map((dep, i) => <li key={i}>{dep}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
};

export default K8sViewer;