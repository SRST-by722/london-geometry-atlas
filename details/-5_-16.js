// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-8500, y=-19500
  props(x,y,"bicycle_stand",[
    [-291.756,-488.784,21.72]
  ])
  fixtures(x,y,"fence",[
    [-429.4,346.52,-254.77,307.53],[-232.56,302.82,-16.1,248.82]
  ])
  fixtures(x,y,"hedge",[
    [453.9,121.84,468.88,143.13],[468.88,143.13,500.0,176.49],[-350.0,500.0,-324.79,484.53],[-324.79,484.53,-252.64,446.39],[-252.64,446.39,-209.51,429.25],[-363.76,-123.32,-327.36,-35.3],
    [-327.36,-35.3,-204.56,-84.99],[-204.56,-84.99,-235.14,-162.63],[500.0,-107.61,489.66,-169.93]
  ])
  trees(x,y,[
    [129.121,-263.161,10.84,2.98],[28.813,-361.267,11.46,3.15],[38.52,-348.922,9.12,2.51]
  ])
}
