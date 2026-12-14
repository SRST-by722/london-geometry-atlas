// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=33500, y=3500
  fixtures(x,y,"hedge",[
    [500.0,472.82,474.89,464.11],[474.89,464.11,455.35,466.17],[500.0,185.89,460.83,177.52],[434.1,19.66,185.3,-65.03],[185.3,-65.03,115.22,-80.23],[115.22,-80.23,-67.3,-105.75],
    [229.07,500.0,231.93,407.99],[-384.68,-308.4,-434.83,-48.63]
  ])
  props(x,y,"bus_stop",[
    [-462.855,451.04,190.4]
  ])
  props(x,y,"post_box",[
    [-416.584,457.375,0]
  ])
}
