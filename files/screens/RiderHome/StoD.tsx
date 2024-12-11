import React from 'react';
import Svg, {Circle, Line} from 'react-native-svg';
import useAppTheme from '../../components/Hooks/useAppTheme';

const StoD = () => {
  const {BACKGROUND_THEME, TEXT_THEME} = useAppTheme();

  return (
    <Svg width={20} height={100} viewBox="0 0 20 90">
      {/* Top Circle (Source) */}
      <Circle cx={10} cy={0} r={4} fill={TEXT_THEME} />

      {/* Line Connecting Source to Destination */}
      <Line
        x1={10}
        y1={4}
        x2={10}
        y2={94}
        stroke={TEXT_THEME}
        strokeWidth={1}
      />

      {/* Bottom Circle (Destination) */}
      <Circle cx={10} cy={90} r={4} fill={TEXT_THEME} />
    </Svg>
  );
};

export default StoD;
