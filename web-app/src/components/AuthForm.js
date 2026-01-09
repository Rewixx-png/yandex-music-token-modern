import React, { useState } from 'react';
import { Button, Col, Form, Image, Row, Alert, Spinner } from 'react-bootstrap';
import { CaptchaRequired, CaptchaWrong, YandexMusicApi } from '../Api';

const api = new YandexMusicApi();

const AuthForm = ({ Link }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    x_captcha_answer: ''
  });
  
  const [state, setState] = useState({
    error: null,
    token: null,
    x_captcha_url: null,
    x_captcha_key: null,
    loading: false
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setState(prev => ({ ...prev, error: null }));
  };

  const handleCopyClick = (e) => {
    e.preventDefault();
    if (navigator.clipboard && state.token) {
      navigator.clipboard.writeText(state.token);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const token = await api.generate_token_by_username_and_password(
        formData.username,
        formData.password,
        formData.x_captcha_answer,
        state.x_captcha_key
      );

      window.location.href = `tg://resolve?domain=music_yandex_bot&start=${token}`;
      setState(prev => ({
        ...prev,
        token,
        loading: false,
        x_captcha_url: null,
        x_captcha_key: null
      }));

    } catch (error) {
      let newState = { loading: false, token: null };

      if (error instanceof CaptchaRequired || error instanceof CaptchaWrong) {
        const { x_captcha_url, x_captcha_key, error_description } = error.body;
        newState = {
          ...newState,
          x_captcha_url,
          x_captcha_key,
          error: error_description
        };
      } else {
        newState = {
          ...newState,
          error: error.message
        };
      }
      
      setState(prev => ({ ...prev, ...newState }));
    }
  };

  if (state.token) {
    return (
      <div className="glass-card p-4 animate__animated animate__fadeIn">
        <div className="text-center mb-4">
          <h4 className="text-success mb-3">Успешная авторизация!</h4>
          <p className="text-muted-custom">Ваш токен готов к использованию.</p>
        </div>
        
        <a href={`https://t.me/music_yandex_bot?start=${state.token}`} className="text-decoration-none">
          <Button variant="primary" size="lg" className="w-100 mb-3">
            Перейти в бота
          </Button>
        </a>
        
        <div className="text-center">
          <a href="/#" onClick={handleCopyClick} className="text-warning">
            Скопировать токен вручную
          </a>
        </div>
      </div>
    );
  }

  return (
    <Form className="glass-card p-4">
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Логин или email</Form.Label>
        <Form.Control
          name="username"
          onChange={handleChange}
          type="email"
          placeholder="example@yandex.ru"
          value={formData.username}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Пароль</Form.Label>
        <Form.Control
          name="password"
          onChange={handleChange}
          type="password"
          placeholder="Ваш пароль"
          value={formData.password}
        />
        <div className="text-end mt-1">
          <Link url="https://passport.yandex.ru/auth/restore/" text="Забыли пароль?" />
        </div>
      </Form.Group>

      {state.x_captcha_url && (
        <div className="captcha-container mb-3 p-2 border border-warning rounded">
          <Form.Group controlId="formBasicCaptcha">
            <Row className="mb-2 align-items-center">
              <Col xs={8}>
                <Image fluid src={state.x_captcha_url} rounded />
              </Col>
              <Col xs={4}>
                <Button variant="outline-light" size="sm" onClick={handleSubmit} disabled={state.loading}>
                  Обновить
                </Button>
              </Col>
            </Row>
            <Form.Control
              name="x_captcha_answer"
              onChange={handleChange}
              type="text"
              placeholder="Введите символы с картинки"
              value={formData.x_captcha_answer}
            />
          </Form.Group>
        </div>
      )}

      {state.error && (
        <Alert variant="danger" className="mt-3 bg-opacity-25 bg-danger text-light border-danger">
          <div className="fw-bold mb-1">Ошибка: {state.error}</div>
          <div className="small opacity-75">
            Если ошибка повторяется, попробуйте другие способы входа:
            <ul className="mb-0 mt-1 ps-3">
              <li><a href="https://github.com/MarshalX/yandex-music-token/releases" className="text-light text-decoration-underline">Android приложение</a></li>
              <li><a href="https://chrome.google.com/webstore/detail/yandex-music-token/lcbjeookjibfhjjopieifgjnhlegmkib" className="text-light text-decoration-underline">Расширение Chrome</a></li>
            </ul>
          </div>
        </Alert>
      )}

      <Button 
        variant="primary" 
        type="submit" 
        className="w-100 mb-3 mt-2" 
        onClick={handleSubmit}
        disabled={state.loading}
      >
        {state.loading ? <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" /> : 'Войти'}
      </Button>
      
      <div className="text-center">
        <span className="text-muted-custom small">Нет аккаунта? </span>
        <Link url="https://passport.yandex.ru/registration" text="Создать ID" />
      </div>
    </Form>
  );
};

export default AuthForm;
