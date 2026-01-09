class YandexMusicApi {
  oauth_url = 'https://oauth.yandex.com';
  client_id = '23cabbbdc6cd418abb4b39c32c41195d';
  client_secret = '53bc75238f0c4d08a118e51fe9203300';

  generate_token_by_username_and_password = async (username, password, x_captcha_answer, x_captcha_key) => {
    const url = `${this.oauth_url}/token`;

    let data = {
      grant_type: 'password',
      client_id: this.client_id,
      client_secret: this.client_secret,
      username: username,
      password: password
    };

    if (x_captcha_answer && x_captcha_key) {
      data = { ...data, x_captcha_answer, x_captcha_key };
    }

    try {
      const response = await this.post(url, data);
      const json = await response.json();
      return json['access_token'];
    } catch (error) {
      throw error;
    }
  };

  serialize = (obj) => {
    return Object.keys(obj)
      .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(obj[key]))
      .join('&');
  };

  handleCaptcha = (errorMessage, json) => {
    if (errorMessage.includes('Wrong')) {
      throw new CaptchaWrong(json);
    } else {
      throw new CaptchaRequired(json);
    }
  };

  post = async (url, data) => {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: this.serialize(data)
    });

    if (!response.ok) {
      const json = await response.json();
      const message = json.error_description || 'Unknown HTTP Error';
      
      if (message.includes('CAPTCHA')) {
        return this.handleCaptcha(message, json);
      } else {
        throw new Error(message);
      }
    }
    
    return response;
  };
}

class CaptchaRequired extends Error {
  constructor(body) {
    super();
    this.body = body;
  }
}

class CaptchaWrong extends Error {
  constructor(body) {
    super();
    this.body = body;
  }
}

export { YandexMusicApi, CaptchaRequired, CaptchaWrong };
