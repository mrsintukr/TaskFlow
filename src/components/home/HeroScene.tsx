import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import {
  BLOCK_COUNT,
  BLOCK_SIZE,
  LIST_EDGES,
  PUSH_BLOCK_INDEX,
  PUSH_LIFT,
  TREE_EDGES,
  blendStage,
  edgeEndpoints,
  getBlockInfo,
  pushPopLift,
  stageWeight,
  type StageId,
  type Vec3,
} from '@/lib/homeScene';

interface Palette {
  paper: string;
  label: string;
  ink: string;
  accent: string;
  accentInk: string;
}

/** Keep in sync with the `.home-scope` custom properties in index.css. */
const PALETTES: Record<'light' | 'dark', Palette> = {
  light: {
    paper: '#efe9db',
    label: '#f8f4ea',
    ink: '#1a1915',
    accent: '#c93c20',
    accentInk: '#ffffff',
  },
  dark: {
    paper: '#34322e',
    label: '#2a2926',
    ink: '#ede7d8',
    accent: '#ff7a45',
    accentInk: '#1a1915',
  },
};

const CAMERA_AZIMUTH = (28 * Math.PI) / 180;
const CAMERA_ELEVATION = (24 * Math.PI) / 180;
const CAMERA_DISTANCE = 40;
const CAMERA_OFFSET: Vec3 = [
  CAMERA_DISTANCE * Math.sin(CAMERA_AZIMUTH) * Math.cos(CAMERA_ELEVATION),
  CAMERA_DISTANCE * Math.sin(CAMERA_ELEVATION),
  CAMERA_DISTANCE * Math.cos(CAMERA_AZIMUTH) * Math.cos(CAMERA_ELEVATION),
];
const HALF: Vec3 = [BLOCK_SIZE[0] / 2, BLOCK_SIZE[1] / 2, BLOCK_SIZE[2] / 2];
const LABEL_W = 512;
const LABEL_H = 212;
const UP = new THREE.Vector3(0, 1, 0);

function drawLabel(
  canvas: HTMLCanvasElement,
  stageId: StageId,
  index: number,
  palette: Palette
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const info = getBlockInfo(stageId, index);
  const bg = info.isActive ? palette.accent : palette.label;
  const fg = info.isActive ? palette.accentInk : palette.ink;
  const mono = '"IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace';

  ctx.clearRect(0, 0, LABEL_W, LABEL_H);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, LABEL_W, LABEL_H);

  ctx.fillStyle = fg;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.globalAlpha = 0.8;
  ctx.font = `500 36px ${mono}`;
  ctx.fillText(info.address, 28, 24);

  if (info.tag) {
    ctx.globalAlpha = 1;
    ctx.font = `600 32px ${mono}`;
    ctx.fillText(info.tag.toUpperCase(), 28, LABEL_H - 64);
  }

  ctx.globalAlpha = 1;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `700 112px ${mono}`;
  ctx.fillText(String(info.value), LABEL_W - 28, LABEL_H - 40);
}

function makeShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(0,0,0,0.55)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(canvas);
}

function makeLinkGeometry(edgeCount: number): THREE.BufferGeometry {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    'position',
    new THREE.BufferAttribute(new Float32Array(edgeCount * 2 * 3), 3)
  );
  return geometry;
}

interface StructureProps {
  stageRef: MutableRefObject<number>;
  stageId: StageId;
  palette: Palette;
  onHover: (index: number | null) => void;
  onReady: () => void;
}

function Structure({ stageRef, stageId, palette, onHover, onReady }: StructureProps) {
  const { camera, size, invalidate } = useThree();
  const displayed = useRef(stageRef.current);
  const hovered = useRef<number | null>(null);
  const blockRefs = useRef<(THREE.Group | null)[]>([]);
  const shadowRefs = useRef<(THREE.Mesh | null)[]>([]);
  const groundRef = useRef<THREE.Group>(null);
  const listLineRef = useRef<THREE.LineSegments>(null);
  const treeLineRef = useRef<THREE.LineSegments>(null);
  const coneRefs = useRef<(THREE.Mesh | null)[]>([]);
  const [fontTick, setFontTick] = useState(0);

  const boxGeo = useMemo(() => new THREE.BoxGeometry(...BLOCK_SIZE), []);
  const edgesGeo = useMemo(() => new THREE.EdgesGeometry(boxGeo), [boxGeo]);
  const coneGeo = useMemo(() => new THREE.ConeGeometry(0.14, 0.38, 12), []);
  const shadowTexture = useMemo(() => makeShadowTexture(), []);
  const listGeo = useMemo(() => makeLinkGeometry(LIST_EDGES.length), []);
  const treeGeo = useMemo(() => makeLinkGeometry(TREE_EDGES.length), []);

  const materials = useMemo(
    () => ({
      body: new THREE.MeshStandardMaterial({ roughness: 0.92, metalness: 0 }),
      accent: new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0 }),
      edge: new THREE.LineBasicMaterial(),
      list: new THREE.LineBasicMaterial({ transparent: true }),
      tree: new THREE.LineBasicMaterial({ transparent: true }),
      grid: new THREE.LineBasicMaterial({ transparent: true, opacity: 0.07 }),
    }),
    []
  );

  const shadowMaterials = useMemo(
    () =>
      Array.from(
        { length: BLOCK_COUNT },
        () =>
          new THREE.MeshBasicMaterial({
            map: shadowTexture,
            transparent: true,
            depthWrite: false,
          })
      ),
    [shadowTexture]
  );

  const coneMaterials = useMemo(
    () =>
      LIST_EDGES.map(() => new THREE.MeshBasicMaterial({ transparent: true })),
    []
  );

  const gridGeo = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const half = 6;
    const points: number[] = [];
    for (let i = -half; i <= half; i += 1) {
      points.push(i, 0, -half, i, 0, half, -half, 0, i, half, 0, i);
    }
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    return geometry;
  }, []);

  const labels = useMemo(
    () =>
      Array.from({ length: BLOCK_COUNT }, () => {
        const canvas = document.createElement('canvas');
        canvas.width = LABEL_W;
        canvas.height = LABEL_H;
        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = 4;
        const material = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
        return { canvas, texture, material };
      }),
    []
  );

  // Dispose everything created above when the scene unmounts.
  useEffect(() => {
    return () => {
      boxGeo.dispose();
      edgesGeo.dispose();
      coneGeo.dispose();
      listGeo.dispose();
      treeGeo.dispose();
      gridGeo.dispose();
      shadowTexture.dispose();
      Object.values(materials).forEach((m) => m.dispose());
      shadowMaterials.forEach((m) => m.dispose());
      coneMaterials.forEach((m) => m.dispose());
      labels.forEach((l) => {
        l.texture.dispose();
        l.material.dispose();
      });
    };
  }, [
    boxGeo,
    edgesGeo,
    coneGeo,
    listGeo,
    treeGeo,
    gridGeo,
    shadowTexture,
    materials,
    shadowMaterials,
    coneMaterials,
    labels,
  ]);

  // Colors follow the theme.
  useEffect(() => {
    materials.body.color.set(palette.paper);
    materials.accent.color.set(palette.accent);
    materials.edge.color.set(palette.ink);
    materials.list.color.set(palette.ink);
    materials.tree.color.set(palette.ink);
    materials.grid.color.set(palette.ink);
    coneMaterials.forEach((m) => m.color.set(palette.ink));
    invalidate();
  }, [materials, coneMaterials, palette, invalidate]);

  // Wait for the mono font so the labels do not render in the fallback face.
  useEffect(() => {
    let cancelled = false;
    const fonts = typeof document !== 'undefined' ? document.fonts : undefined;
    if (!fonts) return undefined;
    Promise.all([
      fonts.load('500 36px "IBM Plex Mono"'),
      fonts.load('700 112px "IBM Plex Mono"'),
    ])
      .catch(() => undefined)
      .then(() => {
        if (!cancelled) setFontTick((n) => n + 1);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Redraw labels when the stage or theme changes.
  useEffect(() => {
    labels.forEach((label, i) => {
      drawLabel(label.canvas, stageId, i, palette);
      label.texture.needsUpdate = true;
    });
    invalidate();
  }, [labels, stageId, palette, fontTick, invalidate]);

  // Tell the page the canvas has painted so it can hide the static fallback.
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(onReady));
    return () => cancelAnimationFrame(id);
  }, [onReady]);

  const blockMaterials = useMemo(
    () =>
      Array.from({ length: BLOCK_COUNT }, (_, i) => {
        const side = getBlockInfo(stageId, i).isActive ? materials.accent : materials.body;
        return [side, side, side, side, labels[i].material, side];
      }),
    [stageId, materials, labels]
  );

  useFrame((state, delta) => {
    const target = stageRef.current;
    const diff = target - displayed.current;
    displayed.current =
      Math.abs(diff) < 0.0008 ? target : displayed.current + diff * (1 - Math.exp(-delta * 4.5));
    const stage = displayed.current;
    const blend = blendStage(stage);

    const cam = camera as THREE.OrthographicCamera;
    cam.zoom = Math.min(size.width / blend.extentW, size.height / blend.extentH);
    cam.position.set(
      CAMERA_OFFSET[0],
      blend.focusY + CAMERA_OFFSET[1],
      CAMERA_OFFSET[2]
    );
    cam.lookAt(0, blend.focusY, 0);
    cam.updateProjectionMatrix();

    const positions = blend.positions.map((p): Vec3 => [p[0], p[1], p[2]]);
    const groundY = Math.min(...positions.map((p) => p[1])) - HALF[1] - 0.12;
    const lift = pushPopLift(state.clock.elapsedTime) * PUSH_LIFT * stageWeight(stage, 0);
    positions[PUSH_BLOCK_INDEX][1] += lift;

    if (groundRef.current) groundRef.current.position.y = groundY;

    positions.forEach((p, i) => {
      const group = blockRefs.current[i];
      if (group) {
        group.position.set(p[0], p[1], p[2]);
        const targetScale = hovered.current === i ? 1.05 : 1;
        const s = group.scale.x + (targetScale - group.scale.x) * (1 - Math.exp(-delta * 14));
        group.scale.setScalar(s);
      }
      const shadow = shadowRefs.current[i];
      if (shadow) {
        const height = Math.max(0, p[1] - HALF[1] - groundY);
        const spread = 1 + height * 0.1;
        shadow.position.set(p[0], groundY + 0.02, p[2]);
        shadow.scale.set(2.3 * spread, 1.7 * spread, 1);
        (shadow.material as THREE.MeshBasicMaterial).opacity = 0.32 / (1 + height * 0.7);
      }
    });

    const listWeight = stageWeight(stage, 2);
    const treeWeight = stageWeight(stage, 3);

    const writeLinks = (
      line: THREE.LineSegments | null,
      edges: ReadonlyArray<readonly [number, number]>,
      weight: number,
      withCones: boolean
    ) => {
      if (!line) return;
      line.visible = weight > 0.01;
      (line.material as THREE.LineBasicMaterial).opacity = weight;
      const attr = line.geometry.getAttribute('position') as THREE.BufferAttribute;
      edges.forEach(([from, to], e) => {
        const ends = edgeEndpoints(positions[from], positions[to], HALF);
        const a = ends?.start ?? positions[from];
        const b = ends?.end ?? positions[from];
        attr.setXYZ(e * 2, a[0], a[1], a[2]);
        attr.setXYZ(e * 2 + 1, b[0], b[1], b[2]);
        if (withCones) {
          const cone = coneRefs.current[e];
          if (cone) {
            if (ends && weight > 0.01) {
              const dir = new THREE.Vector3(
                ends.end[0] - ends.start[0],
                ends.end[1] - ends.start[1],
                ends.end[2] - ends.start[2]
              ).normalize();
              cone.visible = true;
              cone.position.set(
                ends.end[0] - dir.x * 0.17,
                ends.end[1] - dir.y * 0.17,
                ends.end[2] - dir.z * 0.17
              );
              cone.quaternion.setFromUnitVectors(UP, dir);
              (cone.material as THREE.MeshBasicMaterial).opacity = weight;
            } else {
              cone.visible = false;
            }
          }
        }
      });
      attr.needsUpdate = true;
    };

    writeLinks(listLineRef.current, LIST_EDGES, listWeight, true);
    writeLinks(treeLineRef.current, TREE_EDGES, treeWeight, false);
  });

  const handleOver = (index: number) => (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    hovered.current = index;
    onHover(index);
  };
  const handleOut = (index: number) => () => {
    if (hovered.current === index) hovered.current = null;
    onHover(null);
  };

  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[6, 10, 7]} intensity={2.1} />

      <group ref={groundRef}>
        <lineSegments geometry={gridGeo} material={materials.grid} frustumCulled={false} />
      </group>
      {Array.from({ length: BLOCK_COUNT }, (_, i) => (
        <mesh
          key={`shadow-${i}`}
          ref={(node) => {
            shadowRefs.current[i] = node;
          }}
          rotation={[-Math.PI / 2, 0, 0]}
          material={shadowMaterials[i]}
          renderOrder={-1}
        >
          <planeGeometry args={[1, 1]} />
        </mesh>
      ))}

      {Array.from({ length: BLOCK_COUNT }, (_, i) => (
        <group
          key={`block-${i}`}
          ref={(node) => {
            blockRefs.current[i] = node;
          }}
        >
          <mesh
            geometry={boxGeo}
            material={blockMaterials[i]}
            onPointerOver={handleOver(i)}
            onPointerOut={handleOut(i)}
          />
          <lineSegments geometry={edgesGeo} material={materials.edge} />
        </group>
      ))}

      <lineSegments
        ref={listLineRef}
        geometry={listGeo}
        material={materials.list}
        frustumCulled={false}
      />
      <lineSegments
        ref={treeLineRef}
        geometry={treeGeo}
        material={materials.tree}
        frustumCulled={false}
      />
      {LIST_EDGES.map((_, e) => (
        <mesh
          key={`cone-${e}`}
          ref={(node) => {
            coneRefs.current[e] = node;
          }}
          geometry={coneGeo}
          material={coneMaterials[e]}
          frustumCulled={false}
        />
      ))}
    </>
  );
}

export interface HeroSceneProps {
  /** Continuous stage value, written by the page on scroll. */
  stageRef: MutableRefObject<number>;
  /** Discrete stage, used for block labels and tags. */
  stageId: StageId;
  dark: boolean;
  /** When false the render loop pauses (off screen or tab hidden). */
  running: boolean;
  onHover: (index: number | null) => void;
  onReady: () => void;
}

export default function HeroScene({
  stageRef,
  stageId,
  dark,
  running,
  onHover,
  onReady,
}: HeroSceneProps) {
  const palette = dark ? PALETTES.dark : PALETTES.light;
  return (
    <Canvas
      orthographic
      dpr={[1, 2]}
      frameloop={running ? 'always' : 'demand'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: CAMERA_OFFSET, zoom: 80, near: 0.1, far: 200 }}
      aria-hidden="true"
    >
      <Structure
        stageRef={stageRef}
        stageId={stageId}
        palette={palette}
        onHover={onHover}
        onReady={onReady}
      />
    </Canvas>
  );
}
