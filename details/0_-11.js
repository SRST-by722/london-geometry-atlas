// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-3500, y=-14500
  props(x,y,"bench",[
    [486.897,464.928,29.31]
  ])
  props(x,y,"bicycle_stand",[
    [495.807,463.647,31.26]
  ])
  props(x,y,"bus_stop",[
    [128.836,494.271,215.66]
  ])
  props(x,y,"post_box",[
    [489.516,-124.342,0],[-210.732,347.675,0]
  ])
  props(x,y,"traffic_signal",[
    [493.957,456.957,30.29],[481.395,430.931,294.93],[457.983,470.271,320.48],[461.149,450.4,201.72]
  ])
}
