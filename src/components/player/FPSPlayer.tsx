import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '../../state/useGameStore';
import { soundManager } from '../../audio/SpatialAudioManager';

interface FPSPlayerProps {
  position?: [number, number, number];
}

export const FPSPlayer: React.FC<FPSPlayerProps> = ({ position = [0, 1.6, 12] }) => {
  const { camera, gl } = useThree();
  const playerPos = useRef<THREE.Vector3>(new THREE.Vector3(...position));
  const velocity = useRef<THREE.Vector3>(new THREE.Vector3());
  const rotation = useRef<{ yaw: number; pitch: number }>({ yaw: 0, pitch: 0 });

  const keysPressed = useRef<{ [key: string]: boolean }>({});
  const raycaster = useRef<THREE.Raycaster>(new THREE.Raycaster());

  const lanternOn = useGameStore((state) => state.lanternOn);
  const toggleLantern = useGameStore((state) => state.toggleLantern);
  const setActivePrompt = useGameStore((state) => state.setActivePrompt);
  const activeModal = useGameStore((state) => state.activeModal);
  const currentZone = useGameStore((state) => state.currentZone);

  // Synchronize initial camera location
  useEffect(() => {
    playerPos.current.set(...position);
    camera.position.copy(playerPos.current);
  }, [position, camera]);

  // Pointer Lock & Mouse Look
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (document.pointerLockElement !== gl.domElement) return;
      if (activeModal) return;

      const sensitivity = 0.0022;
      rotation.current.yaw -= e.movementX * sensitivity;
      rotation.current.pitch -= e.movementY * sensitivity;

      // Clamp pitch (-85deg to 85deg)
      rotation.current.pitch = Math.max(-Math.PI / 2 + 0.1, Math.min(Math.PI / 2 - 0.1, rotation.current.pitch));
    };

    const handleClick = () => {
      if (!activeModal && currentZone !== 'INVITATION') {
        gl.domElement.requestPointerLock();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.code] = true;

      if (e.code === 'KeyF') {
        toggleLantern();
        soundManager.playMagicChime();
      }

      if (e.code === 'KeyE') {
        // Dispatch E interact event to global window for interactables
        window.dispatchEvent(new CustomEvent('player-interact'));
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.code] = false;
    };

    document.addEventListener('mousemove', handleMouseMove);
    gl.domElement.addEventListener('click', handleClick);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      gl.domElement.removeEventListener('click', handleClick);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gl.domElement, activeModal, currentZone, toggleLantern]);

  // Movement & Frame Update Loop
  useFrame((_, delta) => {
    if (activeModal || currentZone === 'INVITATION') return;

    // Apply Rotation to Camera
    const euler = new THREE.Euler(rotation.current.pitch, rotation.current.yaw, 0, 'YXZ');
    camera.quaternion.setFromEuler(euler);

    // Movement Vectors
    const speed = keysPressed.current['ShiftLeft'] || keysPressed.current['ShiftRight'] ? 6.5 : 3.8;
    const moveVector = new THREE.Vector3(0, 0, 0);

    if (keysPressed.current['KeyW'] || keysPressed.current['ArrowUp']) moveVector.z -= 1;
    if (keysPressed.current['KeyS'] || keysPressed.current['ArrowDown']) moveVector.z += 1;
    if (keysPressed.current['KeyA'] || keysPressed.current['ArrowLeft']) moveVector.x -= 1;
    if (keysPressed.current['KeyD'] || keysPressed.current['ArrowRight']) moveVector.x += 1;

    moveVector.normalize();
    moveVector.applyEuler(new THREE.Euler(0, rotation.current.yaw, 0));

    // Smooth Velocity Interpolation
    velocity.current.x = THREE.MathUtils.lerp(velocity.current.x, moveVector.x * speed, delta * 10);
    velocity.current.z = THREE.MathUtils.lerp(velocity.current.z, moveVector.z * speed, delta * 10);

    // Simple Jump & Gravity
    if (keysPressed.current['Space'] && playerPos.current.y <= 1.65) {
      velocity.current.y = 5.0;
    }

    velocity.current.y -= 12.0 * delta; // Gravity
    playerPos.current.addScaledVector(velocity.current, delta);

    // Floor Boundary Collision Clamp
    if (playerPos.current.y < 1.6) {
      playerPos.current.y = 1.6;
      velocity.current.y = 0;
    }

    // World Bounds Clamping (keeps player inside castle grounds)
    playerPos.current.x = THREE.MathUtils.clamp(playerPos.current.x, -45, 45);
    playerPos.current.z = THREE.MathUtils.clamp(playerPos.current.z, -60, 60);

    camera.position.copy(playerPos.current);

    // Raycast forward from camera center to detect interactive objects
    raycaster.current.setFromCamera(new THREE.Vector2(0, 0), camera);
    const scene = camera.parent;
    if (scene) {
      const intersects = raycaster.current.intersectObjects(scene.children, true);
      let foundInteractable = false;

      for (const hit of intersects) {
        if (hit.distance < 4.0 && hit.object.userData?.isInteractable) {
          setActivePrompt(hit.object.userData.prompt || 'Press E to Interact');
          foundInteractable = true;
          break;
        }
      }

      if (!foundInteractable) {
        setActivePrompt(null);
      }
    }
  });

  return (
    <group>
      {/* Player Lantern Light */}
      {lanternOn && (
        <group position={[camera.position.x, camera.position.y - 0.2, camera.position.z]}>
          <pointLight color="#ffaa44" intensity={2.5} distance={14} decay={1.5} />
          <spotLight
            color="#ffe099"
            intensity={3.0}
            distance={20}
            angle={Math.PI / 4}
            penumbra={0.6}
            decay={1.2}
          />
        </group>
      )}
    </group>
  );
};
