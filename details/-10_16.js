// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-13500, y=12500
  fixtures(x,y,"hedge",[
    [471.64,-500.0,458.61,-469.59],[458.61,-469.59,445.37,-438.69],[445.37,-438.69,431.04,-390.1],[353.01,-452.54,367.56,-472.11],[367.56,-472.11,382.65,-500.0],[500.0,-361.74,499.62,-360.46]
  ])
  trees(x,y,[
    [458.609,-469.591,8.5,2.34],[446.789,-438.644,8.5,2.34],[435.952,-414.466,8.5,2.34],[431.129,-395.241,8.5,2.34],[427.97,-383.975,8.5,2.34],[426.917,-377.363,8.5,2.34]
  ])
}
