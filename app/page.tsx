'use client';
import { useState } from 'react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDownload = async () => {
    setLoading(true);
    setData(null);
    setError('');

    try {
      const res = await fetch('/api/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const json = await res.json();

      if (json.error) {
        setError(json.error);
      } else {
        setData(json);
      }
    } catch {
      setError('Gagal fetch, cek koneksi');
    }

    setLoading(false);
  };

  return (
    <main style={{ padding: 24, maxWidth: 600, margin: '0 auto' }}>
      <h1 style={{ fontSize: 28, marginBottom: 8, textAlign: 'center' }}>
        🎵 TikTok No-WM
      </h1>
      <p style={{ textAlign: 'center', color: '#888', marginBottom: 24, fontSize: 14 }}>
        Download video tanpa watermark
      </p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://tiktok.com/@user/video/..."
          style={{
            flex: 1,
            padding: 12,
            background: '#1a1a1a',
            border: '1px solid #333',
            color: '#fff',
            borderRadius: 8,
            fontSize: 14,
          }}
        />
        <button
          onClick={handleDownload}
          disabled={loading || !url}
          style={{
            padding: '12px 20px',
            background: loading ? '#666' : '#ec4899',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            fontWeight: 'bold',
            cursor: loading ? 'not-allowed' : 'pointer',
          }}
        >
          {loading ? '⏳' : 'Go'}
        </button>
      </div>

      {error && (
        <div
          style={{
            background: '#7f1d1d',
            padding: 12,
            borderRadius: 8,
            marginBottom: 16,
            fontSize: 14,
          }}
        >
          ⚠️ {error}
        </div>
      )}

      {data && (
        <div
          style={{
            background: '#111',
            padding: 16,
            borderRadius: 12,
            border: '1px solid #222',
          }}
        >
          <img
            src={data.cover}
            alt="cover"
            style={{ width: '100%', borderRadius: 8, marginBottom: 12 }}
          />
          <p style={{ fontSize: 14, marginBottom: 16, lineHeight: 1.5 }}>
            {data.title}
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <a
              href={data.noWatermark}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: '#16a34a',
                padding: '10px 16px',
                borderRadius: 8,
                color: '#fff',
                textDecoration: 'none',
                fontSize: 14,
                fontWeight: 'bold',
              }}
            >
              🎬 No WM
            </a>
            <a
              href={data.watermark}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: '#333',
                padding: '10px 16px',
                borderRadius: 8,
                color: '#fff',
                textDecoration: 'none',
                fontSize: 14,
              }}
            >
              💧 WM
            </a>
            <a
              href={data.music}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: '#2563eb',
                padding: '10px 16px',
                borderRadius: 8,
                color: '#fff',
                textDecoration: 'none',
                fontSize: 14,
              }}
            >
              🎧 Audio
            </a>
          </div>
        </div>
      )}

      <p style={{ textAlign: 'center', color: '#444', fontSize: 12, marginTop: 40 }}>
        © 2026 — For personal use only
      </p>
    </main>
  );
}
