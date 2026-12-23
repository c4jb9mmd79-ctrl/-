
let size = 100;
let growing = true;
let speed = 0.5;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(160, 190, 245);

  // キーを押すと鼓動が速くなる
  if (keyIsPressed) {
    speed = 2;
  } else {
    speed = 0.5;
  }

  // 円の大きさを変える
  if (growing) {
    size += speed;
  } else {
    size -= speed;
  }

  // 大きくなる・小さくなるを切り替える
  if (size >= 110) {
    growing = false;
  }

  if (size <= 100) {
    growing = true;
  }

  // 白い円と黒い輪郭
  fill(255);
  stroke(0);
  strokeWeight(2);
  ellipse(200, 200, size, size);
}
