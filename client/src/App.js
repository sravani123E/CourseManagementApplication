import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { Container, Navbar, Nav } from 'react-bootstrap';
import Register from './pages/Register';
import Login from './pages/Login';
import Courses from './pages/Courses';
import CourseEdit from './pages/CourseEdit';
import CourseDetail from './pages/CourseDetail';
import { AuthProvider, AuthContext } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

function AppNav() {
  const { token, logout } = useContext(AuthContext);
  return (
    <Navbar expand="lg" className="app-navbar mb-3" variant="dark">
      <Container>
        <Navbar.Brand>Course Management</Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link as={NavLink} to="/">Home</Nav.Link>
          <Nav.Link as={NavLink} to="/courses">Courses</Nav.Link>
        </Nav>
        <Nav>
          {!token ? (
            <>
              <Nav.Link as={NavLink} to="/register">Register</Nav.Link>
              <Nav.Link as={NavLink} to="/login">Login</Nav.Link>
            </>
          ) : (
            <Nav.Link onClick={logout}>Logout</Nav.Link>
          )}
        </Nav>
      </Container>
    </Navbar>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppNav />
        <Container>
          <Routes>
            <Route path="/" element={<div>Welcome to Course Management</div>} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />

            <Route path="/courses" element={<Courses />} />
            <Route path="/course/:id" element={<CourseDetail />} />
            <Route path="/course/:id/edit" element={<ProtectedRoute><CourseEdit /></ProtectedRoute>} />

          </Routes>
        </Container>
      </BrowserRouter>
    </AuthProvider>
  );
}