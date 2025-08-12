import '../css/app.css'; // Tailwind CSS を読み込み
import Home from './Pages/Home.jsx';
import Todos from './Pages/Todos.jsx'; 
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/todos" element={<Todos />}/>
            </Routes>
        </BrowserRouter>
    );
}

const container = document.getElementById('home');
if (container) {
    createRoot(container).render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
}
