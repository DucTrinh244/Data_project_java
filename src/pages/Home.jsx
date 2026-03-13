import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Spinner, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { packageService, authService } from '../services/api';
import { toast } from 'react-toastify';

const Home = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const data = await packageService.getAllPackages();
      setPackages(data);
    } catch (error) {
      toast.error('Failed to load data packages. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribeClick = (pkgId) => {
    if (!user) {
      toast.info('Please log in to subscribe to a data package.');
      navigate('/login');
      return;
    }
    navigate(`/package/${pkgId}`);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  return (
    <Container className="py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold mb-3">
          Unleash Your <span className="text-gradient">Potential</span>
        </h1>
        <p className="lead text-muted mx-auto" style={{ maxWidth: '600px' }}>
          Choose the perfect data package tailored for your lifestyle. High-speed, affordable, and reliable internet everywhere you go.
        </p>
      </div>

      {loading ? (
        <div className="d-flex justify-content-center my-5">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : (
        <Row className="g-4">
          {packages.map((pkg) => (
            <Col key={pkg.id} lg={4} md={6}>
              <div className="premium-card h-100 d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <h3 className="h4 fw-bold text-white mb-0">{pkg.packageName}</h3>
                  <Badge bg="primary" className="rounded-pill p-2 px-3 fw-bold bg-opacity-25 text-primary border border-primary border-opacity-50">
                    {pkg.dataAmount}
                  </Badge>
                </div>
                
                <div className="mb-4">
                  <span className="fs-1 fw-bolder text-gradient">{formatCurrency(pkg.price)}</span>
                  <span className="text-muted ms-2">/ {pkg.durationDays} Days</span>
                </div>
                
                <p className="text-muted flex-grow-1 mb-4">
                  {pkg.description}
                </p>
                
                <ul className="list-unstyled mb-4 text-muted">
                  <li className="mb-2 d-flex align-items-center">
                    <svg className="bi text-primary me-2" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z"/>
                    </svg>
                    High-speed 4G/5G Network
                  </li>
                  <li className="mb-2 d-flex align-items-center">
                    <svg className="bi text-primary me-2" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z"/>
                    </svg>
                    Valid for {pkg.durationDays} Days
                  </li>
                  <li className="mb-2 d-flex align-items-center">
                    <svg className="bi text-primary me-2" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z"/>
                    </svg>
                    Instant Activation
                  </li>
                </ul>
                
                <button 
                  className="btn-premium w-100" 
                  onClick={() => handleSubscribeClick(pkg.id)}
                >
                  Subscribe Now
                </button>
              </div>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default Home;
