'use client';

import React, { Suspense, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useThree, ThreeEvent } from '@react-three/fiber';
import {
  OrbitControls,
  Html,
  useGLTF,
} from '@react-three/drei';

interface Viewer3DProps {
  modelPath?: string; // optional override, default below
}

interface DraggableSpecsProps {
  modelPath: string;
  onDragStart?: () => void;
  onDragEnd?: () => void;
}

// Simple loader while GLTF is loading
function CanvasLoader() {
  return (
    <Html center>
      <div className="px-3 py-1 rounded-full bg-white/80 text-xs text-slate-700 shadow">
        Loading 3D specs…
      </div>
    </Html>
  );
}

// Draggable specs model
function DraggableSpecs({ modelPath, onDragStart, onDragEnd }: DraggableSpecsProps) {
  const group = useRef<THREE.Group>(null!);
  const { scene } = useGLTF(modelPath) as any;
  const { camera, gl } = useThree();

  // plane used for drag movement
  const dragPlane = useRef(new THREE.Plane());
  const intersectionPoint = useRef(new THREE.Vector3());
  const offset = useRef(new THREE.Vector3());
  const [dragging, setDragging] = useState(false);

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setDragging(true);
    onDragStart?.();
    gl.domElement.style.cursor = 'grabbing';

    // plane perpendicular to camera through current model position
    dragPlane.current.setFromNormalAndCoplanarPoint(
      camera.getWorldDirection(dragPlane.current.normal),
      group.current.position,
    );

    // where the mouse ray hits that plane
    e.ray.intersectPlane(dragPlane.current, intersectionPoint.current);

    // store offset between hit point and model position
    offset.current.copy(intersectionPoint.current).sub(group.current.position);
  };

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (!dragging) return;
    e.stopPropagation();

    const hitPoint = e.ray.intersectPlane(dragPlane.current, intersectionPoint.current);
    if (!hitPoint) return;

    // move model so it follows the cursor on the plane
    group.current.position.copy(hitPoint.sub(offset.current));
  };

  const endDrag = (e: ThreeEvent<PointerEvent>) => {
    if (!dragging) return;
    e.stopPropagation();
    setDragging(false);
    onDragEnd?.();
    gl.domElement.style.cursor = 'grab';
  };

  return (
    <group
      ref={group}
      position={[0, -0.2, 0]}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerOut={endDrag}
    >
      <primitive object={scene} scale={1.3} castShadow receiveShadow />
    </group>
  );
}

// Preload your model (path relative to public/)
useGLTF.preload('/models/specs/scene.gltf');

export default function Viewer3D({
  modelPath = '/models/specs/scene.gltf',
}: Viewer3DProps) {
  const [autoRotate, setAutoRotate] = useState(true);
  const [bgColor, setBgColor] = useState('#f5f7fb');
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div className="w-full">
      <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
        <Canvas
          shadows
          camera={{ position: [0, 0.6, 2.4], fov: 40 }}
          style={{ background: bgColor }}
        >
          <Suspense fallback={<CanvasLoader />}>
            <ambientLight intensity={0.6} />
            <directionalLight
              position={[5, 5, 5]}
              intensity={1.1}
              castShadow
              shadow-mapSize-width={2048}
              shadow-mapSize-height={2048}
            />

            {/* disable camera controls while dragging */}
            <OrbitControls
              enablePan
              enableZoom
              enableRotate
              autoRotate={autoRotate}
              autoRotateSpeed={0.6}
              enabled={!isDragging}
            />

            <DraggableSpecs
              modelPath={modelPath}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={() => setIsDragging(false)}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* simple controls below the canvas */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600"
            checked={autoRotate}
            onChange={(e) => setAutoRotate(e.target.checked)}
          />
          <span>Auto‑rotate</span>
        </label>

        <div className="flex items-center gap-2">
          <span className="text-[11px] uppercase tracking-wide text-slate-400">
            Background
          </span>
          <button
            type="button"
            onClick={() => setBgColor('#f5f7fb')}
            className="h-5 w-5 rounded-full border border-slate-300 bg-white"
          />
          <button
            type="button"
            onClick={() => setBgColor('#050816')}
            className="h-5 w-5 rounded-full border border-slate-700 bg-slate-900"
          />
          <button
            type="button"
            onClick={() => setBgColor('#0A6CF1')}
            className="h-5 w-5 rounded-full border border-blue-500 bg-[#0A6CF1]"
          />
        </div>
      </div>
    </div>
  );
}