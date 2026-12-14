// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-14500, y=-9500
  fixtures(x,y,"fence",[
    [337.51,500.0,333.59,492.78],[333.59,492.78,331.09,490.99],[331.09,490.99,324.61,475.7],[324.61,475.7,302.62,486.38],[302.62,486.38,284.64,493.66],[284.64,493.66,281.82,500.0],
    [268.35,500.0,263.72,490.3],[263.72,490.3,238.71,500.0],[199.23,411.73,229.25,399.91],[230.32,492.9,232.68,500.0],[237.82,500.0,213.17,441.99],[213.17,441.99,211.96,438.36],
    [211.96,438.36,239.54,432.09]
  ])
  trees(x,y,[
    [128.843,493.875,13.97,3.84],[281.741,498.851,8.5,2.34]
  ])
}
