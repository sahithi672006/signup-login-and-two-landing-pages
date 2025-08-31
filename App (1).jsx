import React, { useState } from 'react';
import Landing1 from './Landing1';
import Landing2 from './Landing2';
import SignUp from './SignUp';
import Login from './Login';

function App() {
  const [page, setPage] = useState('landing1');

  return (
    <div>
      {page === 'landing1' && <Landing1 goToNext={() => setPage('landing2')} goToSignUp={() => setPage('signup')} />}
      {page === 'landing2' && <Landing2 goToPrevious={() => setPage('landing1')} goToLogin={() => setPage('login')} />}
      {page === 'signup' && <SignUp goToLogin={() => setPage('login')} />}
      {page === 'login' && <Login goToSignUp={() => setPage('signup')} />}
    </div>
  );
}

export default App;
