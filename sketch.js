//Chat GPT prompt: write a p5js sketch that draws a painting in the abstract and colorful style of Wassily Kandinsky. Add animation. Give me just the javascript. 

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
}let shapes = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
  for (let i = 0; i < 40; i++) {
    shapes.push({
      x: random(width),
      y: random(height),
      size: random(30, 120),
      col: color(random(255), random(255), random(255), random(100, 200)),
      type: random(['circle', 'rect', 'arc', 'line']),
      dx: random(-2, 2),
      dy: random(-2, 2),
      rot: random(TWO_PI),
      dr: random(-0.02, 0.02)
    });
  }
}

function draw() {
  background(240);
  for (let s of shapes) {
    push();
    translate(s.x, s.y);
    rotate(s.rot);
    fill(s.col);
    if (s.type === 'circle') {
      ellipse(0, 0, s.size);
    } else if (s.type === 'rect') {
      rectMode(CENTER);
      rect(0, 0, s.size, s.size * random(0.5, 1.5));
    } else if (s.type === 'arc') {
      arc(0, 0, s.size, s.size, random(TWO_PI), random(TWO_PI));
    } else if (s.type === 'line') {
      stroke(s.col);
      strokeWeight(random(2, 6));
      line(-s.size / 2, 0, s.size / 2, 0);
      noStroke();
    }
    pop();

    s.x += s.dx;
    s.y += s.dy;
    s.rot += s.dr;

    if (s.x < 0 || s.x > width) s.dx *= -1;
    if (s.y < 0 || s.y > height) s.dy *= -1;
  }
}
