import React, { useEffect, useRef } from 'react';
import { createAnimatable, utils } from 'animejs';
import '../styles/CustomCursor.css';

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    if (!cursorRef.current) return;

    // Initialize the animejs animatable instance
    const circle = createAnimatable(cursorRef.current, {
      x: 0,
      y: 0,
      backgroundColor: '#a4ff4f',
      ease: 'outExpo',
    });

    const rgb = [164, 255, 79];

    // Sets new durations and easings
    circle.x(0, 500, 'out(2)');
    circle.y(0, 500, 'out(3)');
    circle.backgroundColor(rgb, 250);

    const onMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const hw = innerWidth / 2;
      const hh = innerHeight / 2;
      
      const x = utils.clamp(e.clientX - hw, -hw, hw);
      const y = utils.clamp(e.clientY - hh, -hh, hh);

      rgb[0] = utils.mapRange(x, -hw, hw, 0, 164);
      rgb[2] = utils.mapRange(x, -hw, hw, 79, 255);

      // Update anime.js values
      circle.x(x).y(y).backgroundColor(rgb);
    };

    window.addEventListener('mousemove', onMouseMove);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return <div ref={cursorRef} className="circle custom-cursor"></div>;
}
