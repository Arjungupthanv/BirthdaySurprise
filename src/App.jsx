import { useState } from 'react'
import './App.css'
import GuideCharacter from './components/GuideCharacter'
import Intro from './components/Intro'
import BadmintonScene from './components/BadmintonScene'
import MiniGame1 from './components/MiniGame1'
import MiniGame2 from './components/MiniGame2'
import Finale from './components/Finale'

function App() {
  const [gameState, setGameState] = useState('intro') // intro, badminton, game1, game2, finale

  const nextStep = (step) => {
    setGameState(step)
  }

  return (
    <div className="container">
      {/* Background elements can go here if global */}
      
      {gameState === 'intro' && <Intro onNext={() => nextStep('badminton')} />}
      {gameState === 'badminton' && <BadmintonScene onNext={() => nextStep('game1')} />}
      {gameState === 'game1' && <MiniGame1 onNext={() => nextStep('game2')} />}
      {gameState === 'game2' && <MiniGame2 onNext={() => nextStep('finale')} />}
      {gameState === 'finale' && <Finale />}
      
      {/* Guide Character overlays everything except maybe finale? */}
      <GuideCharacter currentState={gameState} />
    </div>
  )
}

export default App
