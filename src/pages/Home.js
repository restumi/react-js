import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Selamat Datang!</h1>
      <p>Klik tombol di bawah untuk kelola hobbies.</p>
      <Link
        to="/hobbies"
        style={{
          display: 'inline-block',
          marginTop: '20px',
          padding: '10px 20px',
          backgroundColor: '#007bff',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '4px',
        }}
      >
        ➜ Lihat & Kelola Hobbies
      </Link>
    </div>
  );
}