// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=31500, y=6500
  fixtures(x,y,"fence",[
    [-435.59,487.81,-500.0,374.91]
  ])
  fixtures(x,y,"hedge",[
    [-456.43,500.0,-433.29,491.83]
  ])
  props(x,y,"bus_stop",[
    [-209.528,-453.17,80.18],[-133.256,-167.969,65.0],[-137.995,-213.644,66.56],[92.846,270.518,62.49],[56.83,161.904,71.49],[9.61,79.516,61.24],
    [6.831,50.729,57.34]
  ])
  props(x,y,"post_box",[
    [109.17,297.524,0],[-79.855,-141.497,0],[362.945,-40.62,0]
  ])
  trees(x,y,[
    [-141.584,-193.729,8.5,2.34],[-147.993,-208.022,8.5,2.34],[-168.904,-264.539,8.5,2.34]
  ])
}
