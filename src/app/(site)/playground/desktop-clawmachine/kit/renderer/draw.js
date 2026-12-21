// 한 프레임 그리기. 배경은 칠하지 않는다(바탕화면이 배경이다).
// 기계 좌표(x 는 room 안에서 0 부터)를 화면 좌표로 옮기려고 room.x 만큼 민다.
// **레티나**: setTransform(dpr) 를 매 프레임 다시 건다 — 불꽃놀이에서 이걸 지워 왼쪽 위 1/4 에만 그려진 적이 있다.

import { PRONG } from '../game/claw.js'

const INK = '#222'

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d')
  let dpr = 1, width = 0, height = 0

  function resize(w, h) {
    dpr = window.devicePixelRatio || 1
    width = w
    height = h
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
  }

  function hubOf(claw) {
    const length = claw.ropeY - claw.railY
    return { x: claw.x + Math.sin(claw.swing) * length * 0.35, y: claw.ropeY }
  }

  function drawDoll(d, sprite, size) {
    if (!sprite) {
      ctx.fillStyle = '#ddd'
      ctx.beginPath()
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
      ctx.fill()
      return
    }
    const scale = size / Math.max(sprite.width, sprite.height)
    const w = sprite.width * scale, h = sprite.height * scale
    ctx.save()
    ctx.translate(d.x, d.y)
    ctx.rotate(d.angle)
    ctx.drawImage(sprite, -w / 2, -h / 2, w, h)
    ctx.restore()
  }

  function drawChute(chute, count) {
    const { left, width: w, top, floorY } = chute
    const x = left, y = top, h = floorY - top
    // 아크릴 상자: 옅은 면 + 까만 테두리, 윗변은 열려 있다.
    ctx.fillStyle = 'rgba(190, 225, 255, 0.28)'
    ctx.fillRect(x, y, w, h)
    haloStroke(3, () => {
      ctx.beginPath()
      ctx.moveTo(x, y - 4)
      ctx.lineTo(x, floorY - 2)
      ctx.lineTo(x + w - 4, floorY - 2)
      ctx.lineTo(x + w - 4, y - 4)
    })
    // 앞판 글씨
    ctx.fillStyle = '#FFD66B'
    const bw = Math.min(w - 24, 110), bh = 30
    const bx = x + (w - bw) / 2, by = floorY - bh - 14
    ctx.beginPath()
    ctx.roundRect(bx, by, bw, bh, 8)
    ctx.fill()
    ctx.lineWidth = 2.5
    ctx.stroke()
    ctx.fillStyle = INK
    ctx.font = '600 15px -apple-system, "Segoe UI", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(count > 0 ? `꺼내는 곳 · ${count}` : '꺼내는 곳', bx + bw / 2, by + bh / 2 + 1)
  }

  /** 어떤 바탕(검은 창·사진)에서도 보이게 흰 테두리를 먼저 굵게 긋고 그 위에 까만 선. */
  function haloStroke(width, path) {
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'
    ctx.lineWidth = width + 4
    path()
    ctx.stroke()
    ctx.strokeStyle = INK
    ctx.lineWidth = width
    path()
    ctx.stroke()
  }

  function drawClaw(claw, roomWidth) {
    // 레일
    ctx.globalAlpha = 0.8
    haloStroke(2.5, () => {
      ctx.beginPath()
      ctx.moveTo(12, claw.railY)
      ctx.lineTo(roomWidth - 12, claw.railY)
    })
    ctx.globalAlpha = 1
    // 수레
    ctx.fillStyle = '#FFD66B'
    haloStroke(3, () => {
      ctx.beginPath()
      ctx.roundRect(claw.x - 20, claw.railY - 9, 40, 18, 7)
    })
    ctx.beginPath()
    ctx.roundRect(claw.x - 20, claw.railY - 9, 40, 18, 7)
    ctx.fill()
    ctx.stroke()
    // 줄
    const hub = hubOf(claw)
    haloStroke(3, () => {
      ctx.beginPath()
      ctx.moveTo(claw.x, claw.railY + 9)
      ctx.lineTo(hub.x, hub.y)
    })
    // 세 발 — open 1 이면 벌어지고 0 이면 오므린다.
    const spread = 14 + 34 * claw.open
    haloStroke(4.5, () => {
      ctx.beginPath()
      for (const side of [-1, 1]) {
        ctx.moveTo(hub.x + side * 6, hub.y + 6)
        ctx.bezierCurveTo(hub.x + side * (spread + 10), hub.y + 14, hub.x + side * (spread + 8), hub.y + PRONG * 0.75,
          hub.x + side * (spread - 6), hub.y + PRONG)
      }
      ctx.moveTo(hub.x, hub.y + 8)
      ctx.lineTo(hub.x, hub.y + PRONG * 0.7)
    })
    ctx.fillStyle = '#FFD66B'
    haloStroke(3.5, () => {
      ctx.beginPath()
      ctx.arc(hub.x, hub.y, 11, 0, Math.PI * 2)
    })
    ctx.beginPath()
    ctx.arc(hub.x, hub.y, 11, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
  }

  function drawEffects(effects, sprites, size, chute, now) {
    for (const e of effects) {
      const t = (now - e.t0) / 1000
      if (e.type !== 'won') continue
      // 뽑힌 인형은 칸 안에서 잠깐 보였다가 사라진다.
      const sprite = sprites.get(e.id)
      const cx = chute.left + chute.width / 2
      ctx.globalAlpha = Math.max(0, Math.min(1, (1.5 - t) / 0.4))
      if (sprite) drawDoll({ x: cx, y: chute.floorY - size * 0.45, angle: 0, r: size / 2 }, sprite, size * 0.85)
      ctx.fillStyle = INK
      ctx.font = '700 22px -apple-system, "Segoe UI", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('뽑았다!', cx, chute.top - 22 - t * 18)
      ctx.globalAlpha = 1
    }
  }

  /**
   * @param snap  machine.snapshot()
   * @param view  { room, sprites: Map<id, canvas>, size, effects, wins, now }
   */
  function draw(snap, view) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, width, height)
    ctx.translate(view.room.x, 0)
    drawChute(snap.chute, view.wins)
    for (const d of snap.dolls) if (!d.held) drawDoll(d, view.sprites.get(d.id), view.size)
    // 집게에 매달린 인형은 발 앞에 보이도록 집게보다 먼저, 다른 인형보다 나중에.
    for (const d of snap.dolls) if (d.held) drawDoll(d, view.sprites.get(d.id), view.size)
    drawClaw(snap.claw, view.room.w)
    drawEffects(view.effects, view.sprites, view.size, snap.chute, view.now)
  }

  return { resize, draw }
}
