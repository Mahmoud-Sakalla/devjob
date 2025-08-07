import './App.css';

import Header from './components/Header/Header';
import JobLists from './components/Jobs/JobLists';
import JobDetails from './components/Job-details/JobDetails';

import { Route , Routes , Navigate} from 'react-router-dom';





function App() {
  return (
    <div className="App">
      <Header />
      

      <Routes>
          <Route path='/' element={<Navigate to="/jobs" />} />             {/* ****  new *** */}
          <Route path='/jobs' element={<JobLists />} />
          <Route path='/jobs/:positionJobs' element={<JobDetails />} />           
      </Routes>

    </div>
  );
}

export default App;
