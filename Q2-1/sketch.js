function setup() {
  createCanvas(200, 200);
  background(255);
  noFill();
  strokeWeight(2);

  // 赤い円を5本
  stroke(255, 0, 0);
  for (let i = 0; i < 5; i++) {
    circle(100, 100, 200 - i * 20);
  }

  // 青い円を5本
  stroke(0, 0, 255);
  for (let i = 0; i < 5; i++) {
    circle(100, 100, 100 - i * 20);
  }
}
