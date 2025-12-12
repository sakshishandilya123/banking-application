import React, { useState, useEffect } from 'react';
import LoadingSpinner from '../common/LoadingSpinner';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { getAccountBalance, payBill, getBillPaymentHistory } from '../../services/auth';

const PayBills = ({ user }) => {
  const [selectedBillType, setSelectedBillType] = useState('ELECTRICITY');
  const [accountBalance, setAccountBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [billHistory, setBillHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const [formData, setFormData] = useState({
    billType: 'ELECTRICITY',
    consumerNumber: '',
    amount: '',
    serviceProvider: '',
    description: ''
  });

  const billTypes = {
    ELECTRICITY: {
      name: 'Electricity Bill',
      icon: '⚡',
      color: '#f59e0b',
      placeholder: 'Enter Consumer/Meter Number'
    },
    WATER: {
      name: 'Water Bill',
      icon: '💧',
      color: '#3b82f6',
      placeholder: 'Enter Consumer/Meter Number'
    },
    GAS: {
      name: 'Gas Bill',
      icon: '🔥',
      color: '#ef4444',
      placeholder: 'Enter Consumer/Meter Number'
    },
    INTERNET: {
      name: 'Internet/Broadband',
      icon: '📡',
      color: '#8b5cf6',
      placeholder: 'Enter Account Number'
    },
    MOBILE: {
      name: 'Mobile Recharge',
      icon: '📱',
      color: '#10b981',
      placeholder: 'Enter Mobile Number'
    },
    DTH: {
      name: 'DTH/Cable',
      icon: '📺',
      color: '#ec4899',
      placeholder: 'Enter Subscriber ID'
    },
    INSURANCE: {
      name: 'Insurance Premium',
      icon: '🛡️',
      color: '#6366f1',
      placeholder: 'Enter Policy Number'
    },
    EDUCATION: {
      name: 'Education Fee',
      icon: '🎓',
      color: '#14b8a6',
      placeholder: 'Enter Roll Number/Student ID'
    },
    MUNICIPAL: {
      name: 'Municipal Tax',
      icon: '🏛️',
      color: '#64748b',
      placeholder: 'Enter Property/Account Number'
    },
    OTHER: {
      name: 'Other Bills',
      icon: '📄',
      color: '#78716c',
      placeholder: 'Enter Account/Reference Number'
    }
  };

  useEffect(() => {
    loadInitialData();
  }, [user]);

  const loadInitialData = async () => {
    setLoading(true);
    setApiError('');
    try {
      const balanceResult = await getAccountBalance(user.accountNumber);
      if (balanceResult.success) {
        setAccountBalance(balanceResult.balance);
      }

      const historyResult = await getBillPaymentHistory(user.accountNumber);
      if (historyResult.success) {
        setBillHistory(historyResult.payments);
      }
    } catch (error) {
      setApiError('Failed to load account data');
    } finally {
      setLoading(false);
    }
  };

  const handleBillTypeChange = (type) => {
    setSelectedBillType(type);
    setFormData(prev => ({
      ...prev,
      billType: type
    }));
    setApiError('');
    setSuccessMessage('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.consumerNumber.trim()) {
      setApiError(`Please enter the ${billTypes[selectedBillType].placeholder.toLowerCase()}`);
      return false;
    }

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      setApiError('Please enter a valid amount');
      return false;
    }

    if (parseFloat(formData.amount) > accountBalance) {
      setApiError('Insufficient balance in your account');
      return false;
    }

    if (!formData.serviceProvider.trim()) {
      setApiError('Please enter the service provider name');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setSuccessMessage('');

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);

    try {
      const result = await payBill({
        accountNumber: user.accountNumber,
        billType: formData.billType,
        consumerNumber: formData.consumerNumber,
        amount: parseFloat(formData.amount),
        serviceProvider: formData.serviceProvider,
        description: formData.description || `${billTypes[selectedBillType].name} Payment`
      });

      if (result.success) {
        setSuccessMessage(`${billTypes[selectedBillType].name} paid successfully! Transaction ID: ${result.transactionId}`);
        
        // Update balance
        setAccountBalance(result.newBalance);
        
        // Reset form
        setFormData({
          billType: selectedBillType,
          consumerNumber: '',
          amount: '',
          serviceProvider: '',
          description: ''
        });

        // Refresh history
        const historyResult = await getBillPaymentHistory(user.accountNumber);
        if (historyResult.success) {
          setBillHistory(historyResult.payments);
        }

        // Clear success message after 5 seconds
        setTimeout(() => setSuccessMessage(''), 5000);
      } else {
        setApiError(result.error || 'Failed to process bill payment');
      }
    } catch (error) {
      setApiError(error.message || 'An error occurred while processing the payment');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <LoadingSpinner size="large" message="Loading bill payment..." />
      </div>
    );
  }

  return (
    <div className="pay-bills">
      <div className="dashboard-header">
        <h1>Pay Bills</h1>
        <p>Pay all your utility bills and recharges from one place</p>
      </div>

      {/* Account Balance Card */}
      <div className="card mb-4" style={{ backgroundColor: '#f0fdf4', borderLeft: '4px solid #10b981' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ margin: '0 0 0.5rem 0', color: '#6b7280', fontSize: '0.875rem' }}>Available Balance</p>
            <h2 style={{ margin: 0, color: '#059669', fontSize: '2rem', fontWeight: '700' }}>
              {formatCurrency(accountBalance)}
            </h2>
          </div>
          <div style={{ fontSize: '3rem' }}>💰</div>
        </div>
      </div>

      <div className="grid grid-2" style={{ gap: '2rem' }}>
        {/* Bill Type Selection */}
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem' }}>Select Bill Type</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
            {Object.entries(billTypes).map(([key, config]) => (
              <button
                key={key}
                onClick={() => handleBillTypeChange(key)}
                style={{
                  padding: '1rem',
                  border: `2px solid ${selectedBillType === key ? config.color : '#e2e8f0'}`,
                  borderRadius: '8px',
                  backgroundColor: selectedBillType === key ? `${config.color}15` : '#f8fafc',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{config.icon}</div>
                <div style={{
                  fontSize: '0.875rem',
                  fontWeight: selectedBillType === key ? '600' : '500',
                  color: selectedBillType === key ? config.color : '#475569'
                }}>
                  {config.name}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Payment Form */}
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem' }}>
            {billTypes[selectedBillType].icon} {billTypes[selectedBillType].name}
          </h3>

          {apiError && (
            <div style={{
              padding: '1rem',
              backgroundColor: '#fef2f2',
              borderRadius: '8px',
              border: '1px solid #fecaca',
              color: '#dc2626',
              marginBottom: '1rem',
              fontSize: '0.875rem'
            }}>
              ❌ {apiError}
            </div>
          )}

          {successMessage && (
            <div style={{
              padding: '1rem',
              backgroundColor: '#f0fdf4',
              borderRadius: '8px',
              border: '1px solid #86efac',
              color: '#059669',
              marginBottom: '1rem',
              fontSize: '0.875rem'
            }}>
              ✅ {successMessage}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Consumer/Account Number *</label>
              <input
                type="text"
                name="consumerNumber"
                className="form-input"
                placeholder={billTypes[selectedBillType].placeholder}
                value={formData.consumerNumber}
                onChange={handleInputChange}
                disabled={submitting}
              />
            </div>

            <div className="form-group">
              <label>Service Provider Name *</label>
              <input
                type="text"
                name="serviceProvider"
                className="form-input"
                placeholder="e.g., TATA Power, JWAL, Airtel, etc."
                value={formData.serviceProvider}
                onChange={handleInputChange}
                disabled={submitting}
              />
            </div>

            <div className="form-group">
              <label>Amount to Pay *</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '12px', top: '10px', color: '#6b7280' }}>₹</span>
                <input
                  type="number"
                  name="amount"
                  className="form-input"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={handleInputChange}
                  disabled={submitting}
                  step="0.01"
                  min="0"
                  style={{ paddingLeft: '28px' }}
                />
              </div>
              <small style={{ color: '#6b7280', marginTop: '4px' }}>
                Available: {formatCurrency(accountBalance)}
              </small>
            </div>

            <div className="form-group">
              <label>Description (Optional)</label>
              <input
                type="text"
                name="description"
                className="form-input"
                placeholder="Add a note (e.g., Monthly bill, Late payment, etc.)"
                value={formData.description}
                onChange={handleInputChange}
                disabled={submitting}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
              style={{
                width: '100%',
                padding: '0.75rem',
                marginTop: '1rem',
                backgroundColor: billTypes[selectedBillType].color,
                borderColor: billTypes[selectedBillType].color
              }}
            >
              {submitting ? 'Processing Payment...' : `Pay ${billTypes[selectedBillType].name}`}
            </button>
          </form>

          {/* Quick Amount Suggestions */}
          <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #e2e8f0' }}>
            <label style={{ fontSize: '0.875rem', color: '#6b7280', display: 'block', marginBottom: '0.5rem' }}>
              Quick amounts:
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
              {[500, 1000, 2000, 5000].map(amt => (
                <button
                  key={amt}
                  onClick={() => setFormData(prev => ({ ...prev, amount: amt.toString() }))}
                  style={{
                    padding: '0.5rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '4px',
                    backgroundColor: '#f9fafb',
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = billTypes[selectedBillType].color + '20';
                    e.target.style.borderColor = billTypes[selectedBillType].color;
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = '#f9fafb';
                    e.target.style.borderColor = '#d1d5db';
                  }}
                >
                  ₹{amt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Payment History */}
      {billHistory && billHistory.length > 0 && (
        <div className="card mt-4">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ margin: 0 }}>Recent Bill Payments</h3>
            <button
              onClick={() => setShowHistory(!showHistory)}
              style={{
                padding: '0.5rem 1rem',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                backgroundColor: '#f9fafb',
                cursor: 'pointer',
                fontSize: '0.875rem'
              }}
            >
              {showHistory ? 'Hide' : 'Show'} History
            </button>
          </div>

          {showHistory && (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
                    <th style={{ textAlign: 'left', padding: '0.75rem', color: '#6b7280' }}>Bill Type</th>
                    <th style={{ textAlign: 'left', padding: '0.75rem', color: '#6b7280' }}>Provider</th>
                    <th style={{ textAlign: 'left', padding: '0.75rem', color: '#6b7280' }}>Amount</th>
                    <th style={{ textAlign: 'left', padding: '0.75rem', color: '#6b7280' }}>Date</th>
                    <th style={{ textAlign: 'left', padding: '0.75rem', color: '#6b7280' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {billHistory.slice(0, 10).map((payment, index) => (
                    <tr key={index} style={{ borderBottom: '1px solid #e2e8f0' }}>
                      <td style={{ padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span>{billTypes[payment.bill_type]?.icon}</span>
                        <span>{billTypes[payment.bill_type]?.name}</span>
                      </td>
                      <td style={{ padding: '0.75rem', color: '#475569' }}>
                        {payment.service_provider}
                      </td>
                      <td style={{ padding: '0.75rem', fontWeight: '600', color: '#ef4444' }}>
                        -{formatCurrency(payment.amount)}
                      </td>
                      <td style={{ padding: '0.75rem', color: '#6b7280', fontSize: '0.875rem' }}>
                        {formatDate(payment.created_at)}
                      </td>
                      <td style={{ padding: '0.75rem' }}>
                        <span style={{
                          padding: '0.25rem 0.75rem',
                          borderRadius: '20px',
                          fontSize: '0.75rem',
                          fontWeight: '600',
                          backgroundColor: '#f0fdf4',
                          color: '#059669'
                        }}>
                          ✓ Success
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Information Box */}
      <div className="card mt-4" style={{ backgroundColor: '#f0f9ff', borderLeft: '4px solid #0284c7' }}>
        <h4 style={{ marginTop: 0, color: '#0369a1' }}>💡 Important Information</h4>
        <ul style={{ marginBottom: 0, color: '#475569', fontSize: '0.875rem', lineHeight: '1.6' }}>
          <li>Bills are paid directly to the service provider through our secure network</li>
          <li>Payment confirmation is sent to your registered email immediately</li>
          <li>Ensure you enter the correct consumer/account number to avoid payment issues</li>
          <li>Amount must be between ₹1 and your account balance</li>
          <li>Maximum 5 bills can be paid per day (limit may vary by bank)</li>
          <li>For international bills, contact customer support</li>
        </ul>
      </div>
    </div>
  );
};

export default PayBills;
