// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=9500, y=-19500
  fixtures(x,y,"fence",[
    [-300.5,48.43,-334.81,24.02],[-334.81,24.02,-337.46,22.04],[-337.46,22.04,-339.31,20.66],[-339.31,20.66,-371.41,-3.34],[-371.41,-3.34,-328.82,-93.56],[-328.82,-93.56,-322.43,-106.88],
    [-322.43,-106.88,-320.38,-111.02],[-320.38,-111.02,-305.32,-140.19],[-305.32,-140.19,-296.12,-158.9],[407.45,478.13,394.0,435.05],[421.05,500.0,434.14,491.83]
  ])
  fixtures(x,y,"hedge",[
    [-278.36,-149.8,-287.74,-131.36],[-287.74,-131.36,-303.86,-139.45],[-303.86,-139.45,-304.47,-139.76],[-304.47,-139.76,-305.32,-140.19],[319.29,454.76,390.58,436.13],[378.8,500.0,427.31,470.41]
  ])
}
