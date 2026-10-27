function setup() {
  createCanvas(200, 200);
  background(255);
  noFill();
  strokeWeight(2);

  stroke(255, 100, 100);
  for (let i = 0; i < 10; i++) {
    circle(100, 100, 200 - i * 10);
  }

  stroke(80, 80, 255);
  for (let i = 0; i < 8; i++) {
    circle(100, 100, 100-i*10)