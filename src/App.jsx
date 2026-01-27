import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Translation from './Translation.jsx'
import Feature from './Feature.jsx'
import HappyPath from './HappyPath.jsx'
import Scenario from './Scenario.jsx'
import Rubic from './Rubic.jsx'
import UserStory from './UserStory.jsx'

function App() {
  return (
    <div>
      <Translation /> 
      <Feature /> 
      <HappyPath /> 
      <Rubic /> 
      <Scenario /> 
      <UserStory /> 
    </div>
  )
}

export default App