// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-20500, y=3500
  props(x,y,"bicycle_stand",[
    [425.34,454.013,345.15]
  ])
  fixtures(x,y,"fence",[
    [428.4,296.54,422.67,308.47],[378.05,-500.0,380.74,-491.84],[380.74,-491.84,412.04,-445.33],[412.04,-445.33,414.69,-438.37],[414.69,-438.37,426.77,-440.85],[426.77,-440.85,457.41,-446.15]
  ])
  fixtures(x,y,"wall",[
    [459.04,410.74,461.72,408.96],[461.72,408.96,490.62,448.32]
  ])
  props(x,y,"bus_stop",[
    [320.264,325.505,3.27],[362.731,319.884,10.49]
  ])
}
