// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=16500, y=-10500
  props(x,y,"bench",[
    [-172.157,-269.849,61.77]
  ])
  props(x,y,"bus_stop",[
    [-84.376,-236.353,11.43],[-345.509,-264.751,6.11],[-331.132,-274.447,5.37],[-46.392,-217.072,11.43],[75.126,-200.998,31.08],[485.471,196.346,359.33],
    [481.009,184.791,359.33],[-495.2,-240.539,325.52],[175.531,72.759,74.26],[175.85,34.71,80.92]
  ])
  props(x,y,"post_box",[
    [-174.721,-263.303,0],[290.384,-198.248,0]
  ])
  props(x,y,"traffic_signal",[
    [-239.096,-260.031,6.58],[-231.599,-259.162,6.52]
  ])
  trees(x,y,[
    [-311.683,-340.437,8.5,2.34],[-311.115,-327.913,8.5,2.34],[456.932,113.279,8.5,2.34],[455.075,123.242,8.5,2.34],[465.724,80.529,8.5,2.34]
  ])
}
