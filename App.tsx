import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import OdooBasics from './pages/OdooBasics';
import OdooFunctional from './pages/OdooFunctional';
import Templates from './pages/Templates';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import { PageRoute } from './types';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path={PageRoute.ABOUT} element={<About />} />
          <Route path={PageRoute.BASICS} element={<OdooBasics />} />
          <Route path={PageRoute.FUNCTIONAL} element={<OdooFunctional />} />
          <Route path={PageRoute.TEMPLATES} element={<Templates />} />
          <Route path={PageRoute.BLOG} element={<Blog />} />
          <Route path={PageRoute.CONTACT} element={<Contact />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
