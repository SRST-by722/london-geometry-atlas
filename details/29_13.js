// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=25500, y=9500
  props(x,y,"bicycle_stand",[
    [50.419,-236.348,353.5],[1.232,-119.641,308.37]
  ])
  props(x,y,"bollard",[
    [-154.847,-445.907,0]
  ])
  props(x,y,"bus_stop",[
    [37.553,-236.493,356.9],[-53.949,-151.244,288.33],[441.143,-476.398,48.14],[-236.067,480.805,284.49],[-147.26,173.708,290.23],[-113.718,118.305,291.06],
    [-451.255,-291.841,288.21],[-425.071,-331.192,288.21],[287.842,-392.429,275.37],[319.535,-454.724,293.92]
  ])
  props(x,y,"post_box",[
    [366.207,-113.14,0]
  ])
  props(x,y,"street_lamp",[
    [496.081,-462.906,0],[471.65,-492.216,0]
  ])
}
