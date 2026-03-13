import React, { useEffect, useState } from 'react';
import { Container, Table, Spinner, Badge, Alert } from 'react-bootstrap';
import { subscriptionService, authService } from '../services/api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const MySubscriptions = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = authService.getCurrentUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchSubscriptions();
  }, [user?.id, navigate]);

  const fetchSubscriptions = async () => {
    try {
      const data = await subscriptionService.getUserSubscriptions(user.id);
      const sortedData = data.sort((a,b) => new Date(b.startDate) - new Date(a.startDate));
      setSubscriptions(sortedData);
    } catch (error) {
      toast.error('Failed to load your subscriptions.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    if (status === 'ACTIVE') {
      return <span className="status-badge status-active">Active</span>;
    }
    if (status === 'EXPIRED') {
      return <span className="status-badge status-expired">Expired</span>;
    }
    return <Badge bg="secondary">{status}</Badge>;
  };

  if (loading) {
    return (
      <Container className="d-flex justify-content-center my-5">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <div className="mb-5 text-center">
        <h2 className="display-5 fw-bold mb-3">
          My <span className="text-gradient">Subscriptions</span>
        </h2>
        <p className="text-muted">Manage and track your active and past data packages.</p>
      </div>

      <div className="premium-card p-0 overflow-hidden">
        {subscriptions.length === 0 ? (
          <div className="p-5 text-center">
            <h4 className="text-muted mb-4">You don't have any subscriptions yet.</h4>
            <button className="btn-premium" onClick={() => navigate('/')}>
              Browse Data Packages
            </button>
          </div>
        ) : (
          <div className="table-responsive">
            <Table hover variant="dark" className="mb-0 align-middle">
              <thead className="bg-secondary bg-opacity-25 text-muted border-secondary">
                <tr>
                  <th className="py-3 px-4 fw-semibold border-bottom border-secondary">Package</th>
                  <th className="py-3 px-4 fw-semibold border-bottom border-secondary text-center">Data</th>
                  <th className="py-3 px-4 fw-semibold border-bottom border-secondary">Start Date</th>
                  <th className="py-3 px-4 fw-semibold border-bottom border-secondary">End Date</th>
                  <th className="py-3 px-4 fw-semibold border-bottom border-secondary text-end">Status</th>
                </tr>
              </thead>
              <tbody className="border-secondary border-opacity-50">
                {subscriptions.map((sub) => (
                  <tr key={sub.id} className="border-secondary">
                    <td className="py-3 px-4 border-bottom border-secondary border-opacity-50">
                      <span className="fw-bold d-block">{sub.packageName}</span>
                      <small className="text-muted">{sub.durationDays} Days</small>
                    </td>
                    <td className="py-3 px-4 text-center border-bottom border-secondary border-opacity-50">
                      <Badge bg="primary" className="rounded-pill p-2 px-3 fw-bold bg-opacity-25 text-primary border border-primary border-opacity-50">
                        {sub.dataAmount}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 border-bottom border-secondary border-opacity-50 text-muted">
                      {formatDate(sub.startDate)}
                    </td>
                    <td className="py-3 px-4 border-bottom border-secondary border-opacity-50 text-muted">
                      {sub.endDate ? formatDate(sub.endDate) : 'Never'}
                    </td>
                    <td className="py-3 px-4 text-end border-bottom border-secondary border-opacity-50">
                      {getStatusBadge(sub.status)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </div>
    </Container>
  );
};

export default MySubscriptions;
