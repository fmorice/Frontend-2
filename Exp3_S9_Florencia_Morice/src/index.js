import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App';
import store from './app/store';
import reportWebVitals from './reportWebVitals';

const publicUrl = (process.env.PUBLIC_URL || '').replace(/\/$/, '');

function renderApp() {
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(
    <React.StrictMode>
      <Provider store={store}>
        <App />
      </Provider>
    </React.StrictMode>
  );

  reportWebVitals();
}

if (process.env.NODE_ENV === 'test') {
  renderApp();
} else {
  if (publicUrl && window.location.pathname === publicUrl) {
    window.history.replaceState(
      window.history.state,
      '',
      `${publicUrl}/${window.location.search}${window.location.hash}`,
    );
  }

  const { worker } = require('./mocks/browser');
  worker.start({
    serviceWorker: {
      url: `${publicUrl}/mockServiceWorker.js`,
      options: {
        scope: publicUrl ? `${publicUrl}/` : '/',
      },
    },
    onUnhandledRequest: 'bypass',
  }).then(renderApp);
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
