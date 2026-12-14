// p5 2.x modular build: only the modules the sketches use, without the
// Friendly Error System (which fetches translations from a CDN at runtime).
import p5 from 'p5/core';
import shape from 'p5/shape';
import color from 'p5/color';
import math from 'p5/math';
import type from 'p5/type';
import utilities from 'p5/utilities';
import events from 'p5/events';

[shape, color, math, type, utilities, events].forEach(addon => p5.registerAddon(addon));

export default p5;
