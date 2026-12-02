import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import About from './componenets/About.jsx'
import AxiosUsers from './componenets/AxiosUsers.jsx'
import ConditionalRendering from './componenets/Conditional_Rendering.jsx'
import EventHandling from './componenets/EventHandling.jsx'
import Employees from './componenets/Employees.jsx'
import FetchUsers from './componenets/FetchUsers.jsx'
import Home from './componenets/Home.jsx'
import ListKey from './componenets/ListKey.jsx'
import Registration from './componenets/Registration.jsx'
import StateEx from './componenets/StateEx.jsx'
import UseEffectEx from './componenets/UseEffectEx.jsx'

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link> |{' '}
        <Link to="/employees">Employees</Link> | <Link to="/counter">Counter</Link>{' '}
        | <Link to="/events">Event Handling</Link> |{' '}
        <Link to="/conditional-rendering">Conditional Rendering</Link> |{' '}
        <Link to="/list-key">Lists &amp; Keys</Link> |{' '}
        <Link to="/registration">Registration</Link> |{' '}
        <Link to="/use-effect">useEffect</Link> |{' '}
        <Link to="/fetch-users">Fetch API</Link> |{' '}
        <Link to="/axios-users">Axios</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/counter" element={<StateEx />} />
        <Route path="/events" element={<EventHandling />} />
        <Route path="/conditional-rendering" element={<ConditionalRendering />} />
        <Route path="/list-key" element={<ListKey />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/use-effect" element={<UseEffectEx />} />
        <Route path="/fetch-users" element={<FetchUsers />} />
        <Route path="/axios-users" element={<AxiosUsers />} />
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
