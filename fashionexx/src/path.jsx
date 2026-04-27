import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Loading from './pages/loading';
import Home from './pages/home';


function Paths() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="loading" element={<Loading />} />
         <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Paths;