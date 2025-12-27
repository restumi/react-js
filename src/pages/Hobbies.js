import React, { useState, useEffect } from 'react';

export default function Hobbies() {
  const [hobbies, setHobbies] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHobbies = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/hobbies');
        const result = await response.json();
        setHobbies(result.data || result);
        setLoading(false);
      } catch (error) {
        console.error('Gagal ambil data:', error);
        setLoading(false);
      }
    };
    fetchHobbies();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8000/api/hobbies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description }),
      });
      const result = await res.json();
      if (result.status === 'success') {
        setHobbies([...hobbies, result.data]);
        setName('');
        setDescription('');
      }
    } catch (error) {
      console.error('Gagal tambah hobby:', error);
    }
  };

  if (loading) return <p>Loading hobbies...</p>;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>My Hobbies</h1>
      <button
        onClick={() => window.history.back()}
        style={{ marginBottom: '10px' }}
      >
        ← Kembali
      </button>

      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Nama hobby"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ marginRight: '8px', padding: '4px' }}
        />
        <input
          type="text"
          placeholder="Deskripsi"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ marginRight: '8px', padding: '4px' }}
        />
        <button type="submit" style={{ padding: '4px 8px' }}>
          Tambah
        </button>
      </form>

      {hobbies.length === 0 ? (
        <p>Belum ada hobby.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {hobbies.map((hobby) => (
            <li key={hobby.id} style={{ marginBottom: '8px', padding: '8px', background: '#f0f0f0' }}>
              <strong>{hobby.name}</strong>
              {hobby.description && <span> – {hobby.description}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}