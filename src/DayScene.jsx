import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { transform, useReducedMotion, useScroll } from 'motion/react';
import { DogShape } from './animals.jsx';
import { day, practice } from './content.js';

const GROUND = 590;
const WALK = 2400;
const STEPS = 34;

const sky = transform([0, 0.25, 0.5, 0.72, 0.82, 1], ['#f6d3c0', '#cfe3ef', '#b9dbea', '#f3b184', '#33466b', '#14273d']);
const far = transform([0, 0.5, 0.72, 0.82, 1], ['#b9c9b4', '#9cc3a4', '#c99a78', '#2b4560', '#1d3550']);
const near = transform([0, 0.5, 0.72, 0.82, 1], ['#7fa886', '#6aa67c', '#94855f', '#24465a', '#1a3a4a']);
const ground = transform([0, 0.5, 0.72, 0.82, 1], ['#4f8f68', '#4f8f68', '#5d7f55', '#23513f', '#17392f']);
const ink = transform([0, 0.77, 0.81, 1], ['#14273d', '#14273d', '#f4f1ea', '#f4f1ea']);
const lamp = transform([0, 0.7, 0.82, 1], ['#dfeaf0', '#ffe2ae', '#ffd27a', '#ffd27a']);
const sunX = transform([0, 0.4, 0.78], [690, 770, 850]);
const sunY = transform([0, 0.4, 0.78], [400, 262, 480]);
const moonY = transform([0.8, 1], [470, 340]);

// Gentle, repeating hills drawn wide enough for the whole walk.
function hills(width, base, height, period) {
  let d = `M0 800 L0 ${base}`;
  for (let x = 0; x <= width; x += 30) {
    const y = base - height * (0.5 + 0.5 * Math.sin((x / period) * Math.PI * 2)) - height * 0.3 * Math.sin(x / (period * 0.37));
    d += ` L${x} ${y.toFixed(1)}`;
  }
  return `${d} L${width} 800 Z`;
}
const farHills = hills(1800, 480, 60, 620);
const nearHills = hills(2400, 540, 50, 430);

const Tree = ({ x, s = 1 }) => (
  <g transform={`translate(${x} ${GROUND}) scale(${s})`}>
    <rect x="-6" y="-70" width="12" height="74" fill="#6b4a34" />
    <path d="M0 -190C40 -180 52 -130 44 -92C36 -60 -36 -60 -44 -92C-52 -130 -40 -180 0 -190Z" fill="#2f6b4c" />
  </g>
);

const House = ({ x, wall, roof }) => (
  <g transform={`translate(${x} ${GROUND})`}>
    <rect x="62" y="-196" width="22" height="50" fill={roof} />
    <path d="M-126 -108L0 -190L126 -108Z" fill={roof} />
    <rect x="-106" y="-110" width="212" height="114" fill={wall} />
    <rect x="-80" y="-84" width="48" height="42" className="lit" />
    <rect x="34" y="-84" width="48" height="42" className="lit" />
    <rect x="-18" y="-72" width="38" height="76" fill="#14273d" />
  </g>
);

const Clinic = ({ x }) => (
  <g transform={`translate(${x} ${GROUND})`}>
    <rect x="-230" y="-150" width="460" height="154" fill="#7fb0c4" />
    <rect x="-246" y="-168" width="492" height="24" fill="#e4503a" />
    <rect x="-206" y="-108" width="96" height="58" className="lit" />
    <rect x="112" y="-108" width="96" height="58" className="lit" />
    <rect x="-34" y="-100" width="68" height="104" fill="#14273d" />
    <rect x="-150" y="-232" width="300" height="46" rx="5" fill="#14273d" />
    <rect x="-110" y="-188" width="10" height="22" fill="#14273d" /><rect x="100" y="-188" width="10" height="22" fill="#14273d" />
    <text x="0" y="-201" textAnchor="middle" className="sign">NETTLEWICK VETS</text>
  </g>
);

function Caption({ item, index, active, first }) {
  const Title = first ? 'h1' : 'h2';
  return (
    <div className={`caption${active ? ' is-active' : ''}`} data-stage={index}>
      <p className="clock">{item.time}</p>
      <Title>{item.title}</Title>
      <p className="lead">{item.text}</p>
      {item.book && <Link className="button" to="/book">Book a visit</Link>}
      {item.call && <a className="button" href={`tel:${practice.tel}`}>Call {practice.phone}</a>}
    </div>
  );
}

export default function DayScene() {
  const section = useRef(null);
  const svg = useRef(null);
  const farRef = useRef(null);
  const nearRef = useRef(null);
  const streetRef = useRef(null);
  const sun = useRef(null);
  const moon = useRef(null);
  const legs = { backFar: useRef(null), backNear: useRef(null), frontFar: useRef(null), frontNear: useRef(null), tail: useRef(null) };
  const reduced = useReducedMotion();
  const [stage, setStage] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });

  useEffect(() => {
    const draw = (raw) => {
      const p = reduced ? 0 : raw;
      const style = section.current.style;
      style.setProperty('--sky', sky(p));
      style.setProperty('--far', far(p));
      style.setProperty('--near', near(p));
      style.setProperty('--ground', ground(p));
      style.setProperty('--scene-ink', ink(p));
      style.setProperty('--lamp', lamp(p));
      farRef.current.setAttribute('transform', `translate(${-p * 560} 0)`);
      nearRef.current.setAttribute('transform', `translate(${-p * 1150} 0)`);
      streetRef.current.setAttribute('transform', `translate(${-p * WALK} 0)`);
      sun.current.setAttribute('transform', `translate(${sunX(p)} ${sunY(p)})`);
      sun.current.setAttribute('opacity', p < 0.8 ? 1 : 0);
      moon.current.setAttribute('transform', `translate(720 ${moonY(p)})`);
      moon.current.setAttribute('opacity', transform(p, [0.8, 0.88], [0, 1]));
      // Slow to a standstill at the end of the walk.
      const swing = 24 * transform(p, [0, 0.02, 0.96, 1], [0, 1, 1, 0]);
      const beat = Math.sin(p * STEPS * Math.PI) * swing;
      legs.backNear.current.setAttribute('transform', `rotate(${beat} 80 138)`);
      legs.frontFar.current.setAttribute('transform', `rotate(${beat} 212 138)`);
      legs.backFar.current.setAttribute('transform', `rotate(${-beat} 98 138)`);
      legs.frontNear.current.setAttribute('transform', `rotate(${-beat} 200 138)`);
      legs.tail.current.setAttribute('transform', `rotate(${Math.sin(p * 90) * 9} 72 116)`);
      setStage(Math.min(day.length - 1, Math.floor(p * day.length)));
    };
    draw(scrollYProgress.get());
    return scrollYProgress.on('change', draw);
  }, [reduced, scrollYProgress]);

  return (
    <>
      <section ref={section} className={`day${reduced ? ' day-still' : ''}`} aria-label="A day at Nettlewick">
        <div className="day-stage">
          <svg ref={svg} className="day-art" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <circle ref={sun} r="46" fill="#ffe9b8" />
            <g ref={moon}><circle r="30" fill="#f4f1ea" /><circle cx="-9" cy="-6" r="6" fill="#d9d9d4" /><circle cx="9" cy="8" r="4" fill="#d9d9d4" /></g>
            <path ref={farRef} d={farHills} fill="var(--far)" />
            <path ref={nearRef} d={nearHills} fill="var(--near)" />
            <rect y={GROUND - 4} width="1200" height="120" fill="var(--ground)" />
            <g ref={streetRef}>
              <House x={330} wall="#e9d9c3" roof="#2f5d7c" />
              <Tree x={760} /><Tree x={860} s={0.75} /><Tree x={1240} s={1.1} />
              <Clinic x={1800} />
              <Tree x={2230} s={0.9} /><Tree x={2330} s={1.1} />
              <House x={2700} wall="#f0c9b4" roof="#8c3b2a" />
              <House x={3080} wall="#e9d9c3" roof="#2f5d7c" />
              <Tree x={3350} />
            </g>
            <rect y="622" width="1200" height="12" fill="#f4f1ea" opacity=".22" />
            <g transform="translate(470 402)"><DogShape refs={legs} /></g>
          </svg>
          <div className="wrap captions">
            {day.slice(0, reduced ? 1 : undefined).map((item, i) => (
              <Caption key={item.time} item={item} index={i} active={i === stage} first={i === 0} />
            ))}
          </div>
        </div>
      </section>
      {reduced && (
        <section className="wrap day-list">
          {day.slice(1).map((item) => (
            <div key={item.time}><p className="clock">{item.time}</p><h2>{item.title}</h2><p>{item.text}</p></div>
          ))}
        </section>
      )}
    </>
  );
}
