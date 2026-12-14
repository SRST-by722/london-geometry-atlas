// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-19500, y=-5500
  fixtures(x,y,"fence",[
    [477.36,346.02,482.57,345.27],[482.57,345.27,498.27,347.41],[498.27,347.41,500.0,345.57]
  ])
  props(x,y,"traffic_signal",[
    [373.266,485.669,330.89],[390.698,457.171,137.99],[393.837,485.936,238.43]
  ])
}
