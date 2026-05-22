import { useState } from 'react'
import './App.css'

import { Card } from './components/Card.jsx';
import { Menu } from './components/Menu.jsx';

import aguachilecamaron from './assets/aguachilecamaron.png';
import atun from './assets/atun.jpeg';

export default function App() {
  return (
    <>
    <Menu />
    <Card title="AguanChile Camarón" image={aguachilecamaron}/>
    <Card title="Atún con Mango" image={atun}/>

    </>
  )
}

