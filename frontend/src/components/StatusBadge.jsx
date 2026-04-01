const colors = {
  APPLIED:      { bg: '#dbeafe', color: '#1d4ed8' },
  PHONE_SCREEN: { bg: '#fef3c7', color: '#92400e' },
  INTERVIEW:    { bg: '#e0e7ff', color: '#3730a3' },
  OFFER:        { bg: '#d1fae5', color: '#065f46' },
  REJECTED:     { bg: '#fee2e2', color: '#991b1b' },
  WITHDRAWN:    { bg: '#f3f4f6', color: '#374151' },
};

const labels = {
  APPLIED: 'Applied',
  PHONE_SCREEN: 'Phone Screen',
  INTERVIEW: 'Interview',
  OFFER: 'Offer',
  REJECTED: 'Rejected',
  WITHDRAWN: 'Withdrawn',
};

export default function StatusBadge({ status }) {
  const { bg, color } = colors[status] || colors.APPLIED;
  return (
    <span style={{
      background: bg, color, borderRadius: 999,
      padding: '2px 10px', fontSize: 12, fontWeight: 600,
    }}>
      {labels[status] || status}
    </span>
  );
}
