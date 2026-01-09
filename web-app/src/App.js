import React from 'react';
import { Col, Container, Image, Row } from 'react-bootstrap';
import AuthForm from './components/AuthForm';
import TrustCard from './components/TrustCard';

const Link = ({ url, text, children }) => {
  return (
    <a href={url} target="_blank" rel="noreferrer">
      {text || children}
    </a>
  );
};

const App = () => {
  return (
    <Container className="py-5">
      <Row className="justify-content-center mb-5">
        <Col md={8} lg={6} xl={5}>
          <div className="text-center logo-container">
            <Image src="logo.png" width="120" roundedCircle className="mb-3 shadow-lg" />
            <h1 className="h3 mb-2 fw-bold">Yandex Music Token</h1>
            <p className="text-muted-custom">
              Полноценный клиент сервиса Яндекс.Музыка в Telegram
            </p>
          </div>
          
          <AuthForm Link={Link} />
        </Col>
      </Row>

      <Row className="justify-content-center mt-5">
        <Col xs={12}>
          <h2 className="text-center mb-4 fw-bold">Почему это безопасно?</h2>
        </Col>
        
        <TrustCard 
          icon={['fab', 'yandex']} 
          title="Напрямую"
          text="Данные отправляются сразу на серверы Яндекс без посредников."
        />
        <TrustCard 
          icon="lock" 
          title="HTTPS"
          text="Вся информация передается исключительно в зашифрованном виде."
        />
        <TrustCard 
          icon="key" 
          title="Конфиденциально"
          text="Мы не храним пароли. Сервер использует только временные данные."
        />
        <TrustCard 
          icon="code" 
          title="Open Source"
          text="Весь исходный код проекта открыт и доступен на GitHub."
        />
      </Row>

      <footer className="mt-5 pt-4 border-top border-secondary">
        <Container>
          <Row className="d-flex justify-content-between align-items-center">
            <Col xs="auto" className="text-muted-custom small">
              Исходный код: <Link text="yandex-music-token" url="https://github.com/MarshalX/yandex-music-token" />
            </Col>
            <Col xs="auto" className="text-muted-custom small">
              Автор: <Link text="@MarshalX" url="https://github.com/MarshalX/" />
            </Col>
          </Row>
        </Container>
      </footer>
    </Container>
  );
};

export default App;
