import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';

const QrGenerator = () => {
  const [text, setText] = useState('');
  const canvasRef = useRef(null);

  useEffect(() => {
    if (canvasRef.current) {
      if (text) {
        QRCode.toCanvas(canvasRef.current, text, { width: 256 }, (error) => {
          if (error) console.error(error);
        });
      } else {
        // Clear the canvas if the text is empty
        const ctx = canvasRef.current.getContext('2d');
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    }
  }, [text]); // Re-run the effect whenever the text changes

  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
    textarea: {
      width: '100%',
      minHeight: '120px',
      marginBottom: '20px',
      padding: '10px',
      border: '1px solid #ccc',
      borderRadius: '4px',
      boxSizing: 'border-box',
      fontSize: '14px',
    },
    canvas: {
      border: '1px solid #eee',
    }
  };

  return (
    <div>
      <h2>QR Code Generator</h2>
      <div style={styles.container}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text to generate a QR code"
          style={styles.textarea}
        />
        <canvas ref={canvasRef} style={styles.canvas}></canvas>
      </div>
    </div>
  );
};

export default QrGenerator;
