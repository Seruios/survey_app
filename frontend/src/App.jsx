import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SurveyList from './components/SurveyList';
import SurveyDetail from './components/SurveyDetail';
import SurveyStats from './components/SurveyStats';

function App() {
  return (
    <BrowserRouter>
      <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px', fontFamily: 'sans-serif' }}>
        <h1 style={{ textAlign: 'center', color: '#333' }}>Платформа Опросов</h1>
        
        <Routes>
          <Route path="/" element={<SurveyList />} />
          <Route path="/survey/:id" element={<SurveyDetail />} /> 
          <Route path="/survey/:id/stats" element={<SurveyStats />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;