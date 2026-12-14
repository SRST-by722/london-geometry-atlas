// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=24500, y=8500
  fixtures(x,y,"fence",[
    [-475.36,500.0,-475.46,498.44],[-475.46,498.44,-482.08,478.41],[-482.08,478.41,-483.77,396.91],[-483.77,396.91,-500.0,397.33]
  ])
  props(x,y,"post_box",[
    [164.805,194.386,0]
  ])
  props(x,y,"street_lamp",[
    [-318.224,-240.105,0],[-265.42,-243.934,0],[-215.463,-246.305,0],[-362.95,-237.545,0],[-313.818,-210.928,0]
  ])
}
