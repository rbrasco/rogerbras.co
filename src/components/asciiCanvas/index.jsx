import { isMobile } from 'react-device-detect';
import P5Canvas from '../p5Canvas';
import blockAscii from '../../images/block_ascii';

const height = isMobile ? 300 : 100;
const width = isMobile ? 300 : 150;
const fSize = isMobile ? 40 : 15;
const timeToWait = 1000;
const BG = '#2c2e3b';
const FG = '#f1fa8c';

// Ping-pong frame order: 0,1,..,n-1,n-2,..,1
const loop = Array(blockAscii.length * 2).fill(0)
  .map((el, i) => i > blockAscii.length - 1 ? blockAscii.length * 2 - i - 1 : i);
loop.splice(blockAscii.length * 2 - 1, 1);
loop.splice(blockAscii.length, 1);

const sketch = (p5) => {

  let j = 0;
  let initialTime = 0;

  const show = () => {

    for (let i = 0; i < blockAscii[j % 4].length; i++) {

      p5.text(blockAscii[loop[j % loop.length]][i],
        width / 2 - fSize * 3.4, height / 2 - fSize * 4 + fSize * (i + 1));

    }

  };

  const update = () => {

    if (p5.millis() - initialTime > timeToWait) {

      j++;
      initialTime = p5.millis();

    }

  };

  p5.setup = () => {

    p5.createCanvas(width, height);

  };

  p5.draw = () => {

    update();
    p5.background(BG);
    p5.fill(FG);
    p5.textSize(fSize);
    p5.textFont('monospace');
    show();

  };

};

const AsciiCanvas = () => <P5Canvas sketch={sketch} className="asciiCanvas" />;

export default AsciiCanvas;
