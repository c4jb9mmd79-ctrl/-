
function setup() {
  createCanvas(200, 200);
  background(240);

  // 配列をランダムに初期化する
  let scores = [];
  for (let i = 0; i < 10; i++) {
    scores[i] = random(60, 100);
  }

  console.log(scores);

  // 合計・最大値・最小値を求める
  let total = 0;
  let maxValue = scores[0];
  let minValue = scores[0];

  for (let i = 0; i < scores.length; i++) {
    total += scores[i];

    if (scores[i] > maxValue) {
      maxValue = scores[i];
    }

    if (scores[i] < minValue) {
      minValue = scores[i];
    }
  }

  // 平均値を求める
  let average = total / scores.length;

  console.log("最大値：" + maxValue);
  console.log("最小値：" + minValue);
  console.log("平均値：" + average);

  // 背景に横線を10本引く
  const n = 10;

  stroke(0);
  strokeWeight(1);

  for (let i = 0; i < n; i++) {
    line(0, height * i / n, width, height * i / n);
  }

  // 棒グラフを描く
  noStroke();

  for (let i = 0; i < scores.length; i++) {

    // 最大値は赤
    if (scores[i] == maxValue) {
      fill(255, 0, 0);
    }
    // 最小値は青
    else if (scores[i] == minValue) {
      fill(0, 0, 255);
    }
    // その他は灰色
    else {
      fill(150);
    }

    let barHeight = scores[i] * 1.5;

    rect(i * 20 + 4, height - barHeight, 12, barHeight);
  }

  // 平均値の線を緑色で引く
  stroke(0, 200, 0);
  strokeWeight(2);

  let averageY = height - average * 1.5;

  line(0, averageY, width, averageY);
}
