import './app.css';

export default {
  config: {
    auth: {
      logo: '/logo-keylock.png',
    },
    menu: {
      logo: '/logo-keylock.png',
    },
    translations: {
      en: {
        "Auth.form.welcome.title": "Website Admin Website Keylock",
        "Auth.form.welcome.subtitle": "Silahkan Login Terlebih Dahulu",
      },
    },
  },
  bootstrap(app) {
    console.log("Custom admin loaded");
  },
};
