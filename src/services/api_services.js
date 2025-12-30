const API_BASE = 'http://localhost:8000/api';

export const fetchStudents = async () => {
  const res = await fetch(`${API_BASE}/students`);
  const data = await res.json();
  return data.data || data;
};

export const fetchHobbies = async () => {
  const res = await fetch(`${API_BASE}/hobbies`);
  const data = await res.json();
  return data.data || data;
};

export const createStudent = async (studentData) => {
  const res = await fetch(`${API_BASE}/students`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(studentData),
  });
  return await res.json();
};

export const updateStudent = async (id, studentData) => {
  const res = await fetch(`${API_BASE}/students/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(studentData),
  });
  return await res.json();
};

export const deleteStudent = async (id) => {
  const res = await fetch(`${API_BASE}/students/${id}`, { method: 'DELETE' });
  return await res.json();
};