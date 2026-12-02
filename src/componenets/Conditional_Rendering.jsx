import { useState } from 'react';

function ConditionalRendering() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <main>
      <h1>{isLoggedIn ? 'Welcome to Dashboard' : 'Please Login'}</h1>
      <button
        type="button"
        onClick={() => setIsLoggedIn((currentState) => !currentState)}
      >
        {isLoggedIn ? 'Logout' : 'Login'}
      </button>
      <p>{isLoggedIn ? 'You are viewing the dashboard.' : 'Login to access the dashboard.'}</p>
      <p>This is a UI demonstration only, not real authentication.</p>
    </main>
  );
}

export default ConditionalRendering;
