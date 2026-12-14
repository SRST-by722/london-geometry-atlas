// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-18500, y=6500
  fixtures(x,y,"hedge",[
    [464.81,296.99,500.0,301.46],[306.88,262.08,317.62,266.49],[317.62,266.49,370.91,292.25],[370.91,292.25,443.42,295.83],[443.42,295.83,449.12,296.14],[154.77,242.64,205.94,224.32]
  ])
  props(x,y,"bus_stop",[
    [480.111,24.291,357.97],[430.071,3.396,179.06],[169.526,56.395,282.79],[187.735,32.64,282.79],[267.41,-422.112,175.28],[38.474,-291.567,49.12],
    [89.283,-258.372,42.55],[-90.908,-492.098,60.3],[252.506,-408.241,174.46],[78.474,496.953,280.23],[90.42,499.736,281.36]
  ])
  props(x,y,"post_box",[
    [460.855,3.786,0]
  ])
}
