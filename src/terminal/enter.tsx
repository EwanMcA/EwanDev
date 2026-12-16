import React from 'react';

import styles from './terminal.module.scss';

const Enter = (): JSX.Element => (
  <svg
    className={styles['enter-svg']}
    width="680"
    height="400"
    viewBox="0 0 179.91667 105.83333"
    version="1.1"
    id="enter"
  >
    <defs id="defs2" />
    <g id="layer1">
      <rect
        style={{
          fill: '#4b4b4b',
          fillOpacity: '1',
          strokeWidth: '2.85962',
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          strokeDasharray: 'none',
          strokeOpacity: '1',
        }}
        id="rect63"
        className={styles['enter-rect']}
        width="155.77786"
        height="81.479813"
        x="12.067102"
        y="11.344681"
        ry="16.224789"
      />
      <text
        style={{
          fontStyle: 'normal',
          fontWeight: 'normal',
          fontSize: '23.522px',
          lineHeight: '1.25',
          fontFamily: 'sans-serif',
          fill: '#ffffff',
          fillOpacity: '1',
          stroke: 'none',
          strokeWidth: '0.588051',
        }}
        x="38.3923"
        y="56.871067"
        id="text3969"
        transform="scale(0.95564316,1.0464157)"
      >
        <tspan
          id="tspan3967"
          style={{ fill: '#ffffff', strokeWidth: '0.588051' }}
          x="38.3923"
          y="56.871067"
        >
          Enter
        </tspan>
      </text>
      <text
        style={{
          fontStyle: 'normal',
          fontWeight: 'normal',
          fontSize: '41.1101px',
          lineHeight: '1.25',
          fontFamily: 'sans-serif',
          fill: '#000000',
          fillOpacity: '1',
          stroke: 'none',
          strokeWidth: '1.02775',
        }}
        x="110.02856"
        y="67.624237"
        id="text4181"
        transform="scale(1.053987,0.94877831)"
      >
        <tspan
          id="tspan4179"
          style={{ fill: '#ffffff', strokeWidth: '1.02775' }}
          x="110.02856"
          y="67.624237"
        >
          ↲
        </tspan>
      </text>
    </g>
  </svg>
);

export default Enter;
