// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=30500, y=2500
  fixtures(x,y,"fence",[
    [488.35,216.25,470.05,277.49],[470.05,277.49,494.33,284.37],[456.11,233.53,471.03,188.1]
  ])
  fixtures(x,y,"hedge",[
    [420.89,495.97,486.1,301.39],[325.5,63.73,208.24,-15.71],[208.24,-15.71,77.76,-167.61],[-83.18,-36.03,-21.0,-80.15],[-21.0,-80.15,77.76,-167.61],[77.76,-167.61,107.95,-237.16],
    [107.95,-237.16,181.12,-300.59],[237.21,-341.3,276.81,-390.11]
  ])
}
