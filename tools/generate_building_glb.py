#!/usr/bin/env python3
"""
Generates building.glb for the Atelier Noir construction hero.

Modelled on the reference photo: white stone-clad volumes stacked and offset, a large upper box cantilevering
to the left, deep-set framed windows between thick vertical fins, glass balustrades, window shades, roller
blinds in a recessed top loggia, a panelled stone side wall, and a taller gridded tower on the right.
Stone and concrete get procedural textures (panel joints, speckle), so numpy is needed for them:  pip install numpy
(Without numpy the model is still produced, with flat colours.)

Every part is named with a stage prefix (s1_foundation, s2_structure, s3_walls, s4_facade, s5_finish) so the
website can reveal it at the right moment of the scroll. Each part also carries an "extras" property:
  grow = "x" | "y" | "all"   how the part grows from its pivot instead of sliding in
  atomic = true               a group revealed as one part (a tree)

Run:   python3 tools/generate_building_glb.py [output.glb]
"""
import json, math, struct, sys, zlib
try:
    import numpy as np
except ImportError:
    np = None

# ---------------------------------------------------------------- design constants (units ~ metres)
Y0 = 0.3            # top of the ground slab; the building starts here
FH = 3.0            # floor height
ACCENT = '#800020'  # burgundy, used only for the top-loggia blinds. Set to a white/grey to remove the accent.
TILE = {'stone': 1.5, 'concrete': 2.0}   # how many metres one texture tile covers

def lev(n):
    return Y0 + FH * n

# ---------------------------------------------------------------- procedural textures (PNG, tileable)
def _blur(a, n):
    for _ in range(n):
        a = (a + np.roll(a, 1, 0) + np.roll(a, -1, 0) + np.roll(a, 1, 1) + np.roll(a, -1, 1)) / 5
    return a

def make_texture(kind, size=256):
    rng = np.random.default_rng(7 if kind == 'stone' else 11)
    fine = rng.normal(0, 1, (size, size))
    coarse = _blur(np.kron(rng.normal(0, 1, (16, 16)), np.ones((size // 16, size // 16))), 6)
    base = np.array([232, 229, 226], float)
    lum = 1 + fine * 0.012 + coarse * 0.045
    img = base[None, None, :] * lum[..., None]
    if kind == 'stone':                    # panel joints: dark groove along the top and left edge of every tile
        img[:3, :, :] *= 0.80; img[3:5, :, :] *= 1.03
        img[:, :3, :] *= 0.80; img[:, 3:5, :] *= 1.03
    else:                                  # concrete: faint formwork lines and tiny pores
        img[::64, :, :] *= 0.95
        img[rng.random((size, size)) > 0.997] *= 0.78
    return np.clip(img, 0, 255).astype(np.uint8)

def png_bytes(arr):
    h, w, _ = arr.shape
    raw = b''.join(b'\x00' + arr[y].tobytes() for y in range(h))
    def chunk(t, d):
        return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    return (b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 2, 0, 0, 0))
            + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b''))

def srgb_to_linear(h):
    h = h.lstrip('#'); out = []
    for i in (0, 2, 4):
        c = int(h[i:i + 2], 16) / 255
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return out

# ---------------------------------------------------------------- shapes
def cube_from_extents(x0, x1, y0, y1, z0, z1):
    faces = [((1, 0, 0), [(x1, y0, z1), (x1, y0, z0), (x1, y1, z0), (x1, y1, z1)]),
             ((-1, 0, 0), [(x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0)]),
             ((0, 1, 0), [(x0, y1, z1), (x1, y1, z1), (x1, y1, z0), (x0, y1, z0)]),
             ((0, -1, 0), [(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)]),
             ((0, 0, 1), [(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)]),
             ((0, 0, -1), [(x1, y0, z0), (x0, y0, z0), (x0, y1, z0), (x1, y1, z0)])]
    pos, nor, idx = [], [], []
    for n, vs in faces:
        b = len(pos); pos += vs; nor += [n] * 4; idx += [b, b + 1, b + 2, b, b + 2, b + 3]
    return pos, nor, idx

def extents(size, pivot):
    w, h, d = size
    x0, x1, y0, y1 = -w / 2, w / 2, -h / 2, h / 2
    if pivot == 'bottom': y0, y1 = 0, h
    if pivot == 'top': y0, y1 = -h, 0
    if pivot == 'left': x0, x1 = 0, w
    return x0, x1, y0, y1, -d / 2, d / 2

def sphere_data(rings=8, segs=12):
    pos, nor, idx = [], [], []
    for i in range(rings + 1):
        phi = math.pi * i / rings
        for j in range(segs + 1):
            th = 2 * math.pi * j / segs
            v = (math.sin(phi) * math.cos(th), math.cos(phi), math.sin(phi) * math.sin(th))
            nor.append(v); pos.append(tuple(c * .5 for c in v))
    for i in range(rings):
        for j in range(segs):
            a = i * (segs + 1) + j; b = a + segs + 1
            for t in ((a, b, a + 1), (a + 1, b, b + 1)):
                p = [pos[k] for k in t]
                u = [p[1][c] - p[0][c] for c in range(3)]; w = [p[2][c] - p[0][c] for c in range(3)]
                cr = (u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0])
                idx += list(t) if sum(cr[c] * nor[t[0]][c] for c in range(3)) >= 0 else [t[0], t[2], t[1]]
    return pos, nor, idx

# ---------------------------------------------------------------- minimal glTF writer
class Glb:
    def __init__(self):
        self.bin = bytearray(); self.views = []; self.accessors = []
        self.materials = []; self.mat_index = {}; self.mat_tex = {}
        self.images = []; self.textures = []; self.tex_index = {}
        self.meshes = []; self.mesh_index = {}; self.geoms = {}
        self.nodes = []; self.roots = []

    def _view(self, data, target=None):
        while len(self.bin) % 4: self.bin.append(0)
        v = {'buffer': 0, 'byteOffset': len(self.bin), 'byteLength': len(data)}
        if target: v['target'] = target
        self.views.append(v); self.bin += data
        return len(self.views) - 1

    def _accessors(self, pos, nor, idx, uv=None):
        def add(data, target, ctype, count, typ, extra=None):
            v = self._view(data, target)
            self.accessors.append({'bufferView': v, 'componentType': ctype, 'count': count, 'type': typ, **(extra or {})})
            return len(self.accessors) - 1
        flat = [c for v in pos for c in v]
        mn = [min(v[i] for v in pos) for i in range(3)]; mx = [max(v[i] for v in pos) for i in range(3)]
        attrs = {'POSITION': add(struct.pack(f'<{len(flat)}f', *flat), 34962, 5126, len(pos), 'VEC3', {'min': mn, 'max': mx}),
                 'NORMAL': add(struct.pack(f'<{len(nor) * 3}f', *[c for v in nor for c in v]), 34962, 5126, len(nor), 'VEC3')}
        if uv:
            attrs['TEXCOORD_0'] = add(struct.pack(f'<{len(uv) * 2}f', *[c for v in uv for c in v]), 34962, 5126, len(uv), 'VEC2')
        return attrs, add(struct.pack(f'<{len(idx)}H', *idx), 34963, 5123, len(idx), 'SCALAR')

    def texture(self, kind):
        if np is None: return None
        if kind not in self.tex_index:
            v = self._view(png_bytes(make_texture(kind)))
            self.images.append({'bufferView': v, 'mimeType': 'image/png'})
            self.textures.append({'sampler': 0, 'source': len(self.images) - 1})
            self.tex_index[kind] = len(self.textures) - 1
        return self.tex_index[kind]

    def material(self, color, alpha=1.0, metal=0.05, rough=0.9, emissive=None, tex=None):
        key = (color, alpha, metal, rough, emissive, tex)
        if key in self.mat_index: return self.mat_index[key]
        pbr = {'baseColorFactor': srgb_to_linear(color) + [alpha], 'metallicFactor': metal, 'roughnessFactor': rough}
        t = self.texture(tex) if tex else None
        if t is not None: pbr['baseColorTexture'] = {'index': t}
        m = {'name': f'mat_{len(self.materials)}', 'pbrMetallicRoughness': pbr}
        if alpha < 1: m['alphaMode'] = 'BLEND'
        if emissive: m['emissiveFactor'] = srgb_to_linear(emissive)
        self.materials.append(m)
        i = len(self.materials) - 1
        self.mat_index[key] = i
        if t is not None: self.mat_tex[i] = tex
        return i

    def _unit_mesh(self, pivot, mat):
        key = (pivot, mat)
        if key not in self.mesh_index:
            if pivot not in self.geoms:
                x0, x1, y0, y1, z0, z1 = extents((1, 1, 1), pivot)
                self.geoms[pivot] = self._accessors(*cube_from_extents(x0, x1, y0, y1, z0, z1))
            attrs, idx = self.geoms[pivot]
            self.meshes.append({'primitives': [{'attributes': attrs, 'indices': idx, 'material': mat}]})
            self.mesh_index[key] = len(self.meshes) - 1
        return self.mesh_index[key]

    def _baked_mesh(self, size, pivot, pos, mat):
        """Textured parts get their own geometry with UVs in WORLD metres, so joints line up across neighbouring parts."""
        tile = TILE[self.mat_tex[mat]]
        p, n, i = cube_from_extents(*extents(size, pivot))
        uv = []
        for (x, y, z), nn in zip(p, n):
            wx, wy, wz = x + pos[0], y + pos[1], z + pos[2]
            u, v = (wz, wy) if nn[0] else (wx, wz) if nn[1] else (wx, wy)
            uv.append((round(u / tile, 4), round(-v / tile, 4)))
        attrs, idx = self._accessors(p, n, i, uv)
        self.meshes.append({'primitives': [{'attributes': attrs, 'indices': idx, 'material': mat}]})
        return len(self.meshes) - 1

    def node(self, name, pos, scale=None, mesh=None, extras=None, parent=None):
        n = {'name': name, 'translation': [round(v, 4) for v in pos]}
        if scale: n['scale'] = [round(v, 4) for v in scale]
        if mesh is not None: n['mesh'] = mesh
        if extras: n['extras'] = extras
        self.nodes.append(n); i = len(self.nodes) - 1
        if parent is None: self.roots.append(i)
        else: self.nodes[parent].setdefault('children', []).append(i)
        return i

    def box(self, name, mat, size, pos, pivot='center', grow=None, parent=None):
        """size = (w, h, d). pos = position of the PIVOT: 'center' | 'bottom' (grows up) | 'top' (grows down) | 'left' (grows right)."""
        extras = {'grow': grow} if grow else None
        if mat in self.mat_tex:
            return self.node(name, pos, None, self._baked_mesh(size, pivot, pos, mat), extras, parent)
        return self.node(name, pos, size, self._unit_mesh(pivot, mat), extras, parent)

    def sphere(self, name, mat, diameter, pos, parent=None):
        if 'sphere' not in self.geoms: self.geoms['sphere'] = self._accessors(*sphere_data())
        attrs, idx = self.geoms['sphere']
        self.meshes.append({'primitives': [{'attributes': attrs, 'indices': idx, 'material': mat}]})
        return self.node(name, pos, (diameter,) * 3, len(self.meshes) - 1, None, parent)

    def write(self, path):
        gltf = {'asset': {'version': '2.0', 'generator': 'atelier-noir generate_building_glb.py'},
                'scene': 0, 'scenes': [{'nodes': self.roots}], 'nodes': self.nodes, 'meshes': self.meshes,
                'materials': self.materials, 'accessors': self.accessors, 'bufferViews': self.views,
                'buffers': [{'byteLength': len(self.bin)}]}
        if self.textures:
            gltf.update({'textures': self.textures, 'images': self.images,
                         'samplers': [{'magFilter': 9729, 'minFilter': 9987, 'wrapS': 10497, 'wrapT': 10497}]})
        js = json.dumps(gltf, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4)
        data = bytes(self.bin) + b'\0' * (-len(self.bin) % 4)
        total = 12 + 8 + len(js) + 8 + len(data)
        with open(path, 'wb') as f:
            f.write(struct.pack('<III', 0x46546C67, 2, total))
            f.write(struct.pack('<II', len(js), 0x4E4F534A)); f.write(js)
            f.write(struct.pack('<II', len(data), 0x004E4942)); f.write(data)
        return total

# ---------------------------------------------------------------- the building
def build(g):
    stone = g.material('#F4F2F0', rough=0.85, tex='stone')
    panel = g.material('#E6E2DE', rough=0.85, tex='stone')
    pier = g.material('#F6F4F2', rough=0.9, tex='concrete')
    band = g.material('#E9E6E2', rough=0.9, tex='concrete')
    slab = g.material('#D2CEC9', rough=0.92, tex='concrete')
    base = g.material('#8F8A87', rough=0.95, tex='concrete')
    footing = g.material('#6F6A67', rough=0.95)
    frame = g.material('#2C3035', metal=0.6, rough=0.4)                      # aluminium window frames, dark
    glass = g.material('#27313B', alpha=0.45, metal=0.9, rough=0.06)         # reflective glazing
    guard = g.material('#9FB4C2', alpha=0.28, metal=0.2, rough=0.05)         # clear balustrade glass
    shade = g.material('#A7AAAE', rough=0.7)                                 # window roller shades
    blind = g.material(ACCENT, rough=0.75)
    glow = g.material('#3A3226', emissive='#A0793F', rough=1)                # warm lit rooms
    plaza = g.material('#2A2626', rough=0.95)
    trunk = g.material('#3A2F2B', rough=1); leaf = g.material('#2F3B31', rough=1)

    # Three stacked volumes (x range, z range, front-facade z)
    A = dict(x0=-5.0, x1=4.0, zb=-3.5, zf=3.5)      # lower block
    B = dict(x0=-7.5, x1=3.0, zb=-3.5, zf=4.0)      # upper box, cantilevers 2.5 m to the left
    C = dict(x0=3.0, x1=9.6, zb=-4.0, zf=3.0)       # taller tower on the right

    # ---- Stage 1: foundation ----
    g.box('s1_foundation_slab', base, (20, 0.3, 10.4), (-9.5, 0.15, 0.1), 'left', 'x')
    n = 0
    for x in (-5, -2.75, -0.5, 1.75, 4):            # the upper box cantilevers, so it has no footings
        for z in (-3.2, 3.2): g.box(f's1_foundation_footing_{n}', footing, (0.9, 0.7, 0.9), (x, -0.7, z), 'bottom', 'y'); n += 1
    for x in (4.8, 6.4, 8.0, 9.6):
        for z in (-3.7, 2.7): g.box(f's1_foundation_footing_{n}', footing, (0.9, 0.7, 0.9), (x, -0.7, z), 'bottom', 'y'); n += 1

    # ---- Stage 2: structure = vertical fins and slab bands ----
    xsA = [-5, -2.75, -0.5, 1.75, 4]; xsB = [-7.5, -5.4, -3.3, -1.2, 0.9, 3.0]; xsC = [4.8, 6.4, 8.0, 9.6]
    def piers(tag, xs, floors, f0, zf):
        for i, x in enumerate(xs):
            g.box(f's2_structure_pier_{tag}_{i}', pier, (0.5, FH * floors, 0.6), (x, lev(f0), zf - 0.3), 'bottom', 'y')
    def bands(tag, x0, length, levels, zf):
        for k in levels:
            g.box(f's2_structure_band_{tag}_{k}', band, (length, 0.45, 0.6), (x0, lev(k) - 0.2, zf - 0.3), 'left', 'x')
    piers('A', xsA, 3, 0, A['zf']); piers('B', xsB, 3, 3, B['zf']); piers('C', xsC, 5, 0, C['zf'])
    bands('A', -5, 9, (1, 2), A['zf']); bands('B', -7.5, 10.5, (4, 5, 6), B['zf']); bands('C', 3.0, 6.6, (1, 2, 3, 4, 5), C['zf'])

    # ---- Stage 3: floor plates, the cantilever, stone walls and panels ----
    for k in (1, 2): g.box(f's3_walls_floor_A_{k}', slab, (9, 0.2, 7), (-5, lev(k) - 0.1, 0), 'left', 'x')
    for k in (4, 5, 6): g.box(f's3_walls_floor_B_{k}', slab, (10.5, 0.2, 7.5), (-7.5, lev(k) - 0.1, 0.25), 'left', 'x')
    for k in (1, 2, 3, 4, 5): g.box(f's3_walls_floor_C_{k}', slab, (6.6, 0.2, 7), (3.0, lev(k) - 0.1, -0.5), 'left', 'x')
    g.box('s3_walls_cantilever', slab, (10.5, 0.6, 7.5), (-7.5, lev(3) - 0.3, 0.25), 'left', 'x')
    g.box('s3_walls_back_A', stone, (9, 9, 0.2), (-0.5, Y0, A['zb'] + 0.1), 'bottom', 'y')
    g.box('s3_walls_end_A', stone, (0.2, 9, 7), (-4.9, Y0, 0), 'bottom', 'y')
    g.box('s3_walls_back_B', stone, (10.5, 9, 0.2), (-2.25, lev(3), B['zb'] + 0.1), 'bottom', 'y')
    g.box('s3_walls_end_B', stone, (0.2, 9, 7.5), (-7.4, lev(3), 0.25), 'bottom', 'y')
    g.box('s3_walls_back_C', stone, (6.6, 15, 0.2), (6.3, Y0, C['zb'] + 0.1), 'bottom', 'y')
    g.box('s3_walls_end_C', stone, (0.2, 15, 7), (9.5, Y0, -0.5), 'bottom', 'y')
    g.box('s3_walls_C_strip', stone, (1.8, 15, 0.25), (3.9, Y0, C['zf'] - 0.125), 'bottom', 'y')
    for c, z in enumerate((-2.25, 0.25, 2.75)):     # 3 x 3 stone panels on the upper box's right side, with small joints between
        for r in range(3):
            g.box(f's3_walls_panel_B_{c}_{r}', panel, (0.25, 2.9, 2.4), (2.875, lev(3) + FH * r + 0.025, z), 'bottom', 'y')

    # ---- Stage 4: framed windows, glass guards, shades, door and loggia blinds ----
    windows = []
    def facade(tag, xs, floors, zf, skip=(), shades=False, guards=False):
        for b in range(len(xs) - 1):
            xc = (xs[b] + xs[b + 1]) / 2; w = xs[b + 1] - xs[b] - 0.6
            for f in floors:
                if (b, f) in skip: continue
                y = lev(f) + 0.35; t = f'{tag}_{b}_{f}'
                g.box(f's4_facade_sill_{t}', band, (w + 0.3, 0.08, 0.3), (xc - (w + 0.3) / 2, y - 0.04, zf - 0.5), 'left', 'x')
                g.box(f's4_facade_frame_{t}', frame, (w + 0.1, 2.1, 0.03), (xc, y - 0.05, zf - 0.5), 'bottom', 'y')
                g.box(f's4_facade_glass_{t}', glass, (w, 2.0, 0.02), (xc, y, zf - 0.44), 'bottom', 'y')
                g.box(f's4_facade_mullion_{t}', frame, (0.06, 2.0, 0.05), (xc, y, zf - 0.42), 'bottom', 'y')
                if shades and (b + f) % 2 == 1:
                    g.box(f's4_facade_shade_{t}', shade, (w - 0.1, 0.95, 0.04), (xc, y + 2.0, zf - 0.38), 'top', 'y')
                if guards:
                    g.box(f's4_facade_guard_{t}', guard, (xs[b + 1] - xs[b] - 0.48, 1.0, 0.03), (xc, lev(f) + 0.05, zf - 0.12), 'bottom', 'y')
                windows.append((xc, w, y, zf, b, f))
    facade('A', xsA, (0, 1, 2), A['zf'], skip={(2, 0)}, shades=True)
    facade('B', xsB, (3, 4), B['zf'], guards=True)
    facade('C', xsC, (0, 1, 2, 3, 4), C['zf'], shades=True, guards=True)
    xd = (xsA[2] + xsA[3]) / 2                      # entrance door in the lower block
    g.box('s4_facade_door_frame', frame, (2.0, 2.7, 0.04), (xd, lev(0), A['zf'] - 0.5), 'bottom', 'y')
    g.box('s4_facade_door_glass', glass, (1.8, 2.6, 0.02), (xd, lev(0), A['zf'] - 0.44), 'bottom', 'y')
    for name, a, b in (('wide', xsB[0], xsB[2]), ('r1', xsB[3], xsB[4]), ('r2', xsB[4], xsB[5])):   # top loggia, middle bay left open
        g.box(f's4_facade_blind_{name}', blind, (b - a - 0.6, 2.3, 0.08), ((a + b) / 2, lev(6) - 0.45, B['zf'] - 0.95), 'top', 'y')

    # ---- Stage 5: lit rooms, canopy, roof plant, parapets, plaza, trees ----
    n = 0
    for xc, w, y, zf, b, f in windows:
        if (b + f) % 3 == 0:
            g.box(f's5_finish_glow_{n}', glow, (w - 0.1, 1.9, 0.01), (xc, y + 1.0, zf - 0.485), 'center', 'all'); n += 1
    g.box('s5_finish_canopy', slab, (3.4, 0.2, 1.6), (xd - 1.7, lev(0) + 2.85, A['zf'] + 0.2), 'left', 'x')
    g.box('s5_finish_plant_B', slab, (2.2, 1.1, 1.6), (-4.0, lev(6), -1.0), 'bottom', 'y')
    g.box('s5_finish_plant_C', slab, (1.8, 1.0, 1.4), (6.5, lev(5), -1.5), 'bottom', 'y')
    g.box('s5_finish_parapet_B', band, (10.5, 0.5, 0.15), (-7.5, lev(6), B['zf'] - 0.075), 'left', 'x')
    g.box('s5_finish_parapet_C', band, (6.6, 0.5, 0.15), (3.0, lev(5), C['zf'] - 0.075), 'left', 'x')
    g.box('s5_finish_plaza', plaza, (23, 0.04, 12.6), (-11, 0.02, 0.8), 'left', 'x')
    for i, (x, z) in enumerate(((-9.6, 5.2), (-8.3, 6.6), (11.2, 4.4), (12.0, 6.0))):
        t = g.node(f's5_finish_tree_{i}', (x, 0, z), extras={'grow': 'all', 'atomic': True})   # one part: trunk + leaves together
        g.box(f'trunk_{i}', trunk, (0.2, 3.0, 0.2), (0, 1.5, 0), 'center', None, t)
        g.sphere(f'leaves_{i}', leaf, 3.8, (0, 4.4, 0), t)

if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else 'building.glb'
    g = Glb(); build(g)
    size = g.write(out)
    print(f'wrote {out}: {size / 1024:.1f} KB, {len(g.nodes)} nodes, {len(g.meshes)} meshes, {len(g.materials)} materials, {len(g.textures)} textures'
          + ('' if np is not None else ' (numpy missing: flat colours, no textures)'))
