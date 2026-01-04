import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card, Button } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const navigate = useNavigate();
  const { token } = useContext(AuthContext);

  useEffect(() => {
    fetch();
  }, [id]);

  const fetch = async () => {
    try {
      const res = await axios.get(`/api/course/${id}`);
      setCourse(res.data.course);
    } catch (err) {}
  };

  if (!course) return <div>Loading...</div>;

  return (
    <Card>
      <Card.Body>
        <Card.Title>{course.name}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{course.instructor}</Card.Subtitle>
        <Card.Text>{course.description}</Card.Text>
        {token && <Button onClick={() => navigate(`/course/${id}/edit`)}>Edit</Button>}
        <Link to="/courses" className="btn btn-link">Back</Link>
      </Card.Body>
    </Card>
  );
}