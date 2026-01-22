let lastPrintedMinute = -1;

function setup() {
  createCanvas(800, 600);
  angleMode(DEGREES);
}

function draw() {
  background("#F5F1E8");

  const h = hour() % 12;
  const m = minute();
  const s = second();

  if (m !== lastPrintedMinute) {
    console.log(m);
    lastPrintedMinute = m;
  }

  const hourT = h / 12;
  const minT = m / 60;
  const secT = s / 60;


  const PINK = color("#C43A6B");   // darker, muted pink
  const TEAL = color("#2FA4A9");   // calm teal
  const CLAY = color("#C9A46A");   // warm complementary

  const cx = width * 0.6;
  const cy = height * 0.52;

  const startA = -90;
  const gap = 80;
  const span = 360 - gap;

  const outerR = 200;
  const midR   = 155;
  const innerR = 110;

  const thick = 28;

  noFill();
  strokeCap(ROUND);

  // seconds (outer)
  stroke(PINK);
  strokeWeight(thick);
  arc(cx, cy, outerR * 2, outerR * 2,
      startA, startA + span * secT);

  // minutes (middle)
  stroke(TEAL);
  strokeWeight(thick);
  arc(cx, cy, midR * 2, midR * 2,
      startA, startA + span * minT);

  // hours (inner)
  stroke(CLAY);
  strokeWeight(thick);
  arc(cx, cy, innerR * 2, innerR * 2,
      startA, startA + span * hourT);

  // subtle center dot
  noStroke();
  fill(0, 0, 0, 40);
  circle(cx, cy, 6);
}
