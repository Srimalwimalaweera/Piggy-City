import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom'; // මෙන්න අලුත් import එක

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter> {/* App එක BrowserRouter එකෙන් wrap කරනවා */}
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)