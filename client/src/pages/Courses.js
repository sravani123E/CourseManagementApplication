import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { Row, Col, Card, Button, Form, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', instructor: '' });
  const [msg, setMsg] = useState(null);
  const navigate = useNavigate();
  const { token } = useContext(AuthContext);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    const res = await axios.get('/api/courses');
    setCourses(res.data.courses || []);
  };

  const submit = async e => {
    e.preventDefault();
    setMsg(null);
    if (!form.name || !form.instructor) return setMsg('Name and instructor required');
    try {
      await axios.post('/api/courses', form, { headers: { Authorization: `Bearer ${token}` } });
      setMsg('Course created');
      setForm({ name: '', description: '', instructor: '' });
      fetchCourses();
    } catch (err) {
      setMsg(err.response?.data?.error || 'Error');
    }
  };

  const remove = async id => {
    try {
      await axios.delete(`/api/course/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      fetchCourses();
    } catch (err) {
      setMsg('Delete failed');
    }
  };

  return (
    <div>
      <Row>
        <Col md={6}>
          <h3>Create Course</h3>
          {msg && <Alert variant="info">{msg}</Alert>}
          <Card className="p-3">
            <Form onSubmit={submit}>
              <Form.Group className="mb-2">
                <Form.Control placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Control placeholder="Instructor" value={form.instructor} onChange={e => setForm({ ...form, instructor: e.target.value })} />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Control placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </Form.Group>
              <Button type="submit">Create</Button>
            </Form>
          </Card>
        </Col>

        <Col md={6}>
          <h3>Available Courses</h3>
          <Row>
            {courses.map(c => (
              <Col key={c.id} sm={12} className="mb-2">
                <Card>
                  <Card.Body>
                    <Card.Title>{c.name}</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted">{c.instructor}</Card.Subtitle>
                    <Card.Text>{c.description}</Card.Text>
                    <Button variant="link" onClick={() => navigate(`/course/${c.id}`)}>View</Button>
                    {token && <Button variant="danger" onClick={() => remove(c.id)}>Delete</Button>}
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
    </div>
  );
}