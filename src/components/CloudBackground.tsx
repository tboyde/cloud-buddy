type CloudDef = {
  left: string;
  top: string;
  width: number;
  bumps: 2 | 3;
  animDuration: string;
  animDelay: string;
};

const CLOUDS: CloudDef[] = [
  { left: '-6%',  top: '2%',  width: 230, bumps: 3, animDuration: '22s', animDelay: '0s' },
  { left: '55%',  top: '1%',  width: 190, bumps: 2, animDuration: '20s', animDelay: '-6s' },
  { left: '30%',  top: '6%',  width: 150, bumps: 3, animDuration: '17s', animDelay: '-10s' },
  { left: '-8%',  top: '14%', width: 165, bumps: 2, animDuration: '18s', animDelay: '-11s' },
  { left: '62%',  top: '13%', width: 145, bumps: 3, animDuration: '16s', animDelay: '-4s' },
  { left: '22%',  top: '19%', width: 130, bumps: 2, animDuration: '21s', animDelay: '-8s' },
  { left: '-4%',  top: '27%', width: 210, bumps: 3, animDuration: '24s', animDelay: '-3s' },
  { left: '58%',  top: '26%', width: 170, bumps: 2, animDuration: '19s', animDelay: '-14s' },
  { left: '35%',  top: '33%', width: 140, bumps: 3, animDuration: '23s', animDelay: '-7s' },
  { left: '-6%',  top: '40%', width: 155, bumps: 2, animDuration: '20s', animDelay: '-5s' },
  { left: '64%',  top: '39%', width: 180, bumps: 3, animDuration: '17s', animDelay: '-12s' },
  { left: '20%',  top: '47%', width: 125, bumps: 2, animDuration: '22s', animDelay: '-9s' },
  { left: '-5%',  top: '54%', width: 195, bumps: 3, animDuration: '19s', animDelay: '-2s' },
  { left: '60%',  top: '52%', width: 160, bumps: 2, animDuration: '25s', animDelay: '-15s' },
  { left: '35%',  top: '60%', width: 135, bumps: 3, animDuration: '18s', animDelay: '-6s' },
  { left: '-7%',  top: '67%', width: 175, bumps: 2, animDuration: '21s', animDelay: '-13s' },
  { left: '57%',  top: '65%', width: 150, bumps: 3, animDuration: '16s', animDelay: '-4s' },
  { left: '25%',  top: '73%', width: 120, bumps: 2, animDuration: '23s', animDelay: '-10s' },
  { left: '-4%',  top: '79%', width: 200, bumps: 3, animDuration: '20s', animDelay: '-7s' },
  { left: '62%',  top: '78%', width: 145, bumps: 2, animDuration: '18s', animDelay: '-1s' },
  { left: '35%',  top: '85%', width: 165, bumps: 3, animDuration: '22s', animDelay: '-11s' },
  { left: '-5%',  top: '91%', width: 140, bumps: 2, animDuration: '17s', animDelay: '-5s' },
  { left: '55%',  top: '90%', width: 155, bumps: 3, animDuration: '24s', animDelay: '-8s' },
];

function ThreeBumpCloud() {
  return (
    <g fill="#94DBEB">
      <ellipse cx="100" cy="74" rx="90" ry="20" />
      <ellipse cx="52"  cy="54" rx="34" ry="32" />
      <ellipse cx="102" cy="36" rx="42" ry="38" />
      <ellipse cx="156" cy="52" rx="30" ry="28" />
    </g>
  );
}

function TwoBumpCloud() {
  return (
    <g fill="#94DBEB">
      <ellipse cx="100" cy="74" rx="88" ry="20" />
      <ellipse cx="65"  cy="50" rx="40" ry="36" />
      <ellipse cx="138" cy="54" rx="36" ry="32" />
    </g>
  );
}

export default function CloudBackground() {
  return (
    <>
      {CLOUDS.map((c, i) => {
        const h = Math.round(c.width * 0.48);
        return (
          <svg
            key={i}
            className="cloud-svg"
            style={{
              position: 'fixed',
              top: c.top,
              left: c.left,
              width: c.width,
              height: h,
              animationDuration: c.animDuration,
              animationDelay: c.animDelay,
              pointerEvents: 'none',
              zIndex: 0,
            }}
            viewBox="0 0 200 95"
            xmlns="http://www.w3.org/2000/svg"
          >
            {c.bumps === 3 ? <ThreeBumpCloud /> : <TwoBumpCloud />}
          </svg>
        );
      })}
    </>
  );
}
