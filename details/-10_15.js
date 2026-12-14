// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-13500, y=11500
  props(x,y,"bicycle_stand",[
    [-479.588,-377.346,58.63]
  ])
  props(x,y,"bollard",[
    [-198.278,100.715,0]
  ])
  fixtures(x,y,"hedge",[
    [477.34,486.7,471.64,500.0],[382.65,500.0,388.5,489.19],[388.5,489.19,413.78,447.29],[434.39,349.87,414.92,342.85],[414.92,342.85,398.81,338.64],[398.81,338.64,382.25,330.68],
    [382.25,330.68,369.41,322.06]
  ])
  props(x,y,"post_box",[
    [-318.32,-16.226,0],[-199.595,-488.654,0],[354.469,-359.212,0]
  ])
}
