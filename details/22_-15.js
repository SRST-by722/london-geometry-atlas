// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=18500, y=-18500
  props(x,y,"bench",[
    [331.504,-41.842,52.69],[269.699,-139.903,337.64],[-167.087,490.521,59.74]
  ])
  fixtures(x,y,"hedge",[
    [-500.0,435.51,-357.59,374.03],[-500.0,197.62,-488.83,217.99],[-488.83,217.99,-356.08,179.27],[-356.08,179.27,-321.69,255.99]
  ])
}
