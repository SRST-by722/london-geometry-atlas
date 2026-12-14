// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-15500, y=2500
  props(x,y,"bicycle_stand",[
    [170.303,325.934,196.77]
  ])
  props(x,y,"bus_stop",[
    [311.63,-355.252,239.09],[390.355,-203.468,237.42],[84.759,392.247,170.92],[151.082,351.927,285.81],[448.225,130.647,305.87],[466.787,122.888,303.48],
    [486.583,-69.261,246.14],[413.089,276.33,219.63],[382.512,275.64,281.77],[397.0,389.264,196.44],[307.493,349.2,197.45],[-440.203,-471.314,336.99]
  ])
  props(x,y,"traffic_signal",[
    [353.445,370.262,281.29],[351.782,-300.928,331.59],[330.054,-306.071,238.95],[323.471,-287.492,337.36],[345.54,-282.115,236.46],[348.789,386.57,286.43],
    [337.793,366.51,195.44],[368.377,375.438,196.76],[356.39,355.512,281.44]
  ])
}
