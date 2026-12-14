// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=22500, y=-16500
  fixtures(x,y,"hedge",[
    [-179.28,-500.0,-155.07,-401.54],[-458.96,-198.48,-358.4,-199.06],[-358.4,-199.06,-154.34,-205.28],[-3.44,229.4,-207.17,139.47]
  ])
  props(x,y,"bus_stop",[
    [233.367,-69.383,321.34],[-54.546,7.361,350.85],[-161.686,41.191,315.68]
  ])
  props(x,y,"post_box",[
    [244.62,-79.268,0]
  ])
}
