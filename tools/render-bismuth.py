"""Reproducible editorial render of room-temperature Bi-I (not microscopy).
Run from repository root: blender -b -t 8 --python tools/render-bismuth.py
Output PNGs specified by BI_RENDER_DIR; encode WebP at delivery.
Input a=4.546 Å, c=11.862 Å, z=0.23389, R-3m no.166, https://arxiv.org/abs/1503.04050.
"""
import bpy, math, os
from mathutils import Vector
from pathlib import Path
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
scale=0.41
A,C,Z=4.546,11.862,.23389
def pos(x,y,z):return Vector((A*(x-y/2)*scale,A*math.sqrt(3)/2*y*scale,C*z*scale))
R=[(0,0,0),(2/3,1/3,1/3),(1/3,2/3,2/3)]
basis=[(a,b,(c+s*Z)%1) for a,b,c in R for s in (-1,1)]
points=[pos(u+x,v+y,w+z) for u in range(-3,4) for v in range(-3,4) for w in range(-2,3) for x,y,z in basis]
center=pos(.2,.15,.45)
broad=[p for p in points if abs(p.x-center.x)<4.25 and abs(p.y-center.y)<3.7 and abs(p.z-center.z)<2.5]
close=[p for p in points if abs(p.x-center.x)<2.75 and abs(p.y-center.y)<2.08 and abs(p.z-center.z)<1.65]
def material(name,color,metal,rough):
 m=bpy.data.materials.new(name);m.use_nodes=True;b=m.node_tree.nodes.get('Principled BSDF');b.inputs['Base Color'].default_value=(*color,1);b.inputs['Metallic'].default_value=metal;b.inputs['Roughness'].default_value=rough;return m
metal=material('Bismuth | repeated atom material',(0.34,.42,.44),.88,.22)
floorMat=material('Charcoal lacquer gallery',(.016,.022,.027),.20,.28)
bpy.ops.mesh.primitive_uv_sphere_add(segments=28,ring_count=18,radius=.52,location=(0,0,-20))
master=bpy.context.object
for p in master.data.polygons:p.use_smooth=True
master.data.materials.append(metal)
master.hide_render=True
def pins(count,stem):
 coll=bpy.data.collections.new(stem);bpy.context.scene.collection.children.link(coll)
 for i,p in enumerate(count):
  o=bpy.data.objects.new(stem+str(i),master.data);o.location=p;coll.objects.link(o)
 return coll
wide=pins(broad,'A7 overview');tight=pins(close,'A7 close')
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,center.z-3.20));floor=bpy.context.object;floor.data.materials.append(floorMat)
def aim(obj,point):obj.rotation_euler=(Vector(point)-obj.location).to_track_quat('-Z','Y').to_euler()
def light(name,xyz,power,colour,sx,sy):
 d=bpy.data.lights.new(name,'AREA');d.energy=power;d.color=colour;d.shape='RECTANGLE';d.size=sx;d.size_y=sy
 o=bpy.data.objects.new(name,d);bpy.context.scene.collection.objects.link(o);o.location=xyz;aim(o,center)
light('Champagne softbox',(-7,-5,11),2300,(1,.82,.58),6.4,3.8)
light('Silver edge',(6,6,9),2600,(.63,.82,1),6.7,2.8)
light('High reflection',(-4,9,5),1900,(.90,.97,1),5.5,.9)
light('Deep velvet fill',(9,-8,2),310,(.48,.68,.81),5.5,3)
scene=bpy.context.scene;scene.world.use_nodes=True
scene.world.node_tree.nodes.get('Background').inputs[0].default_value=(.12,.16,.19,1);scene.world.node_tree.nodes.get('Background').inputs[1].default_value=.25
scene.render.engine='CYCLES';scene.cycles.device='CPU';scene.cycles.samples=40;scene.cycles.use_denoising=False;scene.cycles.max_bounces=5
scene.render.resolution_x=1800;scene.render.resolution_y=1200;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.view_settings.view_transform='AgX'
scene.render.film_transparent=False
bpy.ops.object.camera_add();cam=bpy.context.object;scene.camera=cam;cam.data.type='ORTHO'
out=Path(os.environ.get('BI_RENDER_DIR','/tmp'));out.mkdir(parents=True,exist_ok=True)
for name, view, focus, zoom, small in [
 ('bi-atlas-atomic-oblique',(10,-13,8),(0,0,.04),9.7,False),
 ('bi-atlas-atomic-layers',(0,-15,.35),(0,0,.0),9.0,False),
 ('bi-atlas-atomic-close',(9,-16,5),(0,0,.18),5.7,True),
]:
 only=os.environ.get('BI_RENDER_ONLY')
 if only and name!=only:continue
 wide.hide_render=small;tight.hide_render=not small
 # Smaller display spheres at the side-on angle expose the separation between layers.
 for o in wide.objects:o.scale=(.69,.69,.69) if name.endswith('-layers') else (1,1,1)
 target=center+Vector(focus);cam.location=target+Vector(view);aim(cam,target);cam.data.ortho_scale=zoom
 scene.render.filepath=str(out/(name+'.png'));bpy.ops.render.render(write_still=True)
print('Rendered',len(broad),'and',len(close),'A7 atoms.')
