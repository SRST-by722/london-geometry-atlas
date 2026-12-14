// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=15500, y=-19500
  props(x,y,"bench",[
    [-245.397,478.36,143.0],[-236.847,486.019,135.0],[-239.251,29.297,277.97],[-260.821,473.005,265.88]
  ])
  props(x,y,"bicycle_stand",[
    [-25.497,-413.075,80.14],[-15.395,-410.983,272.71]
  ])
  fixtures(x,y,"fence",[
    [-482.6,466.04,-482.72,463.91],[-482.72,463.91,-484.04,358.19],[-484.04,358.19,-483.42,166.52]
  ])
  fixtures(x,y,"hedge",[
    [-420.97,-177.59,-439.61,-29.7],[-500.0,163.07,-483.42,166.52],[-483.42,166.52,-361.2,217.04],[-372.53,-24.21,-439.61,-29.7],[-439.61,-29.7,-471.35,-31.37],[-410.62,-500.0,-414.67,-492.15],
    [-274.43,467.11,-482.6,466.04],[-482.6,466.04,-500.0,465.95]
  ])
  props(x,y,"bus_stop",[
    [253.949,-51.354,73.81],[301.529,142.465,84.89],[-2.667,-304.383,70.82],[101.952,-237.847,10.07]
  ])
  props(x,y,"post_box",[
    [467.62,466.17,0],[23.878,-248.668,0]
  ])
}
