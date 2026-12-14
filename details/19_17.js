// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=15500, y=13500
  props(x,y,"bicycle_stand",[
    [-108.234,-95.141,230.96]
  ])
  props(x,y,"bus_stop",[
    [-414.073,41.793,105.6],[-393.196,13.919,104.96],[487.409,-459.367,249.03],[-256.179,-107.753,145.53],[-284.157,-105.215,145.72],[-458.071,-7.632,180.5],
    [-446.409,-19.755,180.5],[-66.488,-367.061,106.72],[-73.632,-390.338,106.72]
  ])
  props(x,y,"post_box",[
    [-460.184,-5.206,0]
  ])
}
