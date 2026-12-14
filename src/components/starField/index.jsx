import P5Canvas from '../p5Canvas';

const rI = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);
const random = (width, height) => ({ 'x': rI(-width, width), 'y': rI(-height, height), 'z': rI(0, width) });

const speed = 0.05;
const BG = '#090b14';
const n = 2000;

const sketch = (p5) => {

  let height = window.innerHeight;
  let width = document.body.clientWidth;
  const stars = Array.from({ length: n }, () => random(width, height));

  const show = (i) => {

    p5.fill(255);
    p5.noStroke();
    const sx = p5.map(stars[i].x / stars[i].z, 0, 1, 0, width);
    const sy = p5.map(stars[i].y / stars[i].z, 0, 1, 0, width);
    const r = p5.map(stars[i].z, 0, width, width * 0.005, 0);

    p5.ellipse(sx, sy, r, r);

  };

  const update = (i) => {

    stars[i].z -= speed;
    if (stars[i].z < 1) {

      stars[i] = random(width, height);

    }

  };

  p5.setup = () => {

    p5.createCanvas(width, height);

  };

  p5.draw = () => {

    width = document.body.clientWidth;
    height = document.body.clientHeight;
    if (p5.width !== width || p5.height !== height) {

      p5.resizeCanvas(width, height, true);

    }
    p5.background(BG);
    p5.translate(width / 2, height / 2);
    for (let i = 0; i < stars.length; i++) {

      update(i);
      show(i);

    }

  };

};

const StarField = () => <P5Canvas sketch={sketch} />;

export default StarField;
