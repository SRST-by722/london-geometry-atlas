// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-7500, y=-13500
  props(x,y,"bench",[
    [100.543,327.342,301.04],[-413.368,360.749,34.35],[294.432,-104.867,50.55],[283.983,-123.335,47.58]
  ])
  props(x,y,"bus_stop",[
    [327.538,378.705,135.36],[273.735,435.133,147.69],[-453.015,475.152,225.08],[491.578,239.244,137.24]
  ])
  props(x,y,"post_box",[
    [209.09,458.988,0],[-179.202,340.211,0],[298.437,-130.715,0],[102.372,205.525,0],[-25.673,-132.775,0]
  ])
  props(x,y,"traffic_signal",[
    [231.671,455.794,153.59],[241.655,450.294,151.3]
  ])
  trees(x,y,[
    [497.211,173.721,8.5,2.34],[494.613,192.022,12.07,3.32],[75.536,-295.858,11.28,3.1]
  ])
  props(x,y,"waste_basket",[
    [-306.11,480.718,0]
  ])
}
