# kit — desktop-clawmachine 앱 코드 사본

`~/desktop-app/desktop-clawmachine/src/` 에서 **그대로 복사**했다(desktop-clawmachine `v1.0.0`). 한 줄도 고치지 않았다.

- `game/physics.js` · `game/claw.js` · `game/machine.js` · `game/rng.js` — 인형 물리, 집게와 잡는 확률, 꺼내는 곳
- `renderer/draw.js` · `renderer/images.js` · `cutout/mask.js` — 기계·집게·인형 그리기, 그림의 빈 테두리 잘라 내기와 인형 몸(원) 크기

페이지 맨 위의 데모는 앱과 **같은 코드**로 돈다 — 집게가 잡을 확률, 옮기다 빠지는 것, 꺼내는 곳에서 뽑히는 것까지
앱의 것이다(「진짜 기계처럼」). 기본 인형 그림은 `public/playground/desktop-clawmachine/dolls/` 에 앱의 것을 그대로 두었다.
고칠 때는 desktop-clawmachine 쪽을 먼저 고치고 여기로 다시 복사한다.

    S=~/desktop-app/desktop-clawmachine/src
    cp $S/game/{physics,claw,machine,rng}.js kit/game/ && cp $S/renderer/{draw,images}.js kit/renderer/ && cp $S/cutout/mask.js kit/cutout/
