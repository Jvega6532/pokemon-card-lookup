import './App.css'
import { Outlet, Link } from 'react-router'

function App() {

  return (
    <>
      <header>
        <h1>Pokemon Card Lookup</h1>
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/cards/:cardId">Card Details</Link></li>
          </ul>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>

      <footer>
        Footer
      </footer>
    </>
  )
}

export default App
