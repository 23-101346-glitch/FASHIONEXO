import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Loading from './pages/loading';


function Paths() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Loading />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default Paths;