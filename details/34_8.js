// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=30500, y=4500
  fixtures(x,y,"fence",[
    [-293.9,-302.01,-285.93,-307.72],[-285.93,-307.72,-273.52,-313.42],[-273.52,-313.42,-257.42,-282.0],[-257.42,-282.0,-271.48,-275.21],[-271.48,-275.21,-277.86,-274.85],[-277.86,-274.85,-293.9,-302.01]
  ])
  props(x,y,"post_box",[
    [132.144,-38.949,0],[-299.3,252.318,0],[225.995,337.767,0]
  ])
  trees(x,y,[
    [-382.211,440.559,8.5,2.34],[-360.863,460.964,8.5,2.34],[-334.769,485.588,8.5,2.34],[-496.689,490.842,8.5,2.34],[-459.044,492.902,8.5,2.34]
  ])
}
