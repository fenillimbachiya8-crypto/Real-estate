import { Suspense, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Lightformer } from '@react-three/drei'

/** Procedural massing model: floors scale with bedrooms, footprint with area. Drag to rotate. */
function Model({ bedrooms, area }) {
  const floors = Math.min(4, Math.max(1, Math.ceil(bedrooms / 2)))
  const w = useMemo(() => Math.min(6.5, Math.max(3.4, Math.sqrt(area) / 14)), [area])
  return (
    <group position={[0, 0, 0]}>
      <mesh position={[0, 0.1, 0]} receiveShadow><boxGeometry args={[w + 2.4, 0.2, 5.6]} /><meshStandardMaterial color="#161b27" roughness={0.3} metalness={0.6} /></mesh>
      {Array.from({ length: floors }).map((_, i) => (
        <group key={i} position={[(i % 2 ? 0.45 : -0.3), 0.2 + i * 1.25 + 0.6, 0]}>
          <mesh castShadow receiveShadow><boxGeometry args={[w - i * 0.15, 1.1, 3.4]} /><meshStandardMaterial color="#ece8df" roughness={0.5} /></mesh>
          <mesh position={[0, 0, 1.71]}><planeGeometry args={[w - 0.8 - i * 0.15, 0.7]} /><meshStandardMaterial color="#ffd9a0" emissive="#ffb866" emissiveIntensity={0.8} /></mesh>
          <mesh position={[0, 0, 1.74]}><planeGeometry args={[w - 0.8 - i * 0.15, 0.7]} /><meshPhysicalMaterial color="#8fb0c6" transparent opacity={0.35} roughness={0.05} clearcoat={1} /></mesh>
          <mesh position={[0, 0.62, 0]} castShadow><boxGeometry args={[w + 0.4 - i * 0.15, 0.1, 3.8]} /><meshStandardMaterial color="#D6B77A" metalness={0.9} roughness={0.25} /></mesh>
        </group>
      ))}
      <mesh position={[w / 2 + 0.2, 0.24, 2]}><boxGeometry args={[2, 0.05, 1.1]} /><meshStandardMaterial color="#46bfdc" emissive="#0b5d78" emissiveIntensity={0.6} roughness={0.05} /></mesh>
    </group>
  )
}

export default function PropertyViewer3D({ bedrooms = 3, area = 3000 }) {
  return (
    <Canvas shadows dpr={[1, 1.5]} camera={{ position: [8, 5, 9], fov: 34 }} aria-label="Interactive 3D massing model of the property. Drag to rotate.">
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[6, 10, 6]} intensity={2} color="#ffe2b8" castShadow shadow-mapSize={[1024, 1024]} />
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={2} position={[0, 5, 6]} scale={[12, 3, 1]} color="#fff2dc" />
          <Lightformer form="rect" intensity={1} position={[-8, 2, 0]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} color="#9db8ff" />
        </Environment>
        <Model bedrooms={bedrooms} area={area} />
        <OrbitControls target={[0, 1.4, 0]} enablePan={false} enableZoom={false} enableDamping autoRotate autoRotateSpeed={0.9} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 2.1} />
      </Suspense>
    </Canvas>
  )
}
