// 집게. 레일에 매달린 줄 끝의 세 발.
//
//   idle ─스페이스→ drop ─닿음→ close ─→ rise ─→ carry(칸 위로) ─→ release(벌림) ─→ return(처음 자리로) ─→ idle
//
// 사람이 하는 일은 idle 에서 좌우와 「내리기」뿐이다. 잡고 올라가면 저절로 칸으로 간다(진짜 기계처럼).
// 진짜 인형뽑기처럼 잘 안 잡히고, 잡아도 옮기다 떨어뜨린다 — 숫자는 machine.test.js 의 성공률이 지킨다.

import { makeRng } from './rng.js'

export const MOVE_SPEED = 320
export const DROP_SPEED = 420
export const RISE_SPEED = 300
export const CARRY_SPEED = 600
export const CLOSE_TIME = 0.45
export const OPEN_TIME = 0.35
export const JAW_HALF = 46 // 벌렸을 때 집게 발 끝 사이의 반
export const PRONG = 52 // 허브에서 발 끝까지
export const HOME_DROP = 40 // 쉬는 동안 레일 밑으로 내려온 줄 길이
const SWING_MAX = 0.35
const SLIP_RATE = 2.0
const OFFSET_PENALTY = 0.7

const lerp = (a, b, t) => a + (b - a) * t
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))

export function createClaw({ railY, minX, maxX, chuteX, chuteLeft, seed = 1, mode = 'real' }) {
  return {
    railY, minX, maxX, chuteX, chuteLeft, mode,
    rng: makeRng(seed),
    x: minX,
    ropeY: railY + HOME_DROP,
    open: 1,
    state: 'idle',
    timer: 0,
    heldId: null,
    grip: 0,
    swing: 0,
    swingV: 0,
    vx: 0,
    input: { left: false, right: false },
  }
}

export function setInput(claw, { left, right }) {
  claw.input = { left: !!left, right: !!right }
}

export function pressDrop(claw) {
  if (claw.state !== 'idle') return
  claw.state = 'drop'
  claw.timer = 0
}

function releaseHeld(claw, world) {
  const body = claw.heldId && world.bodies.find((b) => b.id === claw.heldId)
  if (body) {
    body.held = false
    body.sleepTime = 0
  }
  const id = claw.heldId
  claw.heldId = null
  return id
}

export function cancelClaw(claw, world) {
  releaseHeld(claw, world)
  claw.state = 'idle'
  claw.ropeY = claw.railY + HOME_DROP
  claw.open = 1
  claw.swing = 0
  claw.swingV = 0
  claw.vx = 0
}

/** 집게 밑에 있는 인형들 중 허브가 멈출 높이(가장 높은 인형의 윗부분). 없으면 바닥. */
function stopHeight(claw, world) {
  const floorHub = world.room.floorY - PRONG
  let stop = floorHub
  for (const b of world.bodies) {
    if (b.held) continue
    if (Math.abs(b.x - claw.x) >= b.r * 0.85 + 10) continue
    // 발이 인형 윗부분을 감싸도록 허브는 인형 꼭대기보다 조금 위에 선다.
    stop = Math.min(stop, b.y - b.r - 8)
  }
  return stop
}

function tryGrab(claw, world) {
  const tip = claw.ropeY + PRONG
  let best = null
  for (const b of world.bodies) {
    if (b.held) continue
    const dx = Math.abs(b.x - claw.x)
    if (dx >= b.r + 20) continue
    const top = b.y - b.r
    if (top < claw.ropeY - 20 || top > tip + 10) continue
    if (!best || dx < Math.abs(best.x - claw.x)) best = b
  }
  if (!best) return null
  const off = Math.abs(best.x - claw.x) / (best.r + 20)
  let grip = lerp(0.35, 0.9, claw.rng()) * (1 - OFFSET_PENALTY * off * off)
  if (claw.mode === 'generous') grip = Math.min(1, grip + 0.35)
  claw.grip = grip
  claw.heldId = best.id
  best.held = true
  return best
}

function placeHeld(claw, world) {
  const body = claw.heldId && world.bodies.find((b) => b.id === claw.heldId)
  if (!body) return
  const length = claw.ropeY - claw.railY + body.r
  body.x = claw.x + Math.sin(claw.swing) * length * 0.35
  body.y = claw.ropeY + PRONG * 0.45 + body.r * 0.85 // 발이 머리 윗부분을 감싼다
}

function stepSwing(claw, dt, ax) {
  // 감쇠 진자. 집게가 가속하면 반대쪽으로 흔들린다.
  const length = Math.max(60, claw.ropeY - claw.railY)
  const k = 9.8 * 120 / length
  const acc = -k * Math.sin(claw.swing) - 2.2 * claw.swingV - (ax / length) * 0.9
  claw.swingV += acc * dt
  claw.swing = clamp(claw.swing + claw.swingV * dt, -SWING_MAX, SWING_MAX)
}

function moveToward(claw, target, speed, dt) {
  const before = claw.x
  const step = speed * dt
  claw.x = Math.abs(target - claw.x) <= step ? target : claw.x + Math.sign(target - claw.x) * step
  return (claw.x - before) / dt
}

export function stepClaw(claw, world, dt) {
  const events = []
  const vxBefore = claw.vx
  let vx = 0

  switch (claw.state) {
    case 'idle': {
      const dir = (claw.input.right ? 1 : 0) - (claw.input.left ? 1 : 0)
      if (dir !== 0) {
        const before = claw.x
        claw.x = clamp(claw.x + dir * MOVE_SPEED * dt, claw.minX, claw.maxX)
        vx = (claw.x - before) / dt
      }
      break
    }
    case 'drop': {
      const stop = stopHeight(claw, world)
      claw.ropeY = Math.min(claw.ropeY + DROP_SPEED * dt, stop)
      if (claw.ropeY >= stop - 0.01) {
        claw.state = 'close'
        claw.timer = 0
      }
      break
    }
    case 'close': {
      claw.timer += dt
      claw.open = Math.max(0, 1 - claw.timer / CLOSE_TIME)
      if (claw.timer >= CLOSE_TIME) {
        const body = tryGrab(claw, world)
        events.push(body ? { type: 'grab', id: body.id } : { type: 'miss' })
        claw.state = 'rise'
      }
      break
    }
    case 'rise': {
      claw.ropeY = Math.max(claw.railY + HOME_DROP, claw.ropeY - RISE_SPEED * dt)
      if (claw.ropeY <= claw.railY + HOME_DROP) claw.state = 'carry'
      break
    }
    case 'carry': {
      vx = moveToward(claw, claw.chuteX, CARRY_SPEED, dt)
      if (claw.x === claw.chuteX) {
        claw.state = 'release'
        claw.timer = 0
        const body = claw.heldId && world.bodies.find((b) => b.id === claw.heldId)
        if (body && claw.rng() > claw.grip + 0.25) {
          // 놓는 순간 미끄러져 칸막이 위에 걸친다 — 칸으로 들어갈지 더미로 돌아갈지는 물리가 정한다.
          body.x = claw.chuteLeft - body.r * 0.25
        }
        const id = releaseHeld(claw, world)
        events.push({ type: 'release', id })
      }
      break
    }
    case 'release': {
      claw.timer += dt
      claw.open = Math.min(1, claw.timer / OPEN_TIME)
      if (claw.timer >= OPEN_TIME) claw.state = 'return'
      break
    }
    case 'return': {
      vx = moveToward(claw, claw.minX, CARRY_SPEED * 1.4, dt)
      if (claw.x === claw.minX) claw.state = 'idle'
      break
    }
  }

  claw.vx = vx
  stepSwing(claw, dt, (vx - vxBefore) / dt)

  if (claw.heldId) {
    // 올라가고 옮기는 동안 미끄러질 수 있다. 힘이 약할수록, 흔들릴수록 잘 빠진다.
    if (claw.state === 'rise' || claw.state === 'carry') {
      const p = dt * SLIP_RATE * (1 - claw.grip) ** 2 * (1 + 3 * Math.abs(claw.swing))
      if (claw.rng() < p) {
        const body = world.bodies.find((b) => b.id === claw.heldId)
        const id = releaseHeld(claw, world)
        if (body) body.vx = vx
        events.push({ type: 'slip', id })
      }
    }
    placeHeld(claw, world)
  }
  return events
}
