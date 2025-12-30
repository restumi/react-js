import React, { useState, useEffect } from 'react';
import '../App.css';
import logo from '../logo.svg';
import Navbar from '../components/navbar';
import {
  fetchStudents,
  fetchHobbies,
  createStudent,
  updateStudent,
  deleteStudent
} from '../services/api_services';

export default function Students() {
  const [students, setStudents] = useState([]);
  const [hobbiesList, setHobbiesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [globalLoading, setGlobalLoading] = useState(false);

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [currentStudent, setCurrentStudent] = useState({
    id: null,
    name: '',
    nisn: '',
    phones: [''],
    hobbies: []
  });

  // Fetch data
  useEffect(() => {
    const loadData = async () => {
      try {
        const [studentsData, hobbiesData] = await Promise.all([
          fetchStudents(),
          fetchHobbies()
        ]);
        setStudents(studentsData);
        setHobbiesList(hobbiesData);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Handle input perubahan
  const handleInputChange = (field, value) => {
    setCurrentStudent(prev => ({ ...prev, [field]: value }));
  };

  // Handle perubahan nomor HP
  const handlePhoneChange = (index, value) => {
    const newPhones = [...currentStudent.phones];
    newPhones[index] = value;
    setCurrentStudent(prev => ({ ...prev, phones: newPhones }));
  };

  // Tambah field HP
  const addPhoneField = () => {
    setCurrentStudent(prev => ({ ...prev, phones: [...prev.phones, ''] }));
  };

  // Hapus field HP
  const removePhoneField = (index) => {
    if (currentStudent.phones.length <= 1) return;
    const newPhones = currentStudent.phones.filter((_, i) => i !== index);
    setCurrentStudent(prev => ({ ...prev, phones: newPhones }));
  };

  // Handle perubahan checkbox hobbies
  const handleHobbyToggle = (hobbyId) => {
    const newHobbies = currentStudent.hobbies.includes(hobbyId)
      ? currentStudent.hobbies.filter(id => id !== hobbyId)
      : [...currentStudent.hobbies, hobbyId];
    setCurrentStudent(prev => ({ ...prev, hobbies: newHobbies }));
  };

  // Simpan
  const handleSave = async () => {
    setGlobalLoading(true);
    try {
      const studentData = {
        name: currentStudent.name,
        nisn: currentStudent.nisn,
        phones: currentStudent.phones.filter(p => p.trim() !== ''), // hapus kosong
        hobbies: currentStudent.hobbies
      };

      let result;
      if (modalMode === 'create') {
        result = await createStudent(studentData);
        if (result.status === 'success') {
          setStudents(prev => [...prev, result.data]);
        }
      } else {
        result = await updateStudent(currentStudent.id, studentData);
        if (result.status === 'success') {
          setStudents(prev =>
            prev.map(s => (s.id === currentStudent.id ? { ...s, ...result.data } : s))
          );
        }
      }

      if (result.status === 'success') {
        setIsModalOpen(false);
      }
    } catch (error) {
      console.error('Save error:', error);
    } finally {
      setGlobalLoading(false);
    }
  };

  // Buka modal tambah
  const openCreateModal = () => {
    setCurrentStudent({
      id: null,
      name: '',
      nisn: '',
      phones: [''],
      hobbies: []
    });
    setModalMode('create');
    setIsModalOpen(true);
  };

  // Buka modal edit
  const openEditModal = (student) => {
    const phones = student.phones?.map(p => p.number) || [''];
    const hobbies = student.hobbies?.map(h => h.id) || [];

    setCurrentStudent({
      id: student.id,
      name: student.name,
      nisn: student.nisn?.nisn || '',
      phones,
      hobbies
    });
    setModalMode('update');
    setIsModalOpen(true);
  };

  // Hapus
  const handleDelete = async (id) => {
    if (!window.confirm('Yakin hapus student ini?')) return;
    setGlobalLoading(true);
    try {
      const result = await deleteStudent(id);
      if (result.status === 'success') {
        setStudents(prev => prev.filter(s => s.id !== id));
      }
    } catch (error) {
      console.error('Delete error:', error);
    } finally {
      setGlobalLoading(false);
    }
  };

  // Loading overlay
  if (loading || globalLoading) {
    return (
      <div id="loading" style={{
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
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', backgroundColor: '#0F172A', minHeight: '100vh', color: 'white' }}>
      <Navbar />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img src={logo} className="App-logo" alt="logo" style={{ height: '40px', marginRight: '10px' }} />
          <h1>List Students</h1>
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
          ➕ Tambah Student
        </button>
      </div>

      {/* Tabel Students */}
      {students.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#aaa' }}>Belum ada student.</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#1e293b', borderRadius: '8px', overflow: 'hidden' }}>
            <thead>
              <tr>
                <th style={{ padding: '20px 12px', textAlign: 'left', borderBottom: '1px solid #334155' }}>Nama</th>
                <th style={{ padding: '20px 12px', textAlign: 'left', borderBottom: '1px solid #334155' }}>NISN</th>
                <th style={{ padding: '20px 12px', textAlign: 'left', borderBottom: '1px solid #334155' }}>Phones</th>
                <th style={{ padding: '20px 12px', textAlign: 'left', borderBottom: '1px solid #334155' }}>Hobbies</th>
                <th style={{ padding: '20px 12px', textAlign: 'right', borderBottom: '1px solid #334155' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => (
                <tr key={student.id} style={{ borderBottom: '1px solid #334155' }}>
                  <td style={{ padding: '12px' }}>{student.name}</td>
                  <td style={{ padding: '12px' }}>{student.nisn?.nisn || '-'}</td>
                  <td style={{ padding: '12px' }}>
                    {student.phones && student.phones.length > 0 ? (
                      student.phones.map((p, idx) => (
                        <div key={idx} style={{ marginBottom: '4px' }}>{p.number}</div>
                      ))
                    ) : (
                      <span>-</span>
                    )}
                  </td>
                  <td style={{ padding: '12px' }}>
                    {student.hobbies && student.hobbies.length > 0 ? (
                      student.hobbies.map((h, idx) => (
                        <div key={h.id} style={{ marginBottom: '4px' }}>{h.name}</div>
                      ))
                    ) : (
                      <span>-</span>
                    )}
                  </td>
                  <td style={{ padding: '12px', textAlign: 'right' }}>
                    <button
                      onClick={() => openEditModal(student)}
                      style={{
                        marginRight: '8px',
                        padding: '4px 8px',
                        backgroundColor: '#ffc107',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '14px'
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(student.id)}
                      style={{
                        padding: '4px 8px',
                        backgroundColor: '#dc3545',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '14px'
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
              backgroundColor: '#1e293b',
              color: 'white',
              padding: '20px',
              borderRadius: '8px',
              width: '90%',
              maxWidth: '600px',
              maxHeight: '80vh',
              overflowY: 'auto',
              boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ margin: '0 0 16px 0', color: '#007bff' }}>
              {modalMode === 'create' ? 'Tambah Student Baru' : 'Edit Student'}
            </h2>

            <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
              {/* Nama */}
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', marginBottom: '4px' }}>Nama *</label>
                <input
                  type="text"
                  value={currentStudent.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    backgroundColor: '#0f172a',
                    color: 'white',
                    border: '1px solid #334155',
                    borderRadius: '4px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              {/* NISN */}
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', marginBottom: '4px' }}>NISN *</label>
                <input
                  type="text"
                  value={currentStudent.nisn}
                  onChange={(e) => handleInputChange('nisn', e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    backgroundColor: '#0f172a',
                    color: 'white',
                    border: '1px solid #334155',
                    borderRadius: '4px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              {/* Phones */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontSize: '14px',
                  fontWeight: '500',
                  color: '#cbd5e1' // slate-300
                }}>
                  Nomor HP *
                </label>
                
                <div id="phoneContainer">
                  {currentStudent.phones.map((phone, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '8px'
                    }}>
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => handlePhoneChange(index, e.target.value)}
                        placeholder="Contoh: 08123456789"
                        required={index === 0} // hanya wajib isi pertama
                        style={{
                          flex: 1,
                          padding: '8px 12px',
                          backgroundColor: '#0f172a', // dark:bg-slate-800
                          color: '#cbd5e1', // dark:text-slate-300
                          border: '1px solid #475569', // dark:border-slate-600
                          borderRadius: '4px',
                          fontSize: '14px',
                          outline: 'none',
                          transition: 'border-color 0.2s'
                        }}
                      />
                      {currentStudent.phones.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removePhoneField(index)}
                          style={{
                            marginLeft: '8px',
                            background: 'none',
                            border: 'none',
                            color: '#f87171', // red-500
                            cursor: 'pointer',
                            fontSize: '20px',
                            lineHeight: 1
                          }}
                          title="Hapus nomor"
                        >
                          −
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={addPhoneField}
                  style={{
                    marginTop: '8px',
                    background: 'none',
                    border: 'none',
                    color: '#3b82f6', // primary-500 (biru Laravel)
                    fontSize: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  <span style={{ marginRight: '4px', fontSize: '18px' }}>+</span>
                  Tambah Nomor HP
                </button>
              </div>

              {/* Hobbies */}
              <div style={{ marginBottom: '16px' }}>
                <label>Hobbies</label>
                <div style={{ marginTop: '8px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {hobbiesList.map(hobby => (
                    <label key={hobby.id} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={currentStudent.hobbies.includes(hobby.id)}
                        onChange={() => handleHobbyToggle(hobby.id)}
                        style={{ marginRight: '6px' }}
                      />
                      {hobby.name}
                    </label>
                  ))}
                </div>
              </div>

              {/* Tombol */}
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: '10px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '16px'
                  }}
                >
                  {modalMode === 'create' ? 'Simpan' : 'Perbarui'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  style={{
                    flex: 1,
                    padding: '10px',
                    backgroundColor: '#6c757d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '16px'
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