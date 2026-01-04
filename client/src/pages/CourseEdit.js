import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Form, Button, Card, Alert } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';

export default function CourseEdit() {
  const { id } = useParams();
  const [form, setForm] = useState({ name: '', description: '', instructor: '' });
  const [msg, setMsg] = useState(null);
  const navigate = useNavigate();
  const { token } = useContext(AuthContext);

  useEffect(() => {
    fetch();
  }, [id]);

  const fetch = async () => {
    try {
      const res = await axios.get(`/api/course/${id}`);
      setForm({ name: res.data.course.name, description: res.data.course.description, instructor: res.data.course.instructor });
    } catch (err) {
      setMsg('Failed to load course');
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null);
    try {
      await axios.put(`/api/course/${id}`, form, { headers: { Authorization: `Bearer ${token}` } });
      navigate(`/course/${id}`);
    } catch (err) {
      setMsg(err.response?.data?.error || 'Update failed');
    }
  };

  return (
    <Card>
      <Card.Body>
        <h3>Edit Course</h3>
        {msg && <Alert variant="danger">{msg}</Alert>}
        <Form onSubmit={submit}>
          <Form.Group className="mb-2">
            <Form.Control value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Control value={form.instructor} onChange={e => setForm({ ...form, instructor: e.target.value })} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Control value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          </Form.Group>
          <Button type="submit">Save</Button>
        </Form>
      </Card.Body>
    </Card>
  );
}