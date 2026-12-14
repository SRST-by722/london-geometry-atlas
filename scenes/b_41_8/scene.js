export default function build({group,box,extrude}){
return group("realm_41_8",[
box("site",1000,1000,0.5,"#d4d2c7").at(37500,4500,-0.5),
group("grass",[
extrude("grass_0",[[37013.06,4043.97],[37017.35,4034.29],[37021.64,4024.61],[37025.93,4014.92],[37021.88,4001.48],[37021.43,4000.0],[37000.0,4000.0],[37000.0,4076.34],[37002.5,4070.14],[37007.78,4057.05]],0.035,[],"#a4bc8b")
])
]).annotate({"title":"London · 41_8","attribution":"© OpenStreetMap contributors · ODbL · ONS and OS · OGL v3.0"})
}
