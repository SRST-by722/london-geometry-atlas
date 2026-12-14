// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=-5500, y=13500
  props(x,y,"bench",[
    [-122.276,-334.478,129.58],[-146.451,-108.109,279.57]
  ])
  props(x,y,"bicycle_stand",[
    [-239.429,-294.603,207.23]
  ])
  fixtures(x,y,"fence",[
    [-500.0,-299.24,-495.11,-304.57],[-495.11,-304.57,-471.69,-313.09],[-471.69,-313.09,-428.2,-295.85],[-428.2,-295.85,-407.39,-289.36],[-407.39,-289.36,-359.26,-278.43],[-359.26,-278.43,-360.0,-255.44],
    [-360.0,-255.44,-362.42,-246.72],[-362.42,-246.72,-366.13,-246.17],[-366.13,-246.17,-392.15,-233.2],[-392.15,-233.2,-433.03,-220.6]
  ])
  props(x,y,"bus_stop",[
    [482.236,-50.657,262.18],[477.684,-155.743,257.07],[452.019,-211.158,257.37]
  ])
  props(x,y,"post_box",[
    [19.127,-320.407,0],[423.562,-330.147,0]
  ])
  props(x,y,"waste_basket",[
    [-224.393,-271.17,0]
  ])
}
