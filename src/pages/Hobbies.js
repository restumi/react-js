import React, { useState, useEffect } from 'react';
import '../App.css';
import logo from '../logo.svg';
import Navbar from '../components/navbar';

export default function Hobbies() {
  const [hobbies, setHobbies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [globalLoading, setGlobalLoading] = useState(false);

  // modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [currentHobby, setCurrentHobby] = useState({ id: null, name: '', description: '' });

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

  const handleStore = async () => {
    try {
      setGlobalLoading(true);
      const res = await fetch('http://localhost:8000/api/hobbies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: currentHobby.name, description: currentHobby.description }),
      });
      const result = await res.json();
      if (result.status === 'success') {
        setGlobalLoading(false);
        setHobbies([...hobbies, result.data]);
        setIsModalOpen(false);
      }
    } catch (error) {
      console.error('Gagal tambah hobby:', error);
    }
  };

  const handleUpdate = async () => {
    try {
      setGlobalLoading(true);
      const res = await fetch(`http://localhost:8000/api/hobbies/${currentHobby.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: currentHobby.name, description: currentHobby.description }),
      });
      const result = await res.json();
      if (result.status === 'success') {
        setGlobalLoading(false);
        setHobbies(hobbies.map(hobby =>
          hobby.id === currentHobby.id ? result.data : hobby
        ));
        setIsModalOpen(false);
      }
    } catch (error) {
      console.error('Gagal update hobby:', error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin hapus hobby ini?')) return;

    try {
      setGlobalLoading(true);
      const res = await fetch(`http://localhost:8000/api/hobbies/${id}`, {
        method: 'DELETE',
      });
      const result = await res.json();
      if (result.status === 'success') {
        setGlobalLoading(false);
        setHobbies(hobbies.filter(hobby => hobby.id !== id));
      }
    } catch (error) {
      console.error('Gagal hapus hobby:', error);
    }
  };

  const openCreateModal = () => {
    setModalMode('create');
    setCurrentHobby({ id: null, name: '', description: '' });
    setIsModalOpen(true);
  };

  const openUpdateModal = (hobby) => {
    setModalMode('update');
    setCurrentHobby({ ...hobby });
    setIsModalOpen(true);
  };

  if (loading || globalLoading) {
    return <div id='loading' style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
      }}>
        <div style={{
          width: '60px',
          height: '60px',
          border: '6px solid #0F172A',
          borderTop: '6px solid #007bff',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
        }} />
      </div>;
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', backgroundColor: '#0F172A', minHeight: '100vh', color: 'white' }}>
      <Navbar />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img src={logo} className="App-logo" alt="logo" />
          <h1>List Hobbies</h1>
        </div>
        <button
          onClick={openCreateModal}
          style={{
            padding: '10px 16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          ➕ Tambah Hobby
        </button>
      </div>

      {hobbies.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666' }}>Belum ada hobby.</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#1e293b', borderRadius: '8px', overflow: 'hidden' }}>
            <thead>
              <th style={{ padding: '20px 12px', textAlign: 'left', borderBottom: '1px solid #334155' }}>Hobbies</th>
              <th style={{ padding: '20px 12px', textAlign: 'left', borderBottom: '1px solid #334155' }}>Description</th>
              <th style={{ padding: '20px 12px', textAlign: 'right', borderBottom: '1px solid #334155' }}>Aksi</th>
            </thead>
            <tbody>
              {hobbies.map((hobby) => (
                <tr key={hobby.id} style={{ borderBottom: '1px solid #334155' }}>
                  <td style={{ padding: '12px' }}>{hobby.name}</td>
                  <td style={{ padding: '12px' }}>{hobby.description || '-'}</td>
                  <td style={{ padding: '12px', textAlign: 'right' }}>
                    <button
                      onClick={() => openUpdateModal(hobby)}
                      style={{
                        marginRight: '6px',
                        padding: '4px 8px',
                        backgroundColor: '#ffc107',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(hobby.id)}
                      style={{
                        padding: '4px 8px',
                        backgroundColor: '#dc3545',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                      }}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        // <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        //   {hobbies.map((hobby) => (
        //     <div
        //       key={hobby.id}
        //       style={{
        //         display: 'flex',
        //         justifyContent: 'space-between',
        //         alignItems: 'center',
        //         padding: '12px',
        //         backgroundColor: '#1E293B',
        //         borderRadius: '10px',
        //       }}
        //     >
        //       <div>
        //         <strong>{hobby.name}</strong>
        //         {hobby.description && <span> – {hobby.description}</span>}
        //       </div>
        //       <div>
        //         <button
        //           onClick={() => openUpdateModal(hobby)}
        //           style={{
        //             marginRight: '6px',
        //             padding: '4px 8px',
        //             backgroundColor: '#ffc107',
        //             border: 'none',
        //             borderRadius: '4px',
        //             cursor: 'pointer',
        //           }}
        //         >
        //           Edit
        //         </button>
        //         <button
        //           onClick={() => handleDelete(hobby.id)}
        //           style={{
        //             padding: '4px 8px',
        //             backgroundColor: '#dc3545',
        //             color: 'white',
        //             border: 'none',
        //             borderRadius: '4px',
        //             cursor: 'pointer',
        //           }}
        //         >
        //           Hapus
        //         </button>
        //       </div>
        //     </div>
        //   ))}
        // </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
          onClick={() => setIsModalOpen(false)}
        >
          <div
            style={{
              backgroundColor: 'white',
              padding: '20px',
              borderRadius: '8px',
              width: '90%',
              maxWidth: '500px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ margin: '0 0 16px 0', color: '#0F172A' }}>
              {modalMode === 'create' ? 'Tambah Hobby Baru' : 'Edit Hobby'}
            </h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (modalMode === 'create') {
                  handleStore();
                } else {
                  handleUpdate();
                }
              }}
            >
              <div style={{ marginBottom: '12px' }}>
                <input
                  type="text"
                  placeholder="Nama hobby"
                  value={currentHobby.name}
                  onChange={(e) => setCurrentHobby({ ...currentHobby, name: e.target.value })}
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <input
                  type="text"
                  placeholder="Deskripsi (opsional)"
                  value={currentHobby.description || ''}
                  onChange={(e) => setCurrentHobby({ ...currentHobby, description: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: '8px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  {modalMode === 'create' ? 'Simpan' : 'Perbarui'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  style={{
                    flex: 1,
                    padding: '8px',
                    backgroundColor: '#6c757d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}