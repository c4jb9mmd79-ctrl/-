
let x, y;
let vx, vy;
const g = 1;
let onGround = false;

function setup(){
  createCanvas(windowWidth, windowHeight);
  x = width / 2;
  y = height / 2;
  vx = 0;
  vy = 0;
}

function windowResized(){
  resizeCanvas(windowWidth, windowHeight);
}

function draw(){
  background(160, 192, 255);
  const size = height * 0.1;

  const groundY = height * 0.8;

  // 地面
  fill(64, 192, 64);
  rect(0, groundY, width, height - groundY);

  // 左右移動
  let speed = 5;

  if (keyIsDown(SHIFT)) {
    speed = 10;
  }

  if (keyIsDown(LEFT_ARROW)) {
    vx = -speed;
  } else if (keyIsDown(RIGHT_ARROW)) {
    vx = speed;
  } else {
    vx = 0;
  }

  // 重力
  vy += g;

  // 位置を更新
  x += vx;
  y += vy;

  // 地面に着地
  if (y + size / 2 >= groundY) {
    y = groundY - size / 2;
    vy = 0;
    onGround = true;
  }

  // 画面から出ないようにする
  x = constrain(x, size / 2, width - size / 2);

  // キャラクター
  fill(0);
  noStroke();
  ellipse(x, y, size, size);
}

// スペースキーでジャンプ
function keyPressed(){
  if (key === ' ' && onGround) {
    vy = -15;
    onGround = false;
  }
}
