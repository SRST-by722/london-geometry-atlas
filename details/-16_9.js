// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-19500, y=5500
  fixtures(x,y,"fence",[
    [400.32,253.38,397.7,261.87],[397.7,261.87,369.21,263.22],[369.21,263.22,362.96,276.7],[362.96,276.7,361.81,285.4],[361.81,285.4,362.14,300.32],[362.14,300.32,355.99,300.37],
    [349.46,296.86,356.02,293.61],[355.99,300.37,349.27,303.49],[349.27,303.49,345.37,305.75],[354.72,404.59,403.6,398.03]
  ])
  props(x,y,"bus_stop",[
    [374.111,-114.541,238.88],[350.144,-181.233,241.82]
  ])
  props(x,y,"street_lamp",[
    [329.344,437.392,0],[409.178,425.002,0],[448.88,419.425,0],[488.575,413.859,0],[369.475,430.568,0],[365.152,405.811,0],
    [403.773,400.256,0],[446.025,393.22,0],[484.335,386.185,0]
  ])
}
