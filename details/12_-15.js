// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=8500, y=-18500
  fixtures(x,y,"hedge",[
    [156.65,-500.0,156.2,-497.13],[156.2,-497.13,124.99,-470.61],[124.99,-470.61,109.8,-461.95]
  ])
  fixtures(x,y,"wall",[
    [128.03,-435.35,130.0,-432.9],[130.0,-432.9,132.52,-431.2],[132.52,-431.2,140.77,-429.13],[140.77,-429.13,143.77,-428.1],[143.77,-428.1,147.09,-426.29]
  ])
  props(x,y,"bus_stop",[
    [344.526,-126.4,38.78],[294.056,-196.442,51.23],[-330.141,-233.59,130.81],[-297.312,-253.817,133.22],[90.439,-397.118,44.86],[180.382,-338.597,47.5],
    [-300.783,-311.803,353.59],[-314.488,-302.074,353.59]
  ])
  props(x,y,"post_box",[
    [-408.762,171.079,0],[-262.834,51.043,0],[21.913,190.894,0],[330.772,139.909,0],[107.429,-452.054,0],[-327.3,-311.124,0],
    [413.295,-95.253,0]
  ])
}
