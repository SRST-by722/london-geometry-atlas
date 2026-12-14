// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-20500, y=-1500
  props(x,y,"bench",[
    [493.513,-328.901,30.24],[490.464,-440.032,43.22],[314.015,-483.179,313.25]
  ])
  props(x,y,"street_lamp",[
    [116.079,-116.359,0],[124.262,-63.939,0],[12.195,-477.58,0],[105.492,-170.271,0],[80.215,-274.756,0],[48.807,-378.494,0],
    [30.965,-429.245,0],[93.408,-222.881,0],[65.533,-326.809,0],[468.818,179.127,0]
  ])
}
