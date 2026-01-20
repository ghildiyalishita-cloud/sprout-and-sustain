'use client'; // This tells Next.js this is an interactive page
import { useEffect, useState } from 'react';

export default function Home() {
  const [data, setData] = useState({ status: 'loading...' });

  useEffect(() => {
    // This calls the backend we just made
    fetch('http://localhost:3001/api/health')
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => setData({ status: 'Error connecting to backend' }));
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-4">Sprout & Sustain</h1>
      <div className="p-4 border rounded-lg bg-gray-100">
        Backend Status: <span className="font-mono text-green-600">{data.status}</span>
      </div>
    </main>
  );
}