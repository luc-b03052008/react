
import './App.css'

import { AboutMe } from './AboutMe/AboutMe'
import { TopTen } from './Top 10/Top10'
import { CookieClicker } from './cookiecliker/clicker.jsx'
import { Pokemonapi} from './Pokemon.jsx'


function App() {

  return (
    <main>
       <Pokemonapi />
       <CookieClicker />
      <AboutMe />
      <TopTen />
    
      

    </main>

  )
}

export default App
