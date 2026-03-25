import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useEffect } from 'react'
import { useGameStore } from './store/gameStore'
import GameScene from './scene/GameScene'


export default function App() {
  const initGame = useGameStore((s) => s.initGame)
  const applyGrowth = useGameStore((s) => s.applyGrowth)

  useEffect(() => {
    initGame()

    const interval = setInterval(() => {
      applyGrowth()
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <Canvas camera={{ position: [5, 6, 8], fov: 50 }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 10, 5]} />

      <GameScene />

      <OrbitControls />
    </Canvas>
  )
}
