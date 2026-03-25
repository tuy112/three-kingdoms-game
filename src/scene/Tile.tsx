import { useGameStore } from '../store/gameStore'

interface Props {
  tileId: string
  position?: [number, number, number]
}

export default function Tile({ tileId, ...props }: Props) {
  const tile = useGameStore((s) => s.tiles[tileId])
  const nations = useGameStore((s) => s.nations)
  const sendArmy = useGameStore((s) => s.sendArmy)

  if (!tile) return null

  const color = nations[tile.owner].color

  return (
    <mesh
      {...props}
      onClick={() => {
        sendArmy(tileId, 't2')
      }}
    >
      <boxGeometry args={[1, 0.2, 1]} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}