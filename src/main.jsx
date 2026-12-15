import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Packages from './pages/Packages';
import Contact from './pages/Contact';
import { LangProvider } from './i18n';
import './styles.css';
function NotFound(){return <div className="not-found"><h1>Page not found.</h1><a href="/">Back to home</a></div>}
ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><LangProvider><BrowserRouter><Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="about" element={<About/>}/><Route path="services" element={<Services/>}/><Route path="portfolio" element={<Portfolio/>}/><Route path="packages" element={<Packages/>}/><Route path="contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Route></Routes></BrowserRouter></LangProvider></React.StrictMode>);
