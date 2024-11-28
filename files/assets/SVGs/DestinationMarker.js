import * as React from "react"
import Svg, { G, Circle, Path, Ellipse, Defs } from "react-native-svg"
/* SVGR has dropped some elements not supported by react-native-svg: filter */
import { memo } from "react"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={30}
    height={39}
    fill="none"
    {...props}
  >
    <G filter="url(#a)">
      <Circle cx={15} cy={14} r={11} fill="#fff" />
      <Circle cx={15} cy={14} r={10.5} stroke="#F0013B" />
    </G>
    <Circle cx={15} cy={14} r={8} fill="#F0013B" />
    <Path stroke="#F0013B" strokeWidth={2} d="M15 24v13" />
    <Ellipse cx={15} cy={37.5} fill="#F0013B" rx={5} ry={1.5} />
    <Defs></Defs>
  </Svg>
)
const Memo = memo(SvgComponent)
export { Memo as DestinationMarker }
