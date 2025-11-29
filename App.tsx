import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import AddPatient from './components/AddPatient';
import ActivePatients from './components/ActivePatients';
import Monitoring from './components/Monitoring';
import About from './components/About';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex flex-col">
        <Header />
        <Toaster position="top-right" richColors />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add-patient" element={<AddPatient />} />
            <Route path="/active-patients" element={<ActivePatients />} />
            <Route path="/monitoring" element={<Monitoring />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
