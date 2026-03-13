import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Spinner, Badge, Button, Modal } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { packageService, subscriptionService, authService } from '../services/api';
import { toast } from 'react-toastify';

const PackageDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [subscribing, setSubscribing] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const user = authService.getCurrentUser();

  useEffect(() => {
    if (!user) {
      toast.error('You must be logged in to view this page.');
      navigate('/login');
      return;
    }
    fetchPackageDetails();
  }, [id, user?.id, navigate]);

  const fetchPackageDetails = async () => {
    try {
      const data = await packageService.getPackageById(id);
      setPkg(data);
    } catch (error) {
      toast.error('Failed to load package details.');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async () => {
    setSubscribing(true);
    try {
      await subscriptionService.subscribe(user.id, pkg.id);
      toast.success(`Successfully subscribed to ${pkg.packageName}!`);
      setShowConfirm(false);
      navigate('/my-subscriptions');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Subscription failed. Please try again.');
    } finally {
      setSubscribing(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center min-vh-100 py-5 pt-5 mt-5">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  if (!pkg) return null;

  return (
    <Container className="py-5 mt-4">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <div className="premium-card p-4 p-md-5">
            <h1 className="fw-bold mb-3">{pkg.packageName}</h1>
            <Badge bg="primary" className="rounded-pill p-2 px-3 fw-bold bg-opacity-25 text-primary border border-primary border-opacity-50 mb-4 fs-6">
              {pkg.dataAmount} Data
            </Badge>

            <div className="mb-4 pb-4 border-bottom border-secondary">
              <span className="display-4 fw-bolder text-gradient">{formatCurrency(pkg.price)}</span>
              <span className="text-muted fs-5 ms-2">/ {pkg.durationDays} Days</span>
            </div>

            <div className="mb-5">
              <h5 className="fw-bold mb-3 text-white">What's included:</h5>
              <p className="text-muted fs-5 mb-4">{pkg.description}</p>
              
              <ul className="list-unstyled mb-4 text-muted fs-5">
                <li className="mb-3 d-flex align-items-center">
                  <span className="bg-primary bg-opacity-25 rounded-circle p-1 me-3 text-primary d-inline-flex">
                    <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z"/>
                    </svg>
                  </span>
                  High-speed 4G/5G Network
                </li>
                <li className="mb-3 d-flex align-items-center">
                  <span className="bg-primary bg-opacity-25 rounded-circle p-1 me-3 text-primary d-inline-flex">
                    <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z"/>
                    </svg>
                  </span>
                  Valid for {pkg.durationDays} Days
                </li>
                <li className="mb-3 d-flex align-items-center">
                  <span className="bg-primary bg-opacity-25 rounded-circle p-1 me-3 text-primary d-inline-flex">
                    <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z"/>
                    </svg>
                  </span>
                  Instant Activation
                </li>
              </ul>
            </div>

            <Button 
              className="btn-premium w-100 py-3 fs-5" 
              onClick={() => setShowConfirm(true)}
            >
              Confirm Subscription
            </Button>
            <Button 
              variant="link" 
              className="w-100 mt-3 text-muted text-decoration-none hover-text-white transition-colors" 
              onClick={() => navigate(-1)}
            >
              Cancel and Go Back
            </Button>
          </div>
        </Col>
      </Row>

      {/* Confirmation Modal styled to fit the dark theme */}
      <Modal show={showConfirm} onHide={() => setShowConfirm(false)} centered contentClassName="bg-dark text-light border border-secondary shadow-lg">
        <Modal.Header closeButton closeVariant="white" className="border-secondary">
          <Modal.Title className="fw-bold">Confirm Purchase</Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-4">
          <p className="fs-5 mb-1">You are about to subscribe to:</p>
          <p className="fs-3 fw-bold text-gradient mb-4">{pkg.packageName}</p>
          <div className="p-3 bg-secondary bg-opacity-25 rounded-3 border border-secondary mb-4">
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Data Allowance</span>
              <span className="fw-semibold">{pkg.dataAmount}</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Validity</span>
              <span className="fw-semibold">{pkg.durationDays} Days</span>
            </div>
            <hr className="border-secondary" />
            <div className="d-flex justify-content-between">
              <span className="fw-bold">Total Payment</span>
              <span className="fw-bold fs-5">{formatCurrency(pkg.price)}</span>
            </div>
          </div>
          <p className="text-muted small">By confirming, the amount will be deducted from your account balance.</p>
        </Modal.Body>
        <Modal.Footer className="border-secondary border-opacity-50">
          <Button variant="outline-light" onClick={() => setShowConfirm(false)} disabled={subscribing} className="btn-outline-premium px-4 border-secondary text-white">
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubscribe} disabled={subscribing} className="btn-premium px-4">
            {subscribing ? <Spinner as="span" animation="border" size="sm" /> : 'Pay Now'}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default PackageDetail;
