// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=32500, y=5500
  props(x,y,"bus_stop",[
    [64.447,225.451,13.86],[29.36,204.122,196.01],[-385.975,159.55,176.57],[-423.086,150.978,175.09],[-177.036,255.351,262.72],[-168.846,226.186,263.13],
    [-151.323,371.714,250.51],[-128.507,399.132,253.63],[377.491,243.24,179.26],[285.13,227.989,182.03]
  ])
  props(x,y,"post_box",[
    [146.02,241.447,0]
  ])
}
