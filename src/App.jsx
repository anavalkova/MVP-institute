import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import BranchProduct from './pages/BranchProduct';
import BranchProfessional from './pages/BranchProfessional';
import BranchParenting from './pages/BranchParenting';
import Library from './pages/Library';
import Partners from './pages/Partners';
import Team from './pages/Team';
import Terms from './pages/Terms';

export default function App() {
  return (
    <BrowserRouter>
      <div className="overflow-x-hidden" style={{ backgroundColor: '#050505', minHeight: '100vh' }}>
        <ScrollToTop />
        <Nav />
        <main>
          <Routes>
            <Route path="/"                       element={<Home />} />
            <Route path="/branch/product"         element={<BranchProduct />} />
            <Route path="/branch/professional"    element={<BranchProfessional />} />
            <Route path="/branch/parenting"       element={<BranchParenting />} />
            <Route path="/library"                element={<Library />} />
            <Route path="/partners"               element={<Partners />} />
            <Route path="/team"                   element={<Team />} />
            <Route path="/terms"                  element={<Terms />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
