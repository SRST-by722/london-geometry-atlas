export default function build({group,box,extrude}){
return group("realm_-18_1",[
box("site",1000,1000,0.5,"#d4d2c7").at(-21500,-2500,-0.5),
group("arterial",[
extrude("arterial_0",[[-21000.0,-2946.73],[-21000.0,-3000.0],[-21014.51,-3000.0]],0.189,[],"#72797c")
]),
group("line",[
extrude("line_0",[[-21000.0,-2985.98],[-21000.0,-2986.44],[-21003.69,-3000.0],[-21003.82,-3000.0]],0.196,[],"#ddd4b7")
])
]).annotate({"title":"London · -18_1","attribution":"© OpenStreetMap contributors · ODbL · ONS and OS · OGL v3.0"})
}
