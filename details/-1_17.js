// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-4500, y=13500
  props(x,y,"bus_stop",[
    [-246.057,-155.042,12.47],[-120.895,52.591,103.02],[-477.986,199.578,236.13],[-254.351,216.12,143.71]
  ])
  props(x,y,"post_box",[
    [414.135,-253.359,0]
  ])
  props(x,y,"street_lamp",[
    [189.01,398.806,0],[155.634,329.922,0],[71.456,227.797,0],[78.704,324.367,0],[25.178,340.675,0],[50.614,428.072,0],
    [130.677,445.015,0],[144.112,259.501,0],[-6.438,489.788,0],[166.596,294.533,0],[201.621,300.656,0]
  ])
}
