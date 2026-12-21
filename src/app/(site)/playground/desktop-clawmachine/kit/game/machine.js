// 기계 = 물리 + 집게 + 인형 목록 + 「뽑힘」 판정.
// 화면은 tick 으로 시간을 넘기고 snapshot 으로 그릴 것을 받는다. awake 가 false 면 그리기를 멈춰도 된다.

import { createWorld, addBody, removeBody, stepWorld, isAsleep, setRoom as setWorldRoom, wake } from './physics.js'
import { createClaw, setInput, pressDrop, stepClaw, cancelClaw } from './claw.js'
import { makeRng } from './rng.js'

export const MAX_DOLLS = 40
export const STEP = 1 / 120
const MAX_STEPS_PER_TICK = 24
const CHUTE_WALL = 160
const WIN_HOLD = 0.3
/** 집게가 쉰 지 이만큼 지나서 칸에 흘러든 인형은 뽑힌 것이 아니다(더미가 넘친 것) — 다시 떨어뜨린다. */
const IDLE_GRACE = 3

function layout(room) {
  const chuteWidth = Math.max(150, room.width * 0.11)
  const chuteLeft = room.width - chuteWidth
  return {
    chuteWidth,
    chuteLeft,
    world: { width: room.width, floorY: room.floorY, chuteLeft, chuteWallTop: room.floorY - CHUTE_WALL },
    claw: { railY: room.railY, minX: 60, maxX: chuteLeft + chuteWidth / 2, chuteX: chuteLeft + chuteWidth / 2, chuteLeft },
  }
}

export function createMachine({ room, seed = 1, mode = 'real' }) {
  const l = layout(room)
  return {
    room: { ...room },
    layout: l,
    world: createWorld(l.world),
    claw: createClaw({ ...l.claw, seed: seed * 7919 + 1, mode }),
    rng: makeRng(seed),
    keys: { left: false, right: false },
    inChute: new Map(), // id → 칸 안에 머문 시간
    acc: 0,
    awake: true,
    idleFor: IDLE_GRACE + 1, // 켜자마자는 「집게가 오래 쉰」 것으로 친다
  }
}

function dropX(m, r) {
  const lo = r + 10, hi = m.layout.chuteLeft - r - 10
  return lo + (hi - lo) * m.rng()
}

/** 더미 쪽 위에서 다시 떨어뜨린다. */
function redrop(m, b) {
  b.x = b.px = dropX(m, b.r)
  b.y = b.py = m.room.railY + b.r + 80
  b.vx = b.vy = 0
  b.sleepTime = 0
}

export function addDoll(m, { id, r }) {
  if (m.world.bodies.length >= MAX_DOLLS) return false
  if (m.world.bodies.some((b) => b.id === id)) return false // 다시 넣기를 두 번 눌러도 하나
  const body = addBody(m.world, { id, x: dropX(m, r), y: m.room.railY + r + 80, r })
  body.angle = (m.rng() - 0.5) * 0.8
  m.awake = true
  return true
}

export function removeDoll(m, id) {
  if (m.claw.heldId === id) cancelClaw(m.claw, m.world)
  removeBody(m.world, id)
  m.inChute.delete(id)
  wake(m.world)
  m.awake = true
}

export function setKeys(m, keys) {
  m.keys = { left: !!keys.left, right: !!keys.right }
  setInput(m.claw, m.keys)
  if (m.keys.left || m.keys.right) m.awake = true
}

/** 키를 누르자마자 뗐을 때(한 걸음도 안 지났을 때) 조금이라도 움직이게. */
export const NUDGE = 8
export function nudge(m, dir) {
  const c = m.claw
  if (c.state !== 'idle') return
  c.x = Math.min(c.maxX, Math.max(c.minX, c.x + Math.sign(dir) * NUDGE))
  m.awake = true
}

export function drop(m) {
  pressDrop(m.claw)
  m.awake = true
}

export function cancel(m) {
  cancelClaw(m.claw, m.world)
  setKeys(m, { left: false, right: false })
  wake(m.world)
  m.awake = true
}

export function setMode(m, mode) {
  m.claw.mode = mode
}

export function setRoom(m, room) {
  const l = layout(room)
  m.room = { ...room }
  m.layout = l
  setWorldRoom(m.world, l.world)
  // 칸 쪽으로 밀려난 인형은 더미 쪽 위에서 다시 떨어뜨린다(화면이 줄었다고 공짜로 뽑히면 안 된다).
  // 한 자리로 몰아 두면 기둥처럼 쌓였다가 칸막이를 넘는다.
  for (const b of m.world.bodies) if (b.x + b.r > l.chuteLeft - 5) redrop(m, b)
  Object.assign(m.claw, l.claw)
  m.claw.x = Math.min(Math.max(m.claw.x, l.claw.minX), l.claw.maxX)
  m.awake = true
}

function needsStepping(m) {
  return m.claw.state !== 'idle' || m.keys.left || m.keys.right || !isAsleep(m.world)
}

export function tick(m, seconds) {
  const events = []
  if (!needsStepping(m)) {
    m.awake = false
    m.acc = 0
    m.idleFor += seconds
    return events
  }
  m.awake = true
  m.acc += seconds
  let steps = 0
  while (m.acc >= STEP && steps < MAX_STEPS_PER_TICK) {
    m.acc -= STEP
    steps++
    events.push(...stepClaw(m.claw, m.world, STEP))
    stepWorld(m.world, STEP)
    m.idleFor = m.claw.state === 'idle' ? m.idleFor + STEP : 0
    for (const b of [...m.world.bodies]) {
      const inside = !b.held && b.x > m.layout.chuteLeft && b.y > m.room.floorY - b.r - 6
      if (!inside) {
        m.inChute.delete(b.id)
        continue
      }
      if (m.idleFor > IDLE_GRACE) {
        m.inChute.delete(b.id)
        redrop(m, b)
        continue
      }
      const t = (m.inChute.get(b.id) ?? 0) + STEP
      if (t >= WIN_HOLD) {
        m.inChute.delete(b.id)
        removeBody(m.world, b.id)
        events.push({ type: 'won', id: b.id })
      } else {
        m.inChute.set(b.id, t)
      }
    }
  }
  if (steps === MAX_STEPS_PER_TICK) m.acc = 0 // 오래 멈췄다 돌아오면 따라잡지 않는다
  m.awake = needsStepping(m)
  return events
}

export function snapshot(m) {
  const { claw, layout: l } = m
  return {
    dolls: m.world.bodies.map((b) => ({ id: b.id, x: b.x, y: b.y, r: b.r, angle: b.angle, held: b.held })),
    claw: { x: claw.x, ropeY: claw.ropeY, open: claw.open, swing: claw.swing, heldId: claw.heldId, state: claw.state, railY: claw.railY },
    chute: { left: l.chuteLeft, width: l.chuteWidth, top: m.room.floorY - CHUTE_WALL, floorY: m.room.floorY },
    awake: m.awake,
  }
}
