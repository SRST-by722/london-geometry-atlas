// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=2500, y=17500
  props(x,y,"bus_stop",[
    [452.199,482.762,298.78],[471.669,415.558,294.5],[414.963,444.357,11.85],[-446.983,12.916,271.02]
  ])
  trees(x,y,[
    [-57.839,-320.341,8.5,2.34],[-323.677,-404.499,15.54,4.27],[-293.939,-327.455,13.74,3.78]
  ])
}
