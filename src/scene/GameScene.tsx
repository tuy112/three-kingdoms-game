import Tile from './Tile'

export default function GameScene() {
  return (
    <>
      <Tile tileId="t1" position={[-2, 0, 0]} />
      <Tile tileId="t2" position={[0, 0, 0]} />
      <Tile tileId="t3" position={[2, 0, 0]} />
    </>
  )
}