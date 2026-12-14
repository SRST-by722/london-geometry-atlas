// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=19500, y=-19500
  fixtures(x,y,"hedge",[
    [500.0,-476.48,389.55,-428.36],[384.84,-426.0,352.23,-410.98],[352.23,-410.98,208.62,-290.85]
  ])
  fixtures(x,y,"wall",[
    [-498.83,116.28,-490.31,111.83],[-490.31,111.83,-492.57,107.48],[-492.57,107.48,-500.0,111.37],[-500.0,114.03,-498.83,116.28],[-113.75,494.75,-117.97,483.27],[-117.97,483.27,-112.98,481.43],
    [-112.98,481.43,-108.77,492.9],[-108.77,492.9,-113.75,494.75]
  ])
  props(x,y,"bus_stop",[
    [-422.952,166.109,240.91],[-412.524,158.25,240.91]
  ])
  props(x,y,"post_box",[
    [-327.965,417.802,0]
  ])
}
