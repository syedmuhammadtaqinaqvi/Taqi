"use client";

import { ContactShadows, Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  CuboidCollider,
  Physics,
  RigidBody,
  useRapier,
} from "@react-three/rapier";
import {
  Suspense,
  useMemo,
  useRef,
  type MutableRefObject,
} from "react";
import { Vector3 } from "three";

export type PointerState = {
  x: number;
  y: number;
  active: boolean;
  burst: number;
};

type HeroCanvasProps = {
  active: boolean;
  compact: boolean;
  pointer: MutableRefObject<PointerState>;
  onReady: () => void;
};

type PieceKind = "sphere" | "capsule" | "box" | "phone";

type Piece = {
  id: string;
  kind: PieceKind;
  color: string;
  scale: number;
  position: [number, number, number];
};

const BLUE = "#2b4bff";
const PAPER = "#f1f1f6";
const INK = "#0b0b10";
const SLATE = "#262633";
const PALETTE = [BLUE, PAPER, SLATE, BLUE, PAPER, SLATE, BLUE, PAPER];

function glossy(color: string, extras?: { roughness?: number; metalness?: number }) {
  return {
    color,
    roughness: extras?.roughness ?? 0.14,
    metalness: extras?.metalness ?? 0.18,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.15,
  };
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildPieces(compact: boolean): Piece[] {
  const count = compact ? 14 : 30;
  const rand = mulberry32(compact ? 17 : 42);
  const kinds: PieceKind[] = ["sphere", "capsule", "box", "sphere", "capsule", "box"];

  return Array.from({ length: count }, (_, index) => {
    const kind = index === 0 ? "phone" : kinds[index % kinds.length];
    const large = index % 4 === 0;
    const scale = compact
      ? large
        ? 1.05 + rand() * 0.22
        : 0.58 + rand() * 0.28
      : large
        ? 1.18 + rand() * 0.42
        : 0.52 + rand() * 0.48;
    const radius = compact ? 0.78 : 1.35;
    return {
      id: `${kind}-${index}`,
      kind,
      color: PALETTE[index % PALETTE.length],
      scale: kind === "phone" ? (compact ? 0.96 : 1) : scale,
      position: [
        (rand() - 0.5) * radius,
        (rand() - 0.5) * radius * 0.85,
        (rand() - 0.5) * 0.55,
      ],
    };
  });
}

function PhoneMesh({ color }: { color: string }) {
  return (
    <group>
      <RoundedBox args={[0.72, 1.38, 0.12]} radius={0.09} smoothness={3} castShadow>
        <meshPhysicalMaterial {...glossy(INK, { roughness: 0.22, metalness: 0.3 })} />
      </RoundedBox>
      <RoundedBox
        args={[0.56, 1.12, 0.03]}
        radius={0.06}
        smoothness={3}
        position={[0, 0.02, 0.07]}
      >
        <meshPhysicalMaterial {...glossy(color === INK ? BLUE : color, { roughness: 0.18 })} />
      </RoundedBox>
    </group>
  );
}

function PieceMesh({ piece, compact }: { piece: Piece; compact: boolean }) {
  const segments = compact ? 16 : 24;

  if (piece.kind === "phone") {
    return <PhoneMesh color={piece.color} />;
  }

  if (piece.kind === "sphere") {
    return (
      <mesh castShadow>
        <sphereGeometry args={[0.42 * piece.scale, segments, segments]} />
        <meshPhysicalMaterial {...glossy(piece.color)} />
      </mesh>
    );
  }

  if (piece.kind === "capsule") {
    return (
      <mesh castShadow rotation={[0.4, 0.2, 0.7]}>
        <capsuleGeometry args={[0.16 * piece.scale, 0.52 * piece.scale, 4, compact ? 8 : 12]} />
        <meshPhysicalMaterial {...glossy(piece.color)} />
      </mesh>
    );
  }

  return (
    <RoundedBox
      args={[0.62 * piece.scale, 0.62 * piece.scale, 0.62 * piece.scale]}
      radius={0.12 * piece.scale}
      smoothness={compact ? 2 : 3}
      castShadow
    >
      <meshPhysicalMaterial {...glossy(piece.color, { metalness: 0.22 })} />
    </RoundedBox>
  );
}

function colliderFor(piece: Piece) {
  if (piece.kind === "sphere") {
    return "ball" as const;
  }
  if (piece.kind === "capsule") {
    return "hull" as const;
  }
  return "cuboid" as const;
}

function ClusterPiece({
  piece,
  compact,
}: {
  piece: Piece;
  compact: boolean;
}) {
  return (
    <RigidBody
      colliders={colliderFor(piece)}
      position={piece.position}
      restitution={0.42}
      friction={0.35}
      linearDamping={1.6}
      angularDamping={1.1}
      canSleep={false}
      ccd
    >
      <PieceMesh piece={piece} compact={compact} />
    </RigidBody>
  );
}

function Bounds({ compact }: { compact: boolean }) {
  const x = compact ? 2.35 : 3.55;
  const y = compact ? 2.05 : 2.15;
  const z = 1.15;
  const t = 0.18;

  return (
    <>
      <CuboidCollider position={[0, y + t, 0]} args={[x + t, t, z + t]} />
      <CuboidCollider position={[0, -(y + t), 0]} args={[x + t, t, z + t]} />
      <CuboidCollider position={[x + t, 0, 0]} args={[t, y + t, z + t]} />
      <CuboidCollider position={[-(x + t), 0, 0]} args={[t, y + t, z + t]} />
      <CuboidCollider position={[0, 0, z + t]} args={[x + t, y + t, t]} />
      <CuboidCollider position={[0, 0, -(z + t)]} args={[x + t, y + t, t]} />
    </>
  );
}

function Forces({
  pointer,
  compact,
  active,
}: {
  pointer: MutableRefObject<PointerState>;
  compact: boolean;
  active: boolean;
}) {
  const { camera } = useThree();
  const { world } = useRapier();
  const cursor = useRef(new Vector3());
  const lastBurst = useRef(0);
  const ndc = useRef(new Vector3());

  useFrame((_, delta) => {
    if (!active || !world) {
      return;
    }

    try {
      ndc.current.set(pointer.current.x, pointer.current.y, 0.5).unproject(camera);
      const direction = ndc.current.sub(camera.position).normalize();
      const distance = -camera.position.z / direction.z;
      cursor.current.copy(camera.position).add(direction.multiplyScalar(distance));

      const burstNow = pointer.current.burst;
      const shouldBurst = burstNow !== lastBurst.current;
      lastBurst.current = burstNow;

      const attract = compact ? 7.5 : 9.2;
      const pushRadius = compact ? 1.15 : 1.55;
      const pushStrength = compact ? 18 : 26;
      const step = Math.min(delta, 0.033);

      world.forEachRigidBody((body) => {
        if (!body.isValid() || !body.isDynamic()) {
          return;
        }

        const t = body.translation();

        if (shouldBurst) {
          const dx = t.x - cursor.current.x;
          const dy = t.y - cursor.current.y;
          const dz = t.z;
          const dist = Math.hypot(dx, dy, dz) || 0.001;
          const impulse = compact ? 1.8 : 2.6;
          body.applyImpulse(
            {
              x: (dx / dist) * impulse,
              y: (dy / dist) * impulse,
              z: (dz / dist) * impulse * 0.45,
            },
            true,
          );
        }

        let fx = -t.x * attract;
        let fy = -t.y * attract;
        let fz = -t.z * (attract + 2);

        if (pointer.current.active) {
          const dx = t.x - cursor.current.x;
          const dy = t.y - cursor.current.y;
          const dz = t.z - cursor.current.z;
          const dist = Math.hypot(dx, dy, dz);
          if (dist < pushRadius && dist > 0.001) {
            const force = (1 - dist / pushRadius) * pushStrength;
            fx += (dx / dist) * force;
            fy += (dy / dist) * force;
            fz += (dz / dist) * force * 0.35;
          }
        }

        body.applyImpulse({ x: fx * step, y: fy * step, z: fz * step }, true);
      });
    } catch {
      // A disposed Rapier body must not take down the rest of the page.
    }
  });

  return null;
}

function SceneReady({ onReady }: { onReady: () => void }) {
  const sent = useRef(false);

  const send = () => {
    if (!sent.current) {
      sent.current = true;
      onReady();
    }
  };

  useFrame(send);
  return null;
}

function StudioScene({
  compact,
  pointer,
  active,
  onReady,
}: {
  compact: boolean;
  pointer: MutableRefObject<PointerState>;
  active: boolean;
  onReady: () => void;
}) {
  const pieces = useMemo(() => buildPieces(compact), [compact]);

  return (
    <>
      <color attach="background" args={["#12121a"]} />
      <ambientLight intensity={0.28} />
      <directionalLight
        castShadow={!compact}
        position={[4.4, 6.2, 5.2]}
        intensity={1.85}
        color={PAPER}
        shadow-mapSize={compact ? [512, 512] : [1024, 1024]}
      />
      <directionalLight position={[-5, -1.4, 2.2]} intensity={0.7} color={BLUE} />
      <pointLight position={[0.2, 1.6, 3.4]} intensity={0.55} color={PAPER} />

      <Environment resolution={compact ? 64 : 128} frames={1}>
        <Lightformer intensity={3.2} position={[0, 5, 6]} scale={[10, 4, 1]} />
        <Lightformer
          intensity={1.6}
          color={BLUE}
          position={[-6, 0.4, 2]}
          scale={[4, 7, 1]}
        />
        <Lightformer
          intensity={1.3}
          color={PAPER}
          position={[6, -1.5, 1.4]}
          scale={[3.5, 6, 1]}
        />
      </Environment>

      <Physics gravity={[0, 0, 0]} paused={!active} interpolate>
        <Bounds compact={compact} />
        {pieces.map((piece) => (
          <ClusterPiece key={piece.id} piece={piece} compact={compact} />
        ))}
        <Forces pointer={pointer} compact={compact} active={active} />
        <SceneReady onReady={onReady} />
      </Physics>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, compact ? -1.95 : -2.25, 0]} receiveShadow>
        <planeGeometry args={[16, 10]} />
        <meshStandardMaterial color="#12121a" />
      </mesh>
      <ContactShadows
        position={[0, compact ? -1.92 : -2.22, 0]}
        opacity={0.42}
        scale={14}
        blur={2.6}
        far={4.5}
      />
    </>
  );
}

export default function HeroCanvas({
  active,
  compact,
  pointer,
  onReady,
}: HeroCanvasProps) {
  return (
    <Canvas
      className="hero-canvas"
      shadows={!compact}
      dpr={compact ? [1, 1.25] : [1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, compact ? 6.6 : 7.2], fov: compact ? 42 : 36 }}
      gl={{
        antialias: !compact,
        alpha: false,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x12121a, 1);
        gl.domElement.addEventListener(
          "webglcontextlost",
          (event) => {
            event.preventDefault();
          },
          false,
        );
      }}
      style={{ pointerEvents: "none", touchAction: "pan-y" }}
    >
      <Suspense fallback={null}>
        <StudioScene
          compact={compact}
          pointer={pointer}
          active={active}
          onReady={onReady}
        />
      </Suspense>
    </Canvas>
  );
}
