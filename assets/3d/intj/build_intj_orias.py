"""
Orias UI — INTJ "Sang Arsitek" 3D Art-Toy (Porcelain Arcane Doll)
Procedural Blender build script. Translates the SVG character in
packages/orias-ui/src/components/mbtiArt/IntjArt.tsx into 3D, using the
Orias design tokens (Putih Perak 60 / Biru Ice 30 / Ungu Royal 7 / Kuning Sitrin 3),
45-degree chamfer facets, Tinta Malam (#1A1429) ink outlines and 4-point sparkles.

Run inside Blender:  exec(open(r"e:/ODU/assets/3d/intj/build_intj_orias.py").read())
"""
import bpy, bmesh, math
from mathutils import Vector, Matrix, Euler

# ------------------------------------------------------------------ mapping
S = 0.0119                       # 1 SVG unit (viewBox 320x380) -> metres
def X(x): return (x - 128) * S
def Z(y): return 0.12 + (348 - y) * S

def s2l(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
def hexc(h, a=1.0):
    h = h.lstrip('#')
    return (s2l(int(h[0:2], 16) / 255), s2l(int(h[2:4], 16) / 255), s2l(int(h[4:6], 16) / 255), a)

# ------------------------------------------------------------------ reset
CNAME = 'INTJ_Orias_Architect'
scene = bpy.context.scene
col = bpy.data.collections.get(CNAME)
if col:
    for o in list(col.objects):
        bpy.data.objects.remove(o, do_unlink=True)
else:
    col = bpy.data.collections.new(CNAME)
    scene.collection.children.link(col)
for n in ('Cube', 'Light'):
    o = bpy.data.objects.get(n)
    if o: bpy.data.objects.remove(o, do_unlink=True)
for coll in (bpy.data.meshes, bpy.data.curves, bpy.data.lights):
    for d in list(coll):
        if d.users == 0: coll.remove(d)

# ------------------------------------------------------------------ materials
def sock(node, ident, outputs=False):
    for s in (node.outputs if outputs else node.inputs):
        if s.identifier == ident: return s
    return None

def setv(node, ident, v):
    s = sock(node, ident)
    if s is not None: s.default_value = v

def new_mat(name):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    if m.node_tree is None:
        try: m.use_nodes = True
        except Exception: pass
    m.node_tree.nodes.clear()
    return m

def blended(m):
    for attr, val in (('surface_render_method', 'BLENDED'), ('blend_method', 'BLEND')):
        try: setattr(m, attr, val)
        except Exception: pass

def pbr(name, hx, rough=0.4, metal=0.0, coat=0.0, coat_rough=0.06, emis=0.0, emis_hex=None, trans=0.0, alpha=1.0):
    m = new_mat(name); nt = m.node_tree
    out = nt.nodes.new('ShaderNodeOutputMaterial'); b = nt.nodes.new('ShaderNodeBsdfPrincipled')
    nt.links.new(b.outputs[0], out.inputs[0])
    setv(b, 'Base Color', hexc(hx)); setv(b, 'Roughness', rough); setv(b, 'Metallic', metal)
    setv(b, 'Coat Weight', coat); setv(b, 'Coat Roughness', coat_rough)
    if emis > 0:
        setv(b, 'Emission Color', hexc(emis_hex or hx)); setv(b, 'Emission Strength', emis)
    if trans > 0: setv(b, 'Transmission Weight', trans)
    if alpha < 1:
        setv(b, 'Alpha', alpha); blended(m)
    m.diffuse_color = hexc(hx)
    return m

def ink_outline_mat():
    m = new_mat('Orias_InkOutline'); nt = m.node_tree
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    em = nt.nodes.new('ShaderNodeEmission'); em.inputs[0].default_value = hexc('#1A1429'); em.inputs[1].default_value = 1.0
    tr = nt.nodes.new('ShaderNodeBsdfTransparent')
    geo = nt.nodes.new('ShaderNodeNewGeometry')
    mix = nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(sock(geo, 'Backfacing', True), mix.inputs[0])
    nt.links.new(em.outputs[0], mix.inputs[1]); nt.links.new(tr.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs[0])
    m.use_backface_culling = True
    m.diffuse_color = hexc('#1A1429')
    return m

def crystal_mat(name, stops, emis=0.5):
    m = new_mat(name); nt = m.node_tree
    out = nt.nodes.new('ShaderNodeOutputMaterial'); b = nt.nodes.new('ShaderNodeBsdfPrincipled')
    tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); ramp = nt.nodes.new('ShaderNodeValToRGB')
    nt.links.new(sock(tc, 'Generated', True), sep.inputs[0])
    nt.links.new(sep.outputs[2], ramp.inputs[0])
    els = ramp.color_ramp.elements
    els[0].position, els[0].color = stops[0][0], hexc(stops[0][1])
    els[1].position, els[1].color = stops[-1][0], hexc(stops[-1][1])
    for pos, hx in stops[1:-1]:
        e = els.new(pos); e.color = hexc(hx)
    nt.links.new(ramp.outputs[0], sock(b, 'Base Color')); nt.links.new(ramp.outputs[0], sock(b, 'Emission Color'))
    setv(b, 'Emission Strength', emis); setv(b, 'Roughness', 0.1); setv(b, 'Coat Weight', 1.0); setv(b, 'Coat Roughness', 0.02)
    nt.links.new(b.outputs[0], out.inputs[0])
    m.diffuse_color = hexc(stops[1][1])
    return m

def holo_mat(name, hx, strength=1.5, opacity=0.25):
    m = new_mat(name); nt = m.node_tree
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    em = nt.nodes.new('ShaderNodeEmission'); em.inputs[0].default_value = hexc(hx); em.inputs[1].default_value = strength
    tr = nt.nodes.new('ShaderNodeBsdfTransparent'); mix = nt.nodes.new('ShaderNodeMixShader')
    mix.inputs[0].default_value = 1.0 - opacity
    nt.links.new(em.outputs[0], mix.inputs[1]); nt.links.new(tr.outputs[0], mix.inputs[2]); nt.links.new(mix.outputs[0], out.inputs[0])
    blended(m)
    m.diffuse_color = hexc(hx, opacity)
    return m

INK_OUT  = ink_outline_mat()
PORC     = pbr('Orias_Porcelain', '#F5F7FB', rough=0.3, coat=1.0, coat_rough=0.05)
AME      = pbr('Orias_Amethyst', '#5227CC', rough=0.42, coat=0.35)
AME_LIT  = pbr('Orias_AmethystLit', '#7C5AF0', rough=0.4, coat=0.4)
AME_MID  = pbr('Orias_AmethystMid', '#4A21BA', rough=0.42, coat=0.35)
AME_DEEP = pbr('Orias_AmethystDeep', '#2E1281', rough=0.45, coat=0.3)
UNDER    = pbr('Orias_UnderCloak', '#170B38', rough=0.7)
HAIR     = pbr('Orias_CrystalHair', '#2A1460', rough=0.3, coat=0.8, coat_rough=0.04)
INK      = pbr('Orias_TintaMalam', '#1A1429', rough=0.25, coat=1.0, coat_rough=0.02)
GOLD     = pbr('Orias_Sitrin', '#FFD426', rough=0.28, metal=0.45, coat=0.5, emis=0.15)
ICE      = pbr('Orias_KristalIce', '#93D2FF', rough=0.2, coat=0.6, emis=0.35)
ICE_LINE = pbr('Orias_CakrawalaIce', '#49A6F2', rough=0.25, emis=0.5)
LAV      = pbr('Orias_KabutUngu', '#DDD6FE', rough=0.35)
BLUSH    = pbr('Orias_PipiLavender', '#DCD2FE', rough=0.5)
IRIS     = pbr('Orias_Iris', '#7C5AF0', rough=0.2, emis=0.4)
IRIS_ICE = pbr('Orias_IrisIce', '#93D2FF', rough=0.2, emis=0.9)
WHITE_EM = pbr('Orias_StarWhite', '#FFFFFF', rough=0.2, emis=2.0)
PLEAT    = pbr('Orias_GarisPerak', '#CBD5E1', rough=0.4)
OBSID    = pbr('Orias_Obsidian', '#27213C', rough=0.25, coat=1.0)
SILVER   = pbr('Orias_Silver', '#E2E8F0', rough=0.25, metal=0.3, coat=0.8)
BOARD    = pbr('Orias_BoardTop', '#F6F4FF', rough=0.3, coat=1.0)
MIST     = pbr('Orias_AmethystMist', '#EFEAFE', rough=0.4)
GLASS    = pbr('Orias_MonocleGlass', '#93D2FF', rough=0.05, emis=0.2, alpha=0.28)
CRYSTAL  = crystal_mat('Orias_Crystal', [(0.0, '#5227CC'), (0.38, '#7C5AF0'), (0.7, '#93D2FF'), (1.0, '#FFFFFF')], emis=0.55)
CORE     = crystal_mat('Orias_CoreCrystal', [(0.0, '#5227CC'), (0.35, '#93D2FF'), (1.0, '#FFFFFF')], emis=2.2)
HOLO     = holo_mat('Orias_HoloBeam', '#93D2FF', 1.4, 0.22)
GLOW     = holo_mat('Orias_CoreGlow', '#93D2FF', 2.5, 0.16)

# ------------------------------------------------------------------ geometry builders
def bm_frustum(n, rb, rt, z0, z1, phase=0.0, cap_b=True, cap_t=True):
    bm = bmesh.new()
    ang = [phase + 2 * math.pi * k / n for k in range(n)]
    B = [bm.verts.new((rb * math.cos(a), rb * math.sin(a), z0)) for a in ang]
    if rt <= 1e-6:
        apex = bm.verts.new((0, 0, z1))
        for k in range(n): bm.faces.new((B[k], B[(k + 1) % n], apex))
    else:
        T = [bm.verts.new((rt * math.cos(a), rt * math.sin(a), z1)) for a in ang]
        for k in range(n): bm.faces.new((B[k], B[(k + 1) % n], T[(k + 1) % n], T[k]))
        if cap_t: bm.faces.new(T)
    if cap_b: bm.faces.new(list(reversed(B)))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm

def bm_uvsphere(rx, ry, rz, u=32, v=16, phase=0.0):
    bm = bmesh.new()
    top = bm.verts.new((0, 0, rz)); bot = bm.verts.new((0, 0, -rz))
    rings = []
    for i in range(1, v):
        th = math.pi * i / v
        rings.append([bm.verts.new((rx * math.sin(th) * math.cos(phase + 2 * math.pi * j / u),
                                    ry * math.sin(th) * math.sin(phase + 2 * math.pi * j / u),
                                    rz * math.cos(th))) for j in range(u)])
    for j in range(u):
        bm.faces.new((top, rings[0][j], rings[0][(j + 1) % u]))
        bm.faces.new((bot, rings[-1][(j + 1) % u], rings[-1][j]))
    for i in range(len(rings) - 1):
        for j in range(u):
            bm.faces.new((rings[i][j], rings[i + 1][j], rings[i + 1][(j + 1) % u], rings[i][(j + 1) % u]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm

def bm_box(sx, sy, sz):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=(sx, sy, sz), verts=bm.verts)
    return bm

def bm_torus(R, r, M=48, m=10, phase=0.0):
    bm = bmesh.new(); rings = []
    for i in range(M):
        a = phase + 2 * math.pi * i / M
        rings.append([bm.verts.new(((R + r * math.cos(2 * math.pi * j / m)) * math.cos(a),
                                    (R + r * math.cos(2 * math.pi * j / m)) * math.sin(a),
                                    r * math.sin(2 * math.pi * j / m))) for j in range(m)])
    for i in range(M):
        for j in range(m):
            bm.faces.new((rings[i][j], rings[(i + 1) % M][j], rings[(i + 1) % M][(j + 1) % m], rings[i][(j + 1) % m]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm

def bm_octa(rx, ry, rz):
    bm = bmesh.new()
    px, nx = bm.verts.new((rx, 0, 0)), bm.verts.new((-rx, 0, 0))
    py, ny = bm.verts.new((0, ry, 0)), bm.verts.new((0, -ry, 0))
    pz, nz = bm.verts.new((0, 0, rz)), bm.verts.new((0, 0, -rz))
    for a, b in ((px, py), (py, nx), (nx, ny), (ny, px)):
        bm.faces.new((a, b, pz)); bm.faces.new((b, a, nz))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm

def bm_star4(R, depth, ratio=0.28):
    """Orias 4-point sparkle as a faceted crystal (bipyramid) in the XZ plane."""
    bm = bmesh.new(); ring = []
    for k in range(8):
        a = math.pi / 2 - k * math.pi / 4
        rr = R if k % 2 == 0 else R * ratio * math.sqrt(2)
        ring.append(bm.verts.new((rr * math.cos(a), 0, rr * math.sin(a))))
    f = bm.verts.new((0, -depth, 0)); b = bm.verts.new((0, depth, 0))
    for k in range(8):
        bm.faces.new((ring[k], ring[(k + 1) % 8], f)); bm.faces.new((ring[(k + 1) % 8], ring[k], b))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm

def bm_prism_xz(pts, y0, y1):
    bm = bmesh.new(); n = len(pts)
    F = [bm.verts.new((x, y0, z)) for x, z in pts]; Bk = [bm.verts.new((x, y1, z)) for x, z in pts]
    bm.faces.new(F); bm.faces.new(list(reversed(Bk)))
    for k in range(n): bm.faces.new((F[k], F[(k + 1) % n], Bk[(k + 1) % n], Bk[k]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm

def bm_slab(pts3d, normal, thick):
    """Extrude a 3D polygon along -normal (so the front face sits on pts)."""
    bm = bmesh.new(); n = len(pts3d); nv = Vector(normal).normalized()
    F = [bm.verts.new(Vector(p)) for p in pts3d]; Bk = [bm.verts.new(Vector(p) - nv * thick) for p in pts3d]
    bm.faces.new(F); bm.faces.new(list(reversed(Bk)))
    for k in range(n): bm.faces.new((F[k], F[(k + 1) % n], Bk[(k + 1) % n], Bk[k]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm

def bm_tube(p0, p1, r, n=8):
    p0, p1 = Vector(p0), Vector(p1); d = p1 - p0; L = d.length
    bm = bm_frustum(n, r, r, -L / 2, L / 2)
    M = Matrix.Translation((p0 + p1) / 2) @ Vector((0, 0, 1)).rotation_difference(d.normalized()).to_matrix().to_4x4()
    bmesh.ops.transform(bm, matrix=M, verts=bm.verts)
    return bm

def bm_add(dst, src, M=None, mat=0):
    if M is not None: bmesh.ops.transform(src, matrix=M, verts=src.verts)
    vm = {v: dst.verts.new(v.co) for v in src.verts}
    for f in src.faces:
        nf = dst.faces.new([vm[v] for v in f.verts]); nf.material_index = mat
    src.free()

def rot_bm(bm, axis, deg):
    bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=Matrix.Rotation(math.radians(deg), 3, axis))
    return bm

def TR(loc=(0, 0, 0), rot=(0, 0, 0)):
    return Matrix.Translation(Vector(loc)) @ Euler([math.radians(a) for a in rot]).to_matrix().to_4x4()

def add_outline(ob, t):
    ob.data.materials.append(INK_OUT)
    md = ob.modifiers.new('OriasInk', 'SOLIDIFY')
    md.thickness = t; md.offset = 1.0; md.use_flip_normals = True; md.use_rim = False
    md.material_offset = 64; md.use_even_offset = True; md.use_quality_normals = True

def mk(name, bm, mats, loc=(0, 0, 0), rot=None, quat=None, smooth=False, outline=0.012,
       bevel=0.0, solid=0.0, solid_off=-1.0, solid_mat_off=0, parent=None):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for m in mats: me.materials.append(m)
    for p in me.polygons: p.use_smooth = smooth
    ob = bpy.data.objects.new(name, me); col.objects.link(ob)
    if parent is not None: ob.parent = parent
    ob.location = loc
    if quat is not None:
        ob.rotation_mode = 'QUATERNION'; ob.rotation_quaternion = quat
    elif rot is not None:
        ob.rotation_euler = [math.radians(a) for a in rot]
    if bevel > 0:
        bv = ob.modifiers.new('Chamfer45', 'BEVEL'); bv.width = bevel; bv.segments = 1; bv.limit_method = 'ANGLE'
    if solid > 0:
        sd = ob.modifiers.new('Thickness', 'SOLIDIFY'); sd.thickness = solid; sd.offset = solid_off
        sd.material_offset = solid_mat_off; sd.use_even_offset = True
    if outline > 0: add_outline(ob, outline)
    return ob

def empty(name, loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
    e = bpy.data.objects.new(name, None); col.objects.link(e)
    if parent is not None: e.parent = parent
    e.location = loc; e.rotation_euler = [math.radians(a) for a in rot]; e.empty_display_size = 0.25
    return e

def star(name, loc, R, mat, depth=None, outline=0.008, parent=None, rot=(0, 0, 0)):
    return mk(name, bm_star4(R, depth or R * 0.32), [mat], loc=loc, rot=rot, outline=outline, parent=parent)

# ------------------------------------------------------------------ head helpers
HC = Vector((0, 0, Z(136))); HA, HB, HCZ = 0.5, 0.46, 0.5
def head_pt(x, z, out=0.0):
    dz = z - HC.z
    t = 1 - (x / HA) ** 2 - (dz / HCZ) ** 2
    y = -HB * math.sqrt(max(t, 0.0))
    n = Vector((x / HA ** 2, y / HB ** 2, dz / HCZ ** 2)).normalized()
    return Vector((x, y, z)) + n * out, n
def qn(n): return Vector((0, -1, 0)).rotation_difference(n)
def feat(p0, q, dx, dz, out): return p0 + q @ Vector((dx, -out, dz))

# Tunic: square frustum, flat front plane
T_Z0, T_Z1, T_RB, T_RT = 0.37, 2.14, 0.68, 0.34
def tunic_r(z): return T_RT + (T_Z1 - z) / (T_Z1 - T_Z0) * (T_RB - T_RT)
def tunic_pt(x, z, off=0.0): return Vector((x, -tunic_r(z) * 0.70711 - off, z))
T_N = Vector((0, -1, (T_RB - T_RT) * 0.70711 / (T_Z1 - T_Z0))).normalized()
T_Q = qn(T_N)

ROOT = empty('INTJ_Root')

# ================================================================== PEDESTAL / ASTROLABE FLOOR SEAL
mk('Pedestal', bm_frustum(8, 1.08, 1.02, 0.0, 0.12, phase=math.radians(22.5)), [PORC], outline=0.016, bevel=0.03, parent=ROOT)
mk('Pedestal_MistInlay', bm_frustum(8, 0.74, 0.74, 0.118, 0.126, phase=math.radians(22.5)), [MIST], outline=0, parent=ROOT)
mk('Pedestal_GoldRing', bm_torus(0.9, 0.014, 8, 6, phase=math.radians(22.5)), [GOLD], loc=(0, 0, 0.125), outline=0.005, parent=ROOT)
bm = bmesh.new()
for k in range(28):
    a = 2 * math.pi * k / 28
    bm_add(bm, bm_box(0.09, 0.022, 0.012), TR((0.62 * math.cos(a), 0.62 * math.sin(a), 0), (0, 0, math.degrees(a) + 90)))
mk('Pedestal_IceDashRing', bm, [ICE_LINE], loc=(0, 0, 0.13), outline=0, parent=ROOT)

# ================================================================== BOOTS
for side, xs in (('L', X(113)), ('R', X(143))):
    mk(f'Boot_{side}', bm_uvsphere(0.1, 0.14, 0.13, 24, 12), [PORC], loc=(xs, -0.33, 0.27), smooth=True, outline=0.012, parent=ROOT)
    sole = bm_frustum(10, 0.108, 0.104, 0.12, 0.2); bmesh.ops.scale(sole, vec=(1, 1.38, 1), verts=sole.verts)
    mk(f'Boot_{side}_Sole', sole, [INK], loc=(xs, -0.33, 0.0), outline=0.006, parent=ROOT)
    band = bm_torus(0.104, 0.013, 24, 6); bmesh.ops.scale(band, vec=(1, 1.38, 1), verts=band.verts)
    mk(f'Boot_{side}_GoldBand', band, [GOLD], loc=(xs, -0.33, 0.205), outline=0, parent=ROOT)

# ================================================================== TUNIC (Putih Perak porcelain inner robe)
mk('Tunic', bm_frustum(4, T_RB, T_RT, T_Z0, T_Z1, phase=math.radians(45)), [PORC], outline=0.014, bevel=0.02, parent=ROOT)
# ink chest sanctuary aperture
ap = [tunic_pt(X(108) * 0.98, 2.12, 0.004), tunic_pt(X(148) * 0.98, 2.12, 0.004), tunic_pt(X(142), Z(232), 0.004),
      tunic_pt(0, Z(243), 0.004), tunic_pt(X(114), Z(232), 0.004)]
mk('Chest_Aperture', bm_slab(ap, T_N, 0.012), [INK], outline=0, parent=ROOT)
# inner core crystal ('I' emblem) + glow
cp = tunic_pt(0, Z(214), 0.05)
mk('Core_Crystal', bm_octa(0.07, 0.045, 0.1), [CORE], loc=cp, quat=T_Q, outline=0.008, parent=ROOT)
mk('Core_Glow', bm_uvsphere(0.17, 0.05, 0.17, 24, 12), [GLOW], loc=tunic_pt(0, Z(214), 0.015), quat=T_Q, smooth=True, outline=0, parent=ROOT)
# horology brass clasp chain
bm = bmesh.new()
for i in range(13):
    t = i / 12; x = (1 - t) ** 2 * X(104) + 2 * (1 - t) * t * 0 + t ** 2 * X(152)
    z = (1 - t) ** 2 * Z(198) + 2 * (1 - t) * t * Z(222) + t ** 2 * Z(198)
    bm_add(bm, bm_uvsphere(0.016, 0.016, 0.016, 10, 6), Matrix.Translation(tunic_pt(x, z, 0.022)))
mk('Clasp_Chain', bm, [GOLD], outline=0, parent=ROOT)
for side, x in (('L', X(104)), ('R', X(152))):
    mk(f'Clasp_Bead_{side}', bm_uvsphere(0.04, 0.04, 0.04, 16, 8), [GOLD], loc=tunic_pt(x, Z(198), 0.03), smooth=True, outline=0.007, parent=ROOT)
# center pleat, gold chevron filigree, ice diamond
mk('Tunic_Pleat', bm_tube(tunic_pt(0, Z(244), 0.002), tunic_pt(0, 0.42, 0.002), 0.008), [PLEAT], outline=0, parent=ROOT)
bm = bmesh.new()
for a, b in (((X(104), Z(308)), (0, Z(318))), ((0, Z(318)), (X(152), Z(308)))):
    bm_add(bm, bm_tube(tunic_pt(a[0], a[1], 0.006), tunic_pt(b[0], b[1], 0.006), 0.017))
bm_add(bm, bm_uvsphere(0.019, 0.019, 0.019, 10, 6), Matrix.Translation(tunic_pt(0, Z(318), 0.006)))
mk('Tunic_GoldChevron', bm, [GOLD], outline=0.005, parent=ROOT)
mk('Tunic_IceDiamond', bm_octa(0.065, 0.025, 0.1), [ICE], loc=tunic_pt(0, Z(294), 0.012), quat=T_Q, outline=0.007, parent=ROOT)

# ================================================================== A-LINE FACETED ARCHITECT CLOAK
C_N, C_PH = 12, math.radians(15)
cl = bm_frustum(C_N, 0.98, 0.36, 0.40, 2.14, phase=C_PH, cap_b=False, cap_t=False)
dead = []
for f in cl.faces:
    c = f.calc_center_median(); a = math.degrees(math.atan2(c.y, c.x)) % 360
    if abs(a - 270) < 46: dead.append(f)
bmesh.ops.delete(cl, geom=dead, context='FACES')
mk('Cloak', cl, [AME, UNDER], outline=0.016, solid=0.035, solid_off=-1.0, solid_mat_off=1, parent=ROOT)
hem = bm_torus(0.985, 0.024, C_N, 6, phase=C_PH)
bmesh.ops.delete(hem, geom=[f for f in hem.faces if f.calc_center_median().y < -0.75], context='FACES')
mk('Cloak_GoldHem', hem, [GOLD], loc=(0, 0, 0.415), outline=0.005, parent=ROOT)
# ice rim specular edges on the cloak opening
for side in (-1, 1):
    a = math.radians(270 + side * 45)
    p0 = Vector((0.985 * math.cos(a), 0.985 * math.sin(a), 0.44)); p1 = Vector((0.365 * math.cos(a), 0.365 * math.sin(a), 2.12))
    mk(f'Cloak_IceEdge_{"L" if side < 0 else "R"}', bm_tube(p0, p1, 0.016), [ICE], outline=0, parent=ROOT)

# sculpted porcelain chamfer shoulder mantles + citrine pins
for side in (-1, 1):
    nm = 'L' if side < 0 else 'R'
    mk(f'Shoulder_Mantle_{nm}', bm_box(0.42, 0.6, 0.12), [PORC], loc=(side * 0.38, 0.0, 2.07), rot=(0, side * 14, 0), outline=0.014, bevel=0.05, parent=ROOT)
    mk(f'Shoulder_Pin_{nm}', bm_octa(0.05, 0.022, 0.05), [GOLD], loc=(side * 0.5, -0.325, 2.02), rot=(0, 45, 0), outline=0.006, parent=ROOT)

# neck
mk('Neck', bm_frustum(16, 0.12, 0.11, 2.0, 2.3), [PORC], smooth=True, outline=0, parent=ROOT)

# flared high architect collar (behind the jaw)
for side in (-1, 1):
    nm = 'L' if side < 0 else 'R'
    pts = [(X(82), Z(154), 0.06), (X(112), Z(174), -0.24), (X(116), Z(206), -0.27), (X(78), Z(184), 0.02)]
    pts = [Vector((side * abs(x), y, z)) for x, z, y in pts]
    nrm = (pts[1] - pts[0]).cross(pts[3] - pts[0]).normalized()
    if nrm.y > 0: nrm = -nrm
    mk(f'Collar_{nm}', bm_slab(pts, nrm, 0.04), [AME_MID], outline=0.014, parent=ROOT)
    mk(f'Collar_IceEdge_{nm}', bm_tube(pts[0] + nrm * 0.008, pts[1] + nrm * 0.008, 0.014), [ICE], outline=0, parent=ROOT)

# ================================================================== HEAD (glazed porcelain mask)
mk('Head', bm_uvsphere(HA, HB, HCZ, 48, 24), [PORC], loc=HC, smooth=True, outline=0.016, parent=ROOT)
# cheeks
for side in (-1, 1):
    p, n = head_pt(side * 0.31, Z(148), -0.004)
    mk(f'Cheek_{"L" if side < 0 else "R"}', bm_uvsphere(0.075, 0.014, 0.036, 20, 10), [BLUSH], loc=p, quat=qn(n), smooth=True, outline=0, parent=ROOT)
# signature deep-ink doll eyes
for side in (-1, 1):
    nm = 'L' if side < 0 else 'R'
    p, n = head_pt(side * 0.208, Z(135), -0.012); q = qn(n)
    mk(f'Eye_{nm}_Well', bm_uvsphere(0.122, 0.04, 0.142, 32, 16), [INK], loc=p, quat=q, smooth=True, outline=0, parent=ROOT)
    mk(f'Eye_{nm}_Iris', bm_uvsphere(0.067, 0.02, 0.043, 24, 12), [IRIS], loc=feat(p, q, 0.006, -0.054, 0.024), quat=q, smooth=True, outline=0, parent=ROOT)
    mk(f'Eye_{nm}_IrisIce', bm_uvsphere(0.045, 0.02, 0.025, 20, 10), [IRIS_ICE], loc=feat(p, q, 0.006, -0.064, 0.03), quat=q, smooth=True, outline=0, parent=ROOT)
    mk(f'Eye_{nm}_StarCatchlight', bm_star4(0.058, 0.014), [WHITE_EM], loc=feat(p, q, -0.034, 0.038, 0.04), quat=q, outline=0, parent=ROOT)
    mk(f'Eye_{nm}_GoldGlint', bm_uvsphere(0.017, 0.012, 0.017, 12, 6), [GOLD], loc=feat(p, q, 0.05, -0.06, 0.036), quat=q, smooth=True, outline=0, parent=ROOT)
# analytical sculpted brows (V-shape)
for a, b, nm in (((X(101), 2.865), (X(121), 2.815), 'L'), ((X(135), 2.815), (X(155), 2.865), 'R')):
    p0, _ = head_pt(a[0], a[1], 0.012); p1, _ = head_pt(b[0], b[1], 0.012)
    mk(f'Brow_{nm}', bm_tube(p0, p1, 0.017), [INK], outline=0, parent=ROOT)
# poised porcelain smirk
cu = bpy.data.curves.new('Smirk', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 0.012; cu.bevel_resolution = 3
sp = cu.splines.new('POLY'); P0, P1, P2 = (-0.085, 2.392), (0.015, 2.335), (0.125, 2.418)
sp.points.add(13)
for i in range(14):
    t = i / 13; x = (1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * P1[0] + t ** 2 * P2[0]
    z = (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * P1[1] + t ** 2 * P2[1]
    p, _ = head_pt(x, z, 0.004); sp.points[i].co = (p.x, p.y, p.z, 1)
cu.materials.append(INK)
ob = bpy.data.objects.new('Smirk', cu); col.objects.link(ob); ob.parent = ROOT

# ---- sculpted geometric crystal hair (faceted, low-poly = crystal cut)
hb = bm_uvsphere(0.555, 0.52, 0.55, 16, 10)
bmesh.ops.translate(hb, vec=(0, 0.03, 0), verts=hb.verts)
dead = []
for f in hb.faces:
    c = f.calc_center_median(); zc = c.z + HC.z
    if (c.y < -0.12 and zc < 2.96 and abs(c.x) < 0.38) or zc < 2.25 or (zc < 2.45 and c.y < 0.0):
        dead.append(f)
bmesh.ops.delete(hb, geom=dead, context='FACES')
mk('Hair_CrystalCap', hb, [HAIR], loc=HC, outline=0.014, solid=0.02, parent=ROOT)
# bang spikes (two crystal tips like the SVG zig-zag)
for i, (xc, tip) in enumerate(((X(115), Z(117)), (X(134), Z(118)), (X(98), Z(122)), (X(158), Z(122)))):
    w = 0.1 if i < 2 else 0.085
    p, n = head_pt(xc, 2.95, 0.035); q = qn(n)
    tri = bm_prism_xz([(-w, 0.07), (w, 0.07), (0, tip - 2.95)], -0.035, 0.035)
    mk(f'Hair_BangSpike_{i}', tri, [HAIR], loc=p, quat=q, outline=0.01, parent=ROOT)

# ================================================================== CROWNED ORIGAMI ARCHITECT HAT
HAT = empty('Hat_Pivot', (0, 0.0, 3.07), (4, 0, 0), parent=ROOT)
mk('Hat_Brim', bm_frustum(8, 0.62, 0.66, -0.035, 0.035, phase=math.radians(22.5)), [PORC], outline=0.014, bevel=0.02, parent=HAT)
mk('Hat_Brim_GoldRim', bm_torus(0.655, 0.02, 8, 6, phase=math.radians(22.5)), [GOLD], loc=(0, 0, 0.04), outline=0.005, parent=HAT)
sp_bm = bm_frustum(4, 0.44, 0.0, 0.03, 0.70, phase=math.radians(-90))
for f in sp_bm.faces:
    c = f.calc_center_median(); f.material_index = 0 if (c.x < 0 and c.y < 0) else (1 if c.y < 0 else 2)
mk('Hat_Spire', sp_bm, [AME_LIT, AME_DEEP, AME], outline=0.016, parent=HAT)
# porcelain crest along the front edge + citrine jewel
ang = math.degrees(math.atan2(0.44, 0.67))
front, apex = Vector((0, -0.44, 0.03)), Vector((0, 0, 0.70))
en = Vector((0, -0.67, 0.44)).normalized()
crest = bm_prism_xz([(0, 0.36), (0.06, -0.06), (0, -0.37), (-0.06, -0.06)], -0.016, 0.016)
mk('Hat_Crest', crest, [PORC], loc=(apex + front) / 2 + en * 0.022, rot=(-ang, 0, 0), outline=0.008, parent=HAT)
mk('Hat_Jewel', bm_octa(0.05, 0.03, 0.07), [GOLD], loc=apex.lerp(front, 0.76) + en * 0.05, rot=(-ang, 0, 0), outline=0.006, parent=HAT)
# split brass prongs + levitating sovereign star
for side in (-1, 1):
    pr = bm_prism_xz([(side * 0.05, -0.02), (side * 0.17, 0.11), (side * 0.11, -0.09)], -0.018, 0.018)
    mk(f'Hat_Prong_{"L" if side < 0 else "R"}', pr, [GOLD], loc=(0, 0, 0.70), outline=0.006, parent=HAT)
star('Hat_SovereignStar', (0, 0, 0.93), 0.13, GOLD, outline=0.009, parent=HAT)

# ================================================================== ROTATING CELESTIAL ASTROLABE HALO ('N')
HALO = empty('Halo_Pivot', (0, 0.52, Z(130)), (90, 0, 0), parent=ROOT)
mk('Halo_GoldRing', bm_torus(0.81, 0.017, 96, 8), [GOLD], outline=0.006, parent=HALO)
bm = bmesh.new()
for k in range(32):
    a = 2 * math.pi * k / 32
    bm_add(bm, bm_box(0.075, 0.016, 0.016), TR((0.68 * math.cos(a), 0.68 * math.sin(a), 0), (0, 0, math.degrees(a) + 90)))
mk('Halo_IceDashRing', bm, [ICE_LINE], outline=0, parent=HALO)
for nm, (x, y), m in (('N', (0, 0.81), GOLD), ('S', (0, -0.81), GOLD), ('W', (-0.81, 0), ICE), ('E', (0.81, 0), ICE)):
    mk(f'Halo_Diamond_{nm}', bm_octa(0.065, 0.065, 0.025), [m], loc=(x, y, 0), rot=(0, 0, 45), outline=0.007, parent=HALO)
bm = bmesh.new()
for k in range(4):
    a = math.pi / 4 + k * math.pi / 2
    bm_add(bm, bm_tube((0.7 * math.cos(a), 0.7 * math.sin(a), 0), (0.8 * math.cos(a), 0.8 * math.sin(a), 0), 0.014), mat=0 if k < 2 else 1)
mk('Halo_Ticks', bm, [GOLD, AME_LIT], outline=0, parent=HALO)

# ================================================================== FLOATING OCTAGONAL PRISM MONOCLE ('T')
mp, mn = head_pt(0.29, Z(135.5), 0.1); mq = qn(mn)
ring = rot_bm(bm_torus(0.15, 0.016, 8, 6, phase=math.radians(22.5)), 'X', 90)
mk('Monocle_Frame', ring, [GOLD], loc=mp, quat=mq, outline=0.006, parent=ROOT)
glass = rot_bm(bm_frustum(8, 0.145, 0.145, -0.005, 0.005, phase=math.radians(22.5)), 'X', 90)
mk('Monocle_Glass', glass, [GLASS], loc=mp, quat=mq, outline=0, parent=ROOT)
bm = bmesh.new()
for dx in (-0.04, 0.035):
    bm_add(bm, bm_box(0.022, 0.006, 0.17), TR((dx, -0.009, 0), (0, -22, 0)))
mk('Monocle_Glint', bm, [WHITE_EM], loc=mp, quat=mq, outline=0, parent=ROOT)
arm_end = feat(mp, mq, 0.15, 0.0, 0.0)
mk('Monocle_Arm', bm_tube(arm_end, arm_end + Vector((0.09, 0.03, 0)), 0.012), [GOLD], outline=0, parent=ROOT)
mk('Monocle_ArmBead', bm_uvsphere(0.026, 0.026, 0.026, 12, 6), [GOLD], loc=arm_end + Vector((0.1, 0.035, 0)), smooth=True, outline=0.005, parent=ROOT)
bm = bmesh.new(); c0 = arm_end + Vector((0.1, 0.04, -0.03)); c2 = Vector((X(168), -0.12, Z(172))); c1 = Vector((0.66, -0.1, 2.45))
for i in range(12):
    t = i / 11; p = c0 * (1 - t) ** 2 + c1 * 2 * (1 - t) * t + c2 * t ** 2
    bm_add(bm, bm_uvsphere(0.011, 0.011, 0.011, 8, 5), Matrix.Translation(p))
mk('Monocle_Chain', bm, [GOLD], outline=0, parent=ROOT)

# ================================================================== FLOATING PORCELAIN HANDS
# Left hand + orbiting tactical prism
mk('Hand_L', bm_uvsphere(0.14, 0.1, 0.155, 24, 12), [PORC], loc=(X(54), -0.3, Z(226)), rot=(0, 18, 0), smooth=True, outline=0.012, parent=ROOT)
mk('Hand_L_Thumb', bm_uvsphere(0.05, 0.045, 0.075, 16, 8), [PORC], loc=(X(54) + 0.12, -0.33, Z(226) + 0.05), rot=(0, -25, 0), smooth=True, outline=0.009, parent=ROOT)
mk('Hand_L_Cuff', bm_torus(0.08, 0.013, 32, 6), [GOLD], loc=(X(62), -0.29, Z(232)), rot=(0, 55, 0), outline=0.005, parent=ROOT)
mk('Hand_L_Gem', bm_octa(0.04, 0.02, 0.04), [GOLD], loc=(X(54), -0.405, Z(228)), rot=(0, 45, 0), outline=0.005, parent=ROOT)
mk('Hand_L_TacticalPrism', bm_octa(0.075, 0.075, 0.135), [CRYSTAL], loc=(X(48), -0.3, Z(194)), rot=(0, 0, 25), outline=0.009, parent=ROOT)
# Right conducting hand + casting ring
RH = Vector((X(198), -0.34, Z(214)))
mk('Hand_R', bm_uvsphere(0.165, 0.1, 0.11, 24, 12), [PORC], loc=RH, rot=(0, -12, 0), smooth=True, outline=0.012, parent=ROOT)
mk('Hand_R_Finger', bm_frustum(10, 0.04, 0.022, 0.0, 0.14), [PORC], loc=RH + Vector((0.12, -0.01, 0.04)), rot=(0, 78, 0), smooth=True, outline=0.008, parent=ROOT)
mk('Hand_R_Thumb', bm_uvsphere(0.045, 0.04, 0.06, 16, 8), [PORC], loc=RH + Vector((-0.02, -0.04, 0.1)), smooth=True, outline=0.008, parent=ROOT)
mk('Hand_R_Cuff', bm_torus(0.075, 0.013, 32, 6), [GOLD], loc=RH + Vector((-0.15, 0.0, -0.02)), rot=(0, 90, 0), outline=0.005, parent=ROOT)
mk('Hand_R_Gem', bm_octa(0.04, 0.02, 0.04), [AME_LIT], loc=RH + Vector((0.0, -0.105, 0.0)), rot=(0, 45, 0), outline=0.005, parent=ROOT)
mk('Hand_R_CastingRing', bm_torus(0.25, 0.008, 64, 6), [ICE], loc=RH, rot=(72, -18, 0), outline=0, parent=ROOT)
star('Hand_R_SnapSpark', RH + Vector((0.13, -0.08, 0.17)), 0.1, GOLD, outline=0.007)
for i, (dx, dz, m) in enumerate(((-0.17, 0.0, ICE), (-0.22, 0.02, GOLD))):
    mk(f'Hand_R_Mote_{i}', bm_uvsphere(0.022, 0.022, 0.022, 10, 6), [m], loc=RH + Vector((dx, -0.05, dz)), smooth=True, outline=0, parent=ROOT)

# ================================================================== FLOATING CHAMFERED STRATEGY BOARD (Skakmat diorama)
BRD = empty('Board_Pivot', (X(236), -0.38, Z(250) - 0.05), (14, 0, 0), parent=ROOT)
bb = bm_frustum(8, 0.6, 0.63, -0.05, 0.05, phase=math.radians(22.5))
for f in bb.faces:
    f.material_index = 0 if f.normal.z > 0.7 else (2 if f.normal.z < -0.7 else 1)
mk('Board', bb, [BOARD, AME, AME_DEEP], outline=0.014, bevel=0.015, parent=BRD)
bm = bmesh.new()
for i in range(-2, 2):
    for j in range(-2, 2):
        if (i + j) % 2: continue
        cx, cy = (i + 0.5) * 0.18, (j + 0.5) * 0.18
        bm_add(bm, bm_box(0.16, 0.16, 0.008), TR((cx, cy, 0), (0, 0, 0)), mat=0 if (i % 2 == 0) else 1)
bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=Matrix.Rotation(math.radians(45), 3, 'Z'))
mk('Board_Tiles', bm, [LAV, ICE], loc=(0, 0, 0.055), outline=0, parent=BRD)
for side in (-1, 1):
    mk(f'Board_GoldNotch_{side}', bm_tube((side * 0.58, -0.08, 0.055), (side * 0.5, -0.22, 0.055), 0.016), [GOLD], outline=0, parent=BRD)
# hero crystal king
K = Vector((-0.17, -0.02, 0.05))
mk('King_Base', bm_frustum(8, 0.12, 0.11, 0.0, 0.04), [CRYSTAL], loc=K, outline=0.008, parent=BRD)
mk('King_Body', bm_frustum(8, 0.095, 0.055, 0.04, 0.38), [CRYSTAL], loc=K, outline=0.009, parent=BRD)
mk('King_Collar', bm_torus(0.068, 0.017, 24, 6), [GOLD], loc=K + Vector((0, 0, 0.38)), outline=0.005, parent=BRD)
mk('King_Crown', bm_frustum(8, 0.045, 0.085, 0.39, 0.47), [GOLD], loc=K, outline=0.006, parent=BRD)
mk('King_CrossV', bm_box(0.028, 0.028, 0.14), [GOLD], loc=K + Vector((0, 0, 0.55)), outline=0.005, parent=BRD)
mk('King_CrossH', bm_box(0.1, 0.028, 0.028), [GOLD], loc=K + Vector((0, 0, 0.565)), outline=0.005, parent=BRD)
# opposing obsidian pawn (mid-knockback)
PW = Vector((0.2, 0.03, 0.05))
PAWN = empty('Pawn_Pivot', PW, (0, 22, 0), parent=BRD)
mk('Pawn_Body', bm_frustum(8, 0.075, 0.02, 0.0, 0.25), [OBSID], outline=0.008, parent=PAWN)
mk('Pawn_Head', bm_uvsphere(0.055, 0.055, 0.055, 16, 8), [SILVER], loc=(0, 0, 0.29), smooth=True, outline=0.007, parent=PAWN)
mk('Shock_Gold', bm_torus(0.21, 0.011, 48, 6), [GOLD], loc=PW + Vector((0, 0, 0.012)), outline=0, parent=BRD)
mk('Shock_Ice', bm_torus(0.14, 0.009, 48, 6), [ICE_LINE], loc=PW + Vector((0, 0, 0.016)), outline=0, parent=BRD)
bm = bmesh.new()
for i in range(10):
    t = (i + 0.5) / 10; x = -0.17 + t * 0.37; z = 0.72 + 0.3 * math.sin(math.pi * t) - 0.35 * t
    bm_add(bm, bm_uvsphere(0.013, 0.013, 0.013, 8, 5), Matrix.Translation((x, -0.02, z)))
mk('Checkmate_Arc', bm, [GOLD], outline=0, parent=BRD)
# holographic projection beam + emitter
mk('Holo_Beam', bm_frustum(24, 0.14, 0.5, -0.62, -0.06, cap_b=False, cap_t=False), [HOLO], outline=0, parent=BRD)
mk('Holo_EmitterRing', bm_torus(0.17, 0.009, 32, 6), [ICE], loc=(0, 0, -0.63), outline=0, parent=BRD)
mk('Holo_EmitterDot', bm_uvsphere(0.035, 0.035, 0.035, 12, 6), [GOLD], loc=(0, 0, -0.63), smooth=True, outline=0.005, parent=BRD)

# ================================================================== AMBIENT ORIAS SPARKLES
for i, (x, y, z, R, m) in enumerate(((-1.3, 0.25, 3.45, 0.14, GOLD), (1.35, 0.3, 3.35, 0.1, ICE), (-1.55, 0.1, 2.35, 0.075, WHITE_EM),
                                      (2.0, 0.0, 2.25, 0.085, GOLD), (-1.25, -0.1, 0.85, 0.07, ICE), (1.05, 0.35, 4.2, 0.075, GOLD),
                                      (-0.9, 0.4, 4.25, 0.06, ICE), (2.05, -0.2, 0.55, 0.06, WHITE_EM))):
    star(f'Sparkle_{i}', (x, y, z), R, m, outline=0.008 if m is not WHITE_EM else 0, parent=ROOT)

# ================================================================== ART-TOY HEAD SCALE (big chibi head)
HEAD_PIVOT, HEAD_SCALE = Vector((0, 0, 2.13)), 1.2
HEADP = empty('Head_Pivot', HEAD_PIVOT, parent=ROOT); HEADP.scale = (HEAD_SCALE,) * 3
_pref = ('Head', 'Cheek_', 'Eye_', 'Brow_', 'Smirk', 'Hair_', 'Hat_Pivot', 'Halo_Pivot', 'Monocle_')
for o in list(col.objects):
    if o.parent == ROOT and o is not HEADP and o.name.startswith(_pref):
        o.parent = HEADP; o.matrix_parent_inverse = Matrix.Translation(HEAD_PIVOT).inverted()

# ================================================================== LIGHTS / WORLD / CAMERA / RENDER
def add_light(name, loc, target, power, hx, size=3.0):
    ld = bpy.data.lights.new(name, 'AREA'); ld.energy = power; ld.color = hexc(hx)[:3]; ld.size = size
    ob = bpy.data.objects.new(name, ld); col.objects.link(ob); ob.location = loc
    ob.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return ob

add_light('Key_Porcelain', (-4.5, -6.0, 6.5), (0.3, 0, 2.0), 2200, '#FFFDF8', 4.0)
add_light('Fill_Ice', (6.0, -4.5, 2.5), (0.3, 0, 1.6), 900, '#93D2FF', 4.0)
add_light('Rim_Amethyst', (3.0, 6.0, 5.0), (0, 0, 2.2), 2500, '#A78BFA', 3.0)
add_light('Rim_Ice', (-4.5, 5.0, 3.0), (0, 0, 1.8), 1500, '#93D2FF', 3.0)

world = scene.world or bpy.data.worlds.new('World'); scene.world = world
if world.node_tree is None:
    try: world.use_nodes = True
    except Exception: pass
bg = next(n for n in world.node_tree.nodes if n.type == 'BACKGROUND')
bg.inputs[0].default_value = hexc('#EFEAFE'); bg.inputs[1].default_value = 1.0

cam = bpy.data.objects.get('Camera')
if cam is None:
    cam = bpy.data.objects.new('Camera', bpy.data.cameras.new('Camera')); scene.collection.objects.link(cam)
tgt = Vector((0.42, 0, 2.15))
cam.location = tgt + Vector((0.16, -1.0, 0.16)).normalized() * 11.0
cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler()
cam.data.lens = 70
scene.camera = cam

scene.render.resolution_x, scene.render.resolution_y = 1200, 1500
for eng in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
    try:
        scene.render.engine = eng; break
    except TypeError:
        pass
try: scene.view_settings.view_transform = 'Standard'
except TypeError: pass
try: scene.eevee.taa_render_samples = 64
except Exception: pass
print('INTJ Orias build OK:', len(col.objects), 'objects | engine', scene.render.engine)

