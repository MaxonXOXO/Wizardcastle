import * as THREE from 'three';

// Custom Canvas Texture Generator for Stained Glass
export function createStainedGlassTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Background dark gothic blue
  ctx.fillStyle = '#0b132b';
  ctx.fillRect(0, 0, 512, 512);

  // Geometric rosette pattern
  const colors = ['#e63946', '#f1faee', '#a8dadc', '#457b9d', '#1d3557', '#ffb703', '#fb8500'];
  const centerX = 256;
  const centerY = 256;

  for (let r = 200; r > 20; r -= 30) {
    const numPetals = Math.floor(r / 10);
    for (let i = 0; i < numPetals; i++) {
      const angle = (i * 2 * Math.PI) / numPetals;
      const x = centerX + Math.cos(angle) * r;
      const y = centerY + Math.sin(angle) * r;
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, 2 * Math.PI);
      ctx.fillStyle = colors[(i + Math.floor(r / 30)) % colors.length];
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#000';
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

// Wood grain canvas texture
export function createWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#3a2312';
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = '#2b180a';
  for (let i = 0; i < 20; i++) {
    ctx.fillRect(0, i * 14, 256, 4 + Math.sin(i) * 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// Starry canvas texture
export function createStarfieldTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#03071e';
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 300; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = Math.random() * 1.5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return new THREE.CanvasTexture(canvas);
}
