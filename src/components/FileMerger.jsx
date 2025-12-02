import React, { useState } from 'react';

const FileMerger = () => {
  const [filePaths, setFilePaths] = useState('');
  const [extraText, setExtraText] = useState('');
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');

  const handleGenerateAndCopy = async () => {
    setError('');
    setFeedback('');

    if (!filePaths.trim()) {
      setError('Please provide at least one file path.');
      return;
    }

    const result = await window.electronAPI.mergeFiles(filePaths, extraText);

    if (result.success) {
      setFeedback(result.message);
    } else {
      setError(result.message);
    }

    // Clear feedback messages after a few seconds
    setTimeout(() => {
      setFeedback('');
      setError('');
    }, 3000);
  };

  const styles = {
    // ... (keeping styles the same as before, omitted for brevity)
    container: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
    },
    title: {
      marginBottom: '20px',
    },
    label: {
      marginBottom: '5px',
      fontWeight: 'bold',
    },
    textarea: {
      width: '100%',
      minHeight: '150px',
      marginBottom: '15px',
      padding: '10px',
      border: '1px solid #ccc',
      borderRadius: '4px',
      boxSizing: 'border-box',
      fontSize: '14px',
    },
    button: {
      padding: '10px 15px',
      backgroundColor: '#28a745',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '16px',
      alignSelf: 'flex-start',
    },
    feedback: {
      marginTop: '10px',
      color: 'green',
    },
    error: {
      marginTop: '10px',
      color: 'red',
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>File Content Merger</h2>

      <label htmlFor="file-paths" style={styles.label}>
        File Absolute Paths (one per line):
      </label>
      <textarea
        id="file-paths"
        value={filePaths}
        onChange={(e) => setFilePaths(e.target.value)}
        placeholder="/path/to/your/file1.js&#10;/path/to/your/file2.css"
        style={styles.textarea}
      />

      <label htmlFor="extra-text" style={styles.label}>
        Additional Text (optional):
      </label>
      <textarea
        id="extra-text"
        value={extraText}
        onChange={(e) => setExtraText(e.target.value)}
        placeholder="Enter any additional text to include at the end."
        style={styles.textarea}
      />

      <button onClick={handleGenerateAndCopy} style={styles.button}>
        Generate & Copy
      </button>

      {feedback && <p style={styles.feedback}>{feedback}</p>}
      {error && <p style={styles.error}>{error}</p>}
    </div>
  );
};

export default FileMerger;
