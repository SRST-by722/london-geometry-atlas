// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-20500, y=12500
  props(x,y,"bench",[
    [-113.307,362.566,202.57],[26.129,291.021,0.0]
  ])
  fixtures(x,y,"hedge",[
    [417.77,-449.21,455.09,-480.71],[455.09,-480.71,500.0,-491.67]
  ])
}
