'use client'

import { Suspense, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  MeshReflectorMaterial,
  RoundedBox,
} from '@react-three/drei'
import * as THREE from 'three'
import { useThemeStore } from '@/store/themeStore'

/* ── hooks ──────────────────────────────────────────────────────── */

const prefersReducedMotionSubscribe = (onChange: () => void) => {
  const m = window.matchMedia('(prefers-reduced-motion: reduce)')
  m.addEventListener('change', onChange)
  return () => m.removeEventListener('change', onChange)
}
const prefersReducedMotionGet = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const prefersReducedMotionGetServer = () => false
function usePrefersReducedMotion() {
  return useSyncExternalStore(prefersReducedMotionSubscribe, prefersReducedMotionGet, prefersReducedMotionGetServer)
}

const subscribeNoop = () => () => {}
const getTrue = () => true
const getFalse = () => false
function useIsClient() {
  return useSyncExternalStore(subscribeNoop, getTrue, getFalse)
}

const mobileSubscribe = (onChange: () => void) => {
  const m = window.matchMedia('(max-width: 768px)')
  m.addEventListener('change', onChange)
  return () => m.removeEventListener('change', onChange)
}
const mobileGet = () => window.matchMedia('(max-width: 768px)').matches
const mobileGetServer = () => false
function useIsMobile() {
  return useSyncExternalStore(mobileSubscribe, mobileGet, mobileGetServer)
}

/* ── global cursor tracker ──────────────────────────────────────── */
/* The canvas wrapper has pointer-events-none so buttons stay clickable.
   We track the cursor on window instead and feed it to the 3D scene.  */

const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
let pointerListening = false

function ensurePointerListener() {
  if (pointerListening || typeof window === 'undefined') return
  pointerListening = true
  window.addEventListener('pointermove', (e) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1
    pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1)
  }, { passive: true })
}

function CameraParallax() {
  const { camera } = useThree()
  const reduced = usePrefersReducedMotion()
  useFrame(() => {
    if (reduced) return
    const targetX = pointer.x * 0.55
    const targetY = 2.4 + pointer.y * 0.35
    camera.position.x += (targetX - camera.position.x) * 0.04
    camera.position.y += (targetY - camera.position.y) * 0.04
    camera.lookAt(0, -0.1, 0)
  })
  return null
}

/* ── 3D mouse — turns to follow the cursor ──────────────────────── */

function Mouse({ isDark }: { isDark: boolean }) {
  const group = useRef<THREE.Group>(null)
  const rgbMat = useRef<THREE.MeshStandardMaterial>(null)
  const wheelMat = useRef<THREE.MeshStandardMaterial>(null)
  const rgbLight = useRef<THREE.PointLight>(null)
  const reduced = usePrefersReducedMotion()

  const tube = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.35, 0.22, 0),
      new THREE.Vector3(2.0, 0.14, 0.12),
      new THREE.Vector3(2.6, 0.06, -0.08),
      new THREE.Vector3(3.2, 0.2, 0.18),
      new THREE.Vector3(3.9, 0.1, 0),
    ])
    return new THREE.TubeGeometry(curve, 80, 0.035, 12, false)
  }, [])

  useFrame((state) => {
    if (reduced) return
    const t = state.clock.elapsedTime

    // smooth the global pointer
    pointer.x += (pointer.tx - pointer.x) * 0.06
    pointer.y += (pointer.ty - pointer.y) * 0.06

    if (group.current) {
      // Cursor-following — mouse turns and tilts toward the cursor
      const targetY = pointer.x * 1.1
      const targetX = -pointer.y * 0.5
      const targetZ = pointer.x * 0.15

      group.current.rotation.y += (targetY - group.current.rotation.y) * 0.08
      group.current.rotation.x += (targetX - group.current.rotation.x) * 0.06
      group.current.rotation.z += (targetZ - group.current.rotation.z) * 0.04

      // idle drift (adds life when cursor is centered)
      group.current.position.x = Math.sin(t * 0.35) * 0.05
      group.current.position.y = Math.sin(t * 0.45) * 0.035
    }

    // RGB underglow pulse
    if (rgbMat.current) {
      rgbMat.current.emissiveIntensity = 2.4 + Math.sin(t * 2.4) * 0.9
    }
    // scroll wheel ring pulse (offset phase)
    if (wheelMat.current) {
      wheelMat.current.emissiveIntensity = 3 + Math.sin(t * 2.4 + 1.6) * 1.2
    }
    // point light follows the pulse
    if (rgbLight.current) {
      rgbLight.current.intensity = 5 + Math.sin(t * 2.4) * 2
    }
  })

  const shellColor = isDark ? '#0b0b0e' : '#e4e4ea'
  const shellRough = isDark ? 0.26 : 0.38
  const accentColor = isDark ? '#0b0b0e' : '#c8c8d0'
  const cableColor = isDark ? '#0a0a0c' : '#b8b8c2'
  const baseColor = isDark ? '#000000' : '#d0d0d8'

  const shell = (
    <meshPhysicalMaterial
      color={shellColor}
      roughness={shellRough}
      metalness={isDark ? 0.12 : 0.06}
      clearcoat={1}
      clearcoatRoughness={0.18}
      envMapIntensity={isDark ? 1.2 : 1.6}
    />
  )

  return (
    <group ref={group}>
      <Float
        speed={reduced ? 0 : 1.2}
        rotationIntensity={reduced ? 0 : 0.08}
        floatIntensity={reduced ? 0 : 0.18}
        floatingRange={[-0.02, 0.02]}
      >
        {/* main body */}
        <mesh scale={[1.75, 0.72, 1.12]} rotation={[0, 0, -0.09]}>
          <sphereGeometry args={[0.6, 64, 48]} />
          {shell}
        </mesh>

        {/* nose */}
        <mesh scale={[0.95, 0.52, 0.92]} position={[0.58, -0.07, 0]}>
          <sphereGeometry args={[0.5, 48, 36]} />
          {shell}
        </mesh>

        {/* scroll wheel */}
        <mesh position={[0.66, 0.32, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.24, 32]} />
          <meshStandardMaterial color={isDark ? '#040405' : '#1a1a22'} roughness={0.92} metalness={0} />
        </mesh>
        {/* wheel glow ring */}
        <mesh position={[0.66, 0.32, 0.125]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.1, 0.016, 14, 36]} />
          <meshStandardMaterial ref={wheelMat} color="#ff2a23" emissive="#ff2a23" emissiveIntensity={3} roughness={0.45} />
        </mesh>

        {/* thumb buttons */}
        <RoundedBox args={[0.22, 0.05, 0.13]} radius={0.02} smoothness={4} position={[0.34, 0.2, 0.48]} rotation={[0, 0, -0.25]}>
          <meshStandardMaterial color={accentColor} roughness={0.55} />
        </RoundedBox>
        <RoundedBox args={[0.22, 0.05, 0.13]} radius={0.02} smoothness={4} position={[0.34, 0.11, 0.48]} rotation={[0, 0, -0.25]}>
          <meshStandardMaterial color={accentColor} roughness={0.55} />
        </RoundedBox>

        {/* RGB underglow strip */}
        <mesh position={[0.1, 0.015, 0]}>
          <boxGeometry args={[1.35, 0.015, 1.0]} />
          <meshStandardMaterial ref={rgbMat} color="#ff2a23" emissive="#ff2a23" emissiveIntensity={2.4} roughness={0.35} />
        </mesh>
        <pointLight ref={rgbLight} position={[0.2, 0.12, 0]} color="#ff2a23" intensity={5} distance={3.5} decay={2} />

        {/* base */}
        <mesh position={[0.2, -0.08, 0]}>
          <boxGeometry args={[1.6, 0.04, 0.92]} />
          <meshStandardMaterial color={baseColor} roughness={0.95} />
        </mesh>

        {/* cable */}
        <mesh geometry={tube}>
          <meshStandardMaterial color={cableColor} roughness={0.55} metalness={0.1} />
        </mesh>
      </Float>
    </group>
  )
}

/* ── reflective pad ─────────────────────────────────────────────── */

function Pad({ isDark, isMobile }: { isDark: boolean; isMobile: boolean }) {
  return (
    <RoundedBox args={[6.2, 0.14, 4.4]} radius={0.06} smoothness={4} position={[0, -0.07, 0]}>
      <MeshReflectorMaterial
        color={isDark ? '#2a0808' : '#e8dcdc'}
        roughness={isDark ? 0.62 : 0.4}
        metalness={isDark ? 0.18 : 0.1}
        blur={isMobile ? [200, 60] : [320, 90]}
        resolution={isMobile ? 512 : 1024}
        mixBlur={1.1}
        mixStrength={isDark ? 2.2 : 1.4}
        depthScale={0.5}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.3}
        envMapIntensity={isDark ? 0.9 : 1.2}
      />
    </RoundedBox>
  )
}

/* ── scene ──────────────────────────────────────────────────────── */

function Scene({ isDark, isMobile }: { isDark: boolean; isMobile: boolean }) {
  return (
    <>
      <ambientLight intensity={isDark ? 0.18 : 0.55} />
      <spotLight position={[3.5, 5, 3]} angle={0.55} penumbra={1} intensity={isDark ? 2.6 : 2.0} color="#fff5ee" />
      <directionalLight position={[-4, 3, -2]} intensity={isDark ? 0.5 : 0.8} color={isDark ? '#9bb2ff' : '#ffffff'} />

      <Suspense fallback={null}>
        <Environment resolution={isMobile ? 128 : 256} background={false}>
          {isDark ? (
            <>
              <Lightformer intensity={2.4} position={[0, 5, 3]} scale={[10, 5, 1]} color="#ffffff" />
              <Lightformer intensity={1.2} position={[-5, 3, -2]} scale={[5, 5, 1]} color="#ff7a5a" />
              <Lightformer intensity={1.0} position={[5, 3, -2]} scale={[5, 5, 1]} color="#aac8ff" />
              <Lightformer intensity={0.5} position={[0, -3, 1]} scale={[8, 3, 1]} color="#1a0000" />
            </>
          ) : (
            <>
              <Lightformer intensity={3.0} position={[0, 5, 3]} scale={[12, 6, 1]} color="#ffffff" />
              <Lightformer intensity={1.6} position={[-5, 3, -1]} scale={[6, 6, 1]} color="#ffe8e0" />
              <Lightformer intensity={1.4} position={[5, 3, -1]} scale={[6, 6, 1]} color="#f0f4ff" />
              <Lightformer intensity={0.8} position={[0, -2, 2]} scale={[8, 3, 1]} color="#fff0f0" />
            </>
          )}
        </Environment>
        <Mouse isDark={isDark} />
        <Pad isDark={isDark} isMobile={isMobile} />
      </Suspense>

      <ContactShadows
        position={[0, 0.005, 0]}
        opacity={isDark ? 0.75 : 0.25}
        scale={12}
        blur={2.8}
        far={4}
        resolution={isMobile ? 512 : 1024}
        color={isDark ? '#000000' : '#8a8a90'}
      />
      <CameraParallax />
    </>
  )
}

/* ── exported canvas ────────────────────────────────────────────── */

export function Hero3D() {
  const mounted = useIsClient()
  const isMobile = useIsMobile()
  const theme = useThemeStore((s) => s.theme)
  const [ready, setReady] = useState(false)
  const isDark = theme === 'dark'

  useEffect(() => {
    ensurePointerListener()
  }, [])

  if (!mounted) return null

  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 1.8]}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 2.4, 5.4], fov: isMobile ? 48 : 42 }}
      onCreated={() => setReady(true)}
      style={{
        width: '100%',
        height: '100%',
        background: 'transparent',
        opacity: ready ? 1 : 0,
        transition: 'opacity 0.8s ease',
      }}
    >
      <Scene isDark={isDark} isMobile={isMobile} />
    </Canvas>
  )
}
