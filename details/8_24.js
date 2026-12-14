// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=4500, y=20500
  fixtures(x,y,"fence",[
    [480.74,-375.35,495.94,-500.0]
  ])
  fixtures(x,y,"hedge",[
    [296.98,-253.07,311.24,-402.01],[311.24,-402.01,322.49,-500.0],[102.45,-444.24,311.24,-402.01],[311.24,-402.01,480.74,-375.35],[480.74,-375.35,500.0,-373.09],[-31.58,-500.0,-31.46,-493.83]
  ])
  fixtures(x,y,"retaining_wall",[
    [278.88,-238.21,207.89,-244.49]
  ])
}
