import React from 'react';
//импортируем библиотеку React чтобы JSX код работал для JavaScript
import ReactDOM from 'react-dom/client';
import './index.css';
//стили из указанного файла будут применяться ко всему приложению, указываем точный путь
import App from './App';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

