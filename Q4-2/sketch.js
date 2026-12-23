
function setup(){
  createCanvas(400, 400);
  background(240);

  // 配列をランダムに初期化する
  let scores = [];
  for(let i = 0; i < 10; i++){
    scores[i] = random(20, 100);
  }

  // 横線を引く
  const n = 10;
  for(let i = 0; i < n; i++){
    line(0, height * i / n, width, height * i / n);
  }

  // ここからが本番
  fill(0);
  const dx = width / scores.length;
  let px, py;

  for(let i = 0; i < scores.length; i++){

    // 点の座標を求める
    let x = dx * (i + 0.5);
    let y = height - scores[i] * height / 100;

    // 2番目以降は前の点とつなぐ
    if(i > 0){
      line(px, py, x, y);
    }

    // 点を描く
    ellipse(x, y, 6, 6);

    // 今の点を次の点のために保存
    px = x;
    py = y;
  }
}
