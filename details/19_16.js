// Local metres. Mapped positions. Tree dimensions, orientations and object sizes are estimates.
// © OpenStreetMap contributors, ODbL. Contains Environment Agency information © Environment Agency and/or database right.
export default function build({trees,fixtures,props}) {
  const x=15500, y=12500
  props(x,y,"bicycle_stand",[
    [227.46,-189.166,248.44]
  ])
  fixtures(x,y,"fence",[
    [314.11,214.36,310.34,191.46],[310.34,191.46,301.75,155.26],[301.75,155.26,284.75,91.54],[284.75,91.54,274.9,58.4],[274.9,58.4,254.68,2.41]
  ])
  props(x,y,"bus_stop",[
    [199.177,10.864,157.76],[192.983,-1.215,157.76],[11.842,258.316,103.52],[28.866,242.319,103.52],[469.117,431.829,244.42],[139.146,-329.718,74.56],
    [161.609,-325.499,255.21],[205.17,-182.899,251.6],[255.106,34.04,71.06],[284.741,57.807,252.4]
  ])
  props(x,y,"post_box",[
    [410.125,167.078,0],[-136.414,-391.768,0],[166.237,-313.254,0]
  ])
  props(x,y,"traffic_signal",[
    [236.987,-35.802,71.41],[228.631,-10.487,154.53],[260.677,2.915,252.78]
  ])
}
