// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-1500, y=17500
  fixtures(x,y,"hedge",[
    [15.03,-500.0,-7.08,-464.06],[204.52,-333.39,222.72,-401.8],[222.72,-401.8,291.32,-500.0],[-54.06,-500.0,-45.6,-492.93],[151.99,-337.06,171.62,-326.54],[-426.64,-492.4,-427.91,-486.21],
    [-438.11,-436.3,-443.75,-408.74],[136.2,-348.34,129.53,-465.4],[129.53,-465.4,130.64,-500.0],[148.86,-339.3,173.58,-325.77]
  ])
  trees(x,y,[
    [115.178,-455.906,8.5,2.34]
  ])
}
