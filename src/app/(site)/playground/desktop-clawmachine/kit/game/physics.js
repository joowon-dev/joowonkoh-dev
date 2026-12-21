// 인형 더미의 물리. 인형 하나 = 원 하나.
//
// 위치 기반(PBD): 속도로 한 걸음 옮긴 뒤 겹침·벽을 위치로 몇 번 풀고, 속도는 「옮겨진 거리 / dt」로 되돌려 읽는다.
// 충격량 방식보다 쌓인 더미가 덜 떨고 빨리 잠든다 — 인형은 튀지 않는 게 맞다(반발 거의 0).
// 잡힌(held) 몸은 집게가 자리를 정한다: 중력을 안 받고, 무게가 무한이라 남을 밀기만 한다.

export const GRAVITY = 2400
const ITERATIONS = 6
const DIVIDER_HALF = 5 // 칸막이 두께의 반
const SLEEP_SPEED = 15
const SLEEP_TIME = 0.6
const AIR_DAMPING = 0.4 // 1초에 줄어드는 비율(대략)
const FLOOR_FRICTION = 0.35
const PAIR_FRICTION = 0.6 // 두 인형이 닿은 면에서 미끄러짐을 이만큼 깎는다 // 바닥·다른 인형에 닿은 걸음마다 미끄러짐을 이만큼 깎는다

export function createWorld(room) {
  return { bodies: [], room: { ...room } }
}

export function setRoom(world, room) {
  world.room = { ...room }
  for (const b of world.bodies) {
    b.sleepTime = 0
    b.x = Math.min(Math.max(b.x, b.r), room.width - b.r)
    b.y = Math.min(b.y, room.floorY - b.r)
    b.px = b.x
    b.py = b.y
  }
}

export function addBody(world, { id, x, y, r }) {
  const body = { id, x, y, px: x, py: y, vx: 0, vy: 0, r, angle: 0, av: 0, held: false, sleepTime: 0 }
  world.bodies.push(body)
  return body
}

export function removeBody(world, id) {
  world.bodies = world.bodies.filter((b) => b.id !== id)
}

export function getBody(world, id) {
  return world.bodies.find((b) => b.id === id)
}

export function wake(world) {
  for (const b of world.bodies) b.sleepTime = 0
}

export function isAsleep(world) {
  return world.bodies.every((b) => !b.held && b.sleepTime >= SLEEP_TIME)
}

/** 칸막이(x = chuteLeft, chuteWallTop ~ floorY 인 세로 막대)에서 몸을 밀어낸다. 닿았으면 true. */
function pushOutOfDivider(b, room) {
  const cx = room.chuteLeft
  const cy = Math.min(Math.max(b.y, room.chuteWallTop), room.floorY)
  const dx = b.x - cx, dy = b.y - cy
  const reach = b.r + DIVIDER_HALF
  const d2 = dx * dx + dy * dy
  if (d2 >= reach * reach) return false
  const d = Math.sqrt(d2)
  if (d < 1e-6) {
    // 막대 한가운데에 박혔다 — 원래 있던 쪽으로 낸다.
    b.x = b.px < cx ? cx - reach : cx + reach
  } else {
    b.x = cx + (dx / d) * reach
    b.y = cy + (dy / d) * reach
  }
  return true
}

export function stepWorld(world, dt = 1 / 120) {
  const { room, bodies } = world
  const damp = Math.max(0, 1 - AIR_DAMPING * dt)

  for (const b of bodies) {
    b.px = b.x
    b.py = b.y
    if (b.held) continue
    b.vy += GRAVITY * dt
    b.vx *= damp
    b.vy *= damp
    b.x += b.vx * dt
    b.y += b.vy * dt
  }

  const touching = new Set()
  for (let it = 0; it < ITERATIONS; it++) {
    for (let i = 0; i < bodies.length; i++) {
      const a = bodies[i]
      for (let j = i + 1; j < bodies.length; j++) {
        const c = bodies[j]
        if (a.held && c.held) continue
        const dx = c.x - a.x, dy = c.y - a.y
        const reach = a.r + c.r
        if (Math.abs(dx) >= reach || Math.abs(dy) >= reach) continue
        const d2 = dx * dx + dy * dy
        if (d2 >= reach * reach) continue
        const d = Math.sqrt(d2) || 1e-6
        const overlap = reach - d
        const nx = dx / d, ny = d2 > 0 ? dy / d : -1
        // 무게 ∝ r². 잡힌 몸은 무한.
        const wa = a.held ? 0 : 1 / (a.r * a.r)
        const wc = c.held ? 0 : 1 / (c.r * c.r)
        const sum = wa + wc
        if (sum === 0) continue
        a.x -= nx * overlap * (wa / sum)
        a.y -= ny * overlap * (wa / sum)
        c.x += nx * overlap * (wc / sum)
        c.y += ny * overlap * (wc / sum)
        if (it === ITERATIONS - 1) {
          // 닿은 면을 따라 미끄러지는 몫을 깎는다(마찰). 원 위의 원이 옆으로 흘러내리는 것을 붙잡는다.
          const rx = (a.x - a.px) - (c.x - c.px), ry = (a.y - a.py) - (c.y - c.py)
          const rn = rx * nx + ry * ny
          const tx = (rx - rn * nx) * PAIR_FRICTION, ty = (ry - rn * ny) * PAIR_FRICTION
          a.x -= tx * (wa / sum)
          a.y -= ty * (wa / sum)
          c.x += tx * (wc / sum)
          c.y += ty * (wc / sum)
          if (ny > 0.3) touching.add(c)
          if (ny < -0.3) touching.add(a)
        }
      }
    }
    for (const b of bodies) {
      if (b.held) continue
      if (b.x < b.r) b.x = b.r
      if (b.x > room.width - b.r) b.x = room.width - b.r
      if (b.y > room.floorY - b.r) {
        b.y = room.floorY - b.r
        touching.add(b)
      }
      if (pushOutOfDivider(b, room) && b.y > room.chuteWallTop) touching.add(b)
    }
  }

  for (const b of bodies) {
    if (b.held) {
      b.vx = (b.x - b.px) / dt
      b.vy = (b.y - b.py) / dt
      b.sleepTime = 0
      continue
    }
    let mx = b.x - b.px
    if (touching.has(b)) {
      mx *= 1 - FLOOR_FRICTION
      b.x = b.px + mx
      b.av = mx / dt / b.r // 구른다
    } else {
      b.av *= damp
    }
    b.vx = mx / dt
    b.vy = (b.y - b.py) / dt
    b.angle += b.av * dt
    const speed = Math.hypot(b.vx, b.vy)
    b.sleepTime = speed < SLEEP_SPEED ? b.sleepTime + dt : 0
  }
}
