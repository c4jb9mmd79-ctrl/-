
 // 最終課題を制作しよう

let move = 0;
let seaColor = 150;

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
}

function draw() {
  background(10, 15, 40);

  let earthSize = min(width * 0.7, height * 0.7);
  let centerX = width / 2;
  let centerY = height / 2;

  // 星
  noStroke();
  for (let i = 0; i < 40; i++) {
    fill(120, 150, 200);
    circle((i * 53) % width, (i * 37) % height, 2);
  }

  // 海
  fill(0, seaColor, 220);
  noStroke();
  circle(centerX, centerY, earthSize);

  // 0と1を地球いっぱいに描く
  for (let i = -7; i <= 7; i++) {
    for (let j = -7; j <= 7; j++) {
      let x = centerX + j * earthSize / 16;
      let y = centerY + i * earthSize / 16;

      if (dist(x, y, centerX, centerY) < earthSize * 0.46) {

        let land =
          (i >= -5 && i <= -2 && j >= -6 && j <= -2) ||
          (i >= -2 && i <= 0 && j >= -6 && j <= -2) ||
          (i >= 1 && i <= 6 && j >= -4 && j <= -3) ||
          (i >= -4 && i <= -1 && j >= 0 && j <= 6) ||
          (i >= 0 && i <= 1 && j >= 1 && j <= 5) ||
          (i >= 1 && i <= 4 && j >= 0 && j <= 3) ||
          (i >= 3 && i <= 5 && j >= 3 && j <= 6);

        if (land) {
          drawSymbol(x, y, (i + j) % 2);
        } else {
          fill(0, 180, 220);
          textSize(earthSize / 25);
          text("1", x, y);
        }
      }
    }
  }

  // 地球の輪郭
  noFill();
  stroke(0, 220, 255);
  strokeWeight(5);
  circle(centerX, centerY, earthSize * 1.02);

  // 太くした光の輪
  stroke(0, 200, 255, 180);
  strokeWeight(5);
  ellipse(centerX, centerY, earthSize * 1.12, earthSize * 0.38);

  // 光のアニメーション
  move = move + 2;

  if (move > 360) {
    move = 0;
  }

  let lightX = centerX + cos(radians(move)) * earthSize * 0.56;
  let lightY = centerY + sin(radians(move)) * earthSize * 0.19;

  noStroke();
  fill(200, 255, 255);
  circle(lightX, lightY, 12);

  // タイトル
  fill(220, 240, 255);
  textSize(16);
  text("CODE EARTH", centerX, centerY - earthSize * 0.58);

  // 説明
  textSize(10);
  text("TAP TO CHANGE THE OCEAN COLOR", centerX, height - 25);
}

// 自作関数
function drawSymbol(x, y, type) {
  textSize(min(width * 0.035, height * 0.035, 13));

  if (type === 0) {
    fill(0, 75, 35);
    text("0", x, y);
  } else {
    fill(0, 230, 255);
    text("1", x, y);
  }
}

// クリックすると海の色が変わる
function mousePressed() {
  seaColor = seaColor + 35;

  if (seaColor > 220) {
    seaColor = 60;
  }
}

// 画面サイズが変わったとき
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
