import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Spinner } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/api';
import { toast } from 'react-toastify';

const Register = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authService.register(formData.username, formData.email, formData.password);
      toast.success('Registration successful!');
      navigate('/');
    } catch (error) {
      if (error.response?.data?.errors) {
        Object.values(error.response.data.errors).forEach(err => toast.error(err));
      } else {
        toast.error(error.response?.data?.message || 'Registration failed.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="d-flex align-items-center justify-content-center min-vh-100 py-5">
      <Row className="w-100 justify-content-center">
        <Col md={6} lg={5}>
          <div className="premium-card p-4 p-sm-5">
            <h2 className="text-center fw-bold mb-4">
              Join <span className="text-gradient">DataConnect</span>
            </h2>
            <p className="text-center text-muted mb-4">
              Create an account to manage your data subscriptions.
            </p>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="username">
                <Form.Label className="text-muted fw-semibold">Username</Form.Label>
                <Form.Control
                  type="text"
                  name="username"
                  placeholder="Choose a username"
                  className="premium-input"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  minLength={3}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="email">
                <Form.Label className="text-muted fw-semibold">Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="premium-input"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="password">
                <Form.Label className="text-muted fw-semibold">Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  className="premium-input"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                />
              </Form.Group>

              <Button
                type="submit"
                className="btn-premium w-100 py-2 mb-3"
                disabled={loading}
              >
                {loading ? <Spinner as="span" animation="border" size="sm" /> : 'Create Account'}
              </Button>

              <div className="text-center text-muted">
                Already have an account?{' '}
                <Link to="/login" className="text-gradient fw-bold text-decoration-none">
                  Log In
                </Link>
              </div>
            </Form>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Register;
