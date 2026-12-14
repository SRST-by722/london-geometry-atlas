// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-11500, y=10500
  fixtures(x,y,"hedge",[
    [174.08,500.0,130.37,374.07],[130.37,374.07,129.61,371.91],[129.61,371.91,128.12,367.64],[128.12,367.64,325.11,303.55],[130.37,374.07,91.93,386.81],[48.18,401.36,1.65,415.69],
    [1.65,415.69,29.75,500.0]
  ])
  props(x,y,"post_box",[
    [-447.309,415.132,0]
  ])
}
