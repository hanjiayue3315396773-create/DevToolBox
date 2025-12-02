import React, { useState } from 'react';
import { formatInTimeZone } from 'date-fns-tz';

const TimestampConverter = () => {
  // State to hold multiple timestamp entries
  const [timestamps, setTimestamps] = useState([{ id: 1, input: '', output: '' }]);
  const [nextId, setNextId] = useState(2);

  // Auto-detects unit (seconds/milliseconds) and converts the timestamp
  const convertTimestamp = (input) => {
    if (!input.trim() || isNaN(input)) {
      return 'Invalid input';
    }

    let timestampNum = Number(input);

    // Heuristic: If timestamp is larger than 10^12, assume it's in milliseconds.
    // This covers dates up to the year 2286. Otherwise, assume seconds.
    if (timestampNum < 1000000000000) {
      timestampNum *= 1000;
    }

    try {
      // Format the date in GMT+8 (Asia/Shanghai timezone)
      const timeZone = 'Asia/Shanghai';
      return formatInTimeZone(new Date(timestampNum), timeZone, 'yyyy-MM-dd HH:mm:ss OOOO');
    } catch (error) {
      return 'Invalid date';
    }
  };

  // Handles changes to an input field
  const handleInputChange = (id, value) => {
    const newTimestamps = timestamps.map(ts => {
      if (ts.id === id) {
        return { ...ts, input: value, output: convertTimestamp(value) };
      }
      return ts;
    });
    setTimestamps(newTimestamps);
  };

  // Adds a new timestamp input field
  const addTimestampField = () => {
    setTimestamps([...timestamps, { id: nextId, input: '', output: '' }]);
    setNextId(nextId + 1);
  };

  // Removes a timestamp input field
  const removeTimestampField = (id) => {
    setTimestamps(timestamps.filter(ts => ts.id !== id));
  };

  const styles = {
    // ... component styles
    row: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '10px',
    },
    input: {
      width: '250px',
      padding: '8px',
      marginRight: '10px',
      border: '1px solid #ccc',
      borderRadius: '4px',
    },
    output: {
      fontFamily: 'monospace',
      backgroundColor: '#f0f0f0',
      padding: '8px',
      borderRadius: '4px',
      minWidth: '280px',
    },
    addButton: {
      marginBottom: '20px',
    },
    removeButton: {
      marginLeft: '10px',
      backgroundColor: '#dc3545',
      color: 'white',
      border: 'none',
      padding: '5px 10px',
      borderRadius: '4px',
      cursor: 'pointer',
    }
  };

  return (
    <div>
      <h2>Timestamp Converter</h2>
      <button onClick={addTimestampField} style={styles.addButton}>
        Add Timestamp
      </button>
      <div>
        {timestamps.map(ts => (
          <div key={ts.id} style={styles.row}>
            <input
              type="text"
              value={ts.input}
              onChange={(e) => handleInputChange(ts.id, e.target.value)}
              placeholder="Enter timestamp (sec or ms)"
              style={styles.input}
            />
            <div style={styles.output}>{ts.output}</div>
            {timestamps.length > 1 && (
              <button onClick={() => removeTimestampField(ts.id)} style={styles.removeButton}>
                Remove
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimestampConverter;