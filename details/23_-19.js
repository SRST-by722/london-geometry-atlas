// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=19500, y=-22500
  fixtures(x,y,"hedge",[
    [271.09,196.05,265.01,195.43],[265.01,195.43,261.84,223.43],[261.84,223.43,252.31,307.61],[252.31,307.61,228.58,361.78],[228.58,361.78,222.11,394.73],[222.11,394.73,211.23,420.84],
    [211.23,420.84,251.57,440.41]
  ])
  props(x,y,"bus_stop",[
    [4.833,431.423,291.68],[16.405,434.206,291.68]
  ])
  props(x,y,"post_box",[
    [1.702,453.832,0]
  ])
}
