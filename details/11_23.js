// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=7500, y=19500
  fixtures(x,y,"fence",[
    [-293.98,65.95,-303.0,94.43],[-303.0,94.43,-265.27,106.29],[-265.27,106.29,-256.25,77.8],[-256.25,77.8,-293.98,65.95],[-262.85,107.7,-168.67,129.96],[-301.97,101.59,-246.23,220.19],
    [-310.22,99.54,-301.97,101.59],[-301.97,101.59,-300.49,96.42]
  ])
  props(x,y,"bus_stop",[
    [-429.98,115.196,283.13],[-498.659,-60.723,14.65],[-299.622,-405.702,290.37],[-445.453,96.026,283.13],[-343.079,-271.84,284.28],[-346.793,-181.126,277.04],
    [-484.323,-44.882,14.65]
  ])
  props(x,y,"post_box",[
    [-414.869,-23.932,0]
  ])
}
