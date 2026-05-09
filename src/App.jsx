import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Home from './pages/Home';
import Editor from './pages/Editor';
import Converter from './pages/Converter';

function App() {
  return (
    <Router>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/editor" element={<Editor />} />
          <Route path="/converter" element={<Converter />} />
          {/* Fallback routes */}
          <Route path="/templates" element={<Home />} />
          <Route path="/ai-tools" element={<Editor />} />
          <Route path="/citations" element={<Editor />} />
          <Route path="/layout" element={<Editor />} />
          <Route path="/documents" element={<Home />} />
        </Routes>
      </AppLayout>
    </Router>
  );
}

export default App;
