import { create } from 'zustand'

export type NationId = 'wei' | 'shu' | 'wu' | 'neutral'

export interface Nation {
  id: NationId
  name: string
  color: string
  totalSoldiers: number
  maxSoldiers: number
}

export interface Tile {
  id: string
  owner: NationId
  soldiers: number
  neighbors: string[]
  lastGrowthAt: number
}

interface GameState {
  nations: Record<NationId, Nation>
  tiles: Record<string, Tile>

  initGame: () => void
  applyGrowth: () => void
  sendArmy: (fromId: string, toId: string) => void
}

export const useGameStore = create<GameState>((set, get) => ({
  nations: {
    wei: { id: 'wei', name: '위', color: '#4e79a7', totalSoldiers: 500, maxSoldiers: 10000 },
    shu: { id: 'shu', name: '촉', color: '#e15759', totalSoldiers: 500, maxSoldiers: 10000 },
    wu:  { id: 'wu',  name: '오', color: '#59a14f', totalSoldiers: 500, maxSoldiers: 10000 },
    neutral: { id: 'neutral', name: '중립', color: '#999', totalSoldiers: 0, maxSoldiers: 0 }
  },

  tiles: {},

  initGame: () => {
    const now = Date.now()

    set({
      tiles: {
        t1: { id: 't1', owner: 'wei', soldiers: 500, neighbors: ['t2'], lastGrowthAt: now },
        t2: { id: 't2', owner: 'neutral', soldiers: 100, neighbors: ['t1', 't3'], lastGrowthAt: now },
        t3: { id: 't3', owner: 'shu', soldiers: 500, neighbors: ['t2'], lastGrowthAt: now }
      }
    })
  },

  applyGrowth: () => {
    const { tiles, nations } = get()
    const now = Date.now()

    const newTiles = { ...tiles }
    const newNations = { ...nations }

    Object.values(newTiles).forEach((tile) => {
      if (tile.owner === 'neutral') return

      if (now - tile.lastGrowthAt >= 20000) {
        const nation = newNations[tile.owner]

        const increase = 100
        const available = nation.maxSoldiers - nation.totalSoldiers
        const actual = Math.min(increase, available)

        if (actual > 0) {
          tile.soldiers += actual
          nation.totalSoldiers += actual
        }

        tile.lastGrowthAt = now
      }
    })

    set({ tiles: newTiles, nations: newNations })
  },

  sendArmy: (fromId, toId) => {
    const { tiles, nations } = get()

    const from = tiles[fromId]
    const to = tiles[toId]

    if (!from || !to) return
    if (!from.neighbors.includes(toId)) return
    if (from.owner === 'neutral') return

    const attack = Math.floor(from.soldiers * 0.5)
    if (attack <= 0) return

    from.soldiers -= attack

    if (attack > to.soldiers) {
      const remain = attack - to.soldiers
      const oldOwner = to.owner

      to.owner = from.owner
      to.soldiers = remain

      // 점령 보너스 +100
      const nation = nations[from.owner]
      nation.totalSoldiers = Math.min(10000, nation.totalSoldiers + 100)

      // 기존 나라 병력 감소
      if (oldOwner !== 'neutral') {
        nations[oldOwner].totalSoldiers -= to.soldiers
      }
    } else {
      to.soldiers -= attack
    }

    set({ tiles: { ...tiles }, nations: { ...nations } })
  }
}))