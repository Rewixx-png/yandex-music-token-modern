import React from 'react';
import { Card } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const TrustCard = ({ icon, title, text, size = '3x' }) => {
  return (
    <div className="col-md-6 col-lg-3 mb-4">
      <Card className="glass-card trust-card h-100 border-0">
        <div className="text-center card-header-icon pt-4">
          <FontAwesomeIcon size={size} icon={icon} />
        </div>
        <Card.Body>
          <Card.Title className="text-center h5 mb-3">{title}</Card.Title>
          <Card.Text className="text-center text-muted-custom small">
            {text}
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  );
};

export default TrustCard;
