import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Lightformer, Html } from '@react-three/drei'
import * as THREE from 'three'

const GOLD = '#D6B77A'

function Block({ pos, size, color = '#e8e4db', rough = 0.55, metal = 0.05, emissive, ei = 0 }) {
  return (
    <mesh position={pos} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={rough} metalness={metal} emissive={emissive || '#000'} emissiveIntensity={ei} />
    </mesh>
  )
}

/** Warm lit interior plane covered by reflective glass. */
function Window({ pos, w, h }) {
  return (
    <group position={pos}>
      <mesh><planeGeometry args={[w, h]} /><meshStandardMaterial color="#ffd9a0" emissive="#ffb866" emissiveIntensity={0.9} /></mesh>
      <mesh position={[0, 0, 0.03]}><planeGeometry args={[w, h]} />
        <meshPhysicalMaterial color="#8fb0c6" transparent opacity={0.38} roughness={0.04} metalness={0.2} clearcoat={1} envMapIntensity={1.6} />
      </mesh>
    </group>
  )
}

function Tree({ pos, s = 1 }) {
  return (
    <group position={pos} scale={s}>
      <mesh position={[0, 0.5, 0]} castShadow><cylinderGeometry args={[0.07, 0.1, 1, 8]} /><meshStandardMaterial color="#3b2f25" /></mesh>
      <mesh position={[0, 1.4, 0]} castShadow><sphereGeometry args={[0.62, 18, 14]} /><meshStandardMaterial color="#1f3a2c" roughness={0.9} /></mesh>
      <mesh position={[0.2, 1.8, 0.1]} castShadow><sphereGeometry args={[0.4, 16, 12]} /><meshStandardMaterial color="#27493a" roughness={0.9} /></mesh>
    </group>
  )
}

const HOTSPOTS = [
  { id: 'pool', pos: [2.9, 0.8, 2.6], title: 'Infinity pool', text: 'A 14 m edge that dissolves into the horizon.' },
  { id: 'living', pos: [-1.2, 1.8, 2.1], title: 'Glass living room', text: 'Double-height glazing opens the room to the garden.' },
  { id: 'terrace', pos: [0.6, 4.7, 0.2], title: 'Sky terrace', text: 'A private roof deck framed by a gold canopy.' }
]

function Hotspot({ h, active, onToggle }) {
  return (
    <Html position={h.pos} center zIndexRange={[20, 0]}>
      <div className="relative">
        <button onClick={() => onToggle(h.id)} aria-label={h.title} aria-expanded={active}
          className="hotspot grid h-7 w-7 place-items-center rounded-full border border-gold bg-ink/70 text-xs font-semibold text-gold backdrop-blur">+</button>
        {active && (
          <div className="glass absolute left-9 top-1/2 w-52 -translate-y-1/2 rounded-2xl p-3 text-left">
            <p className="font-display text-base text-white">{h.title}</p>
            <p className="mt-1 text-xs text-silver/80">{h.text}</p>
          </div>
        )}
      </div>
    </Html>
  )
}

function Villa() {
  const [active, setActive] = useState(null)
  const toggle = (id) => setActive((a) => (a === id ? null : id))
  const water = useRef()
  useFrame(({ clock }) => { if (water.current) water.current.emissiveIntensity = 0.55 + Math.sin(clock.elapsedTime * 1.4) * 0.12 })
  return (
    <group>
      {/* plinth */}
      <Block pos={[0, 0.15, 0.4]} size={[10, 0.3, 7]} color="#161b27" rough={0.35} metal={0.5} />
      {/* ground floor + glazing */}
      <Block pos={[-1, 1.45, 0]} size={[6, 2.3, 3.6]} />
      <Window pos={[-1, 1.5, 1.81]} w={5.2} h={1.8} />
      {/* cantilevered upper floor */}
      <Block pos={[0.8, 3.5, -0.2]} size={[6.6, 1.8, 3.2]} color="#f1eee7" />
      <Window pos={[0.8, 3.5, 1.41]} w={5.6} h={1.3} />
      {/* gold canopy and fins */}
      <Block pos={[0.8, 4.52, -0.1]} size={[7.2, 0.14, 3.8]} color={GOLD} rough={0.25} metal={0.9} />
      {[-2.2, -0.2, 1.8, 3.8].map((x) => <Block key={x} pos={[x, 2.2, 2.0]} size={[0.08, 4.2, 0.08]} color={GOLD} rough={0.25} metal={0.9} />)}
      {/* pool */}
      <Block pos={[2.9, 0.33, 2.7]} size={[3.8, 0.08, 1.7]} color="#d9d5cb" />
      <mesh position={[2.9, 0.38, 2.7]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[3.4, 1.35]} />
        <meshStandardMaterial ref={water} color="#46bfdc" roughness={0.04} metalness={0.35} emissive="#0b5d78" emissiveIntensity={0.55} />
      </mesh>
      {/* garden */}
      <Tree pos={[-4.6, 0.3, 1.8]} s={1.25} /><Tree pos={[-4.2, 0.3, -1.6]} s={1} /><Tree pos={[4.9, 0.3, -1.4]} s={1.3} /><Tree pos={[5.1, 0.3, 1.4]} s={0.9} />
      {/* warm light from inside */}
      <pointLight position={[-1, 1.6, 1.2]} color="#ffc680" intensity={9} distance={7} />
      <pointLight position={[0.8, 3.5, 1.2]} color="#ffc680" intensity={6} distance={6} />
      {HOTSPOTS.map((h) => <Hotspot key={h.id} h={h} active={active === h.id} onToggle={toggle} />)}
    </group>
  )
}

function Stage() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[16, 64]} />
        <meshStandardMaterial color="#0c101a" roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0.4]}>
        <ringGeometry args={[8.2, 8.26, 96]} />
        <meshBasicMaterial color={GOLD} />
      </mesh>
    </>
  )
}

/** Camera glides in from a high wide angle, then OrbitControls takes over (drag to rotate). */
function Intro() {
  const t = useRef(0)
  const from = useRef(new THREE.Vector3(15, 9, 17)), to = useRef(new THREE.Vector3(9.5, 4.6, 11))
  useFrame(({ camera }, dt) => {
    if (t.current >= 1) return
    t.current = Math.min(1, t.current + dt / 3)
    const e = 1 - Math.pow(1 - t.current, 3)
    camera.position.lerpVectors(from.current, to.current, e)
  })
  return null
}

export default function Villa3D() {
  return (
    <Canvas shadows dpr={[1, 1.6]} camera={{ position: [15, 9, 17], fov: 36 }} gl={{ antialias: true, powerPreference: 'high-performance' }}
      aria-label="Interactive 3D villa. Drag to rotate, select the plus markers to explore.">
      <Suspense fallback={null}>
        <fog attach="fog" args={['#080B12', 22, 44]} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[8, 12, 7]} intensity={2.2} color="#ffe2b8" castShadow
          shadow-mapSize={[1024, 1024]} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12} shadow-bias={-0.0004} />
        <directionalLight position={[-8, 5, -6]} intensity={0.6} color="#7ea6ff" />
        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={2.5} position={[0, 6, 8]} scale={[16, 4, 1]} color="#fff2dc" />
          <Lightformer form="rect" intensity={1.2} position={[-10, 3, 0]} rotation-y={Math.PI / 2} scale={[10, 4, 1]} color="#9db8ff" />
          <Lightformer form="ring" intensity={1.5} position={[6, 8, -8]} scale={5} color={GOLD} />
        </Environment>
        <Stage />
        <Villa />
        <Intro />
        <OrbitControls target={[0, 1.9, 0.5]} enablePan={false} enableZoom={false} enableDamping dampingFactor={0.06}
          minPolarAngle={Math.PI / 3.4} maxPolarAngle={Math.PI / 2.08} autoRotate autoRotateSpeed={0.55} />
      </Suspense>
    </Canvas>
  )
}
