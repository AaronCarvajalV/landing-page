/**
 * ============================================================================
 * MOTOR GRÁFICO 3D VANILLA (THREE.JS 3D MASTER / MODERN WEB GUIDANCE)
 * ============================================================================
 * Componente tridimensional ambientado estratégicamente DESDE LA GALERÍA EN ADELANTE.
 * - Aparece con transición de opacidad ultra-suave en cuanto entras al componente GALLERY.
 * - Se mantiene visible flotando de fondo en todo el recorrido (Galería + Dedicatoria de cumpleaños).
 * - Colorimetría sincronizada con la web (#8a8f98 y #ff6400) y minimalismo arquitectónico.
 * ============================================================================
 */
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById('bg-3d');
  if (!canvas || typeof THREE === 'undefined') {
    console.warn("Canvas 3D o librería Three.js no disponibles.");
    return;
  }

  // 1. ESCENA Y LIENZO (Fondo transparente que se proyecta sobre el body #0e1013)
  const scene = new THREE.Scene();

  // 2. CÁMARA PERSPECTIVA (Enmarcando el Cubo con elegancia en el centro del viewport)
  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 0, 7.8);

  // 3. RENDERIZADOR WEBGL OPTIMIZADO PARA ALTO RENDIMIENTO (60 FPS)
  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // 4. GEOMETRÍA DEL CUBO ARQUITECTÓNICO DE PARTÍCULAS (Balanceado y Minimalista)
  const particleCount = 3200; // Cantidad equilibrada, sin ruido visual ni exceso cromático
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  const cubeSize = 4.5;
  const halfSize = cubeSize / 2;

  // Colorimetría sincronizada al 100% con las variables oficiales :root
  const colorPrimary = new THREE.Color('#8a8f98');   // Gris Metálico (--text-muted)
  const colorSecondary = new THREE.Color('#242930'); // Pizarra Antracita Oscuro (se funde en #0e1013)
  const colorAccent = new THREE.Color('#ff6400');    // Naranja Eléctrico Editorial (--accent)

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    let x, y, z;

    if (i < particleCount * 0.85) {
      // 85% de partículas sobre las caras y aristas para definir una geometría de Cubo inconfundible
      const face = Math.floor(Math.random() * 6);
      const u = (Math.random() - 0.5) * cubeSize;
      const v = (Math.random() - 0.5) * cubeSize;
      const offset = (Math.random() - 0.5) * 0.05;

      switch (face) {
        case 0: x = halfSize + offset; y = u; z = v; break;
        case 1: x = -halfSize + offset; y = u; z = v; break;
        case 2: x = u; y = halfSize + offset; z = v; break;
        case 3: x = u; y = -halfSize + offset; z = v; break;
        case 4: x = u; y = v; z = halfSize + offset; break;
        case 5: x = u; y = v; z = -halfSize + offset; break;
      }
    } else {
      // 15% flotando serenamente en el núcleo interior
      x = (Math.random() - 0.5) * cubeSize * 0.8;
      y = (Math.random() - 0.5) * cubeSize * 0.8;
      z = (Math.random() - 0.5) * cubeSize * 0.8;
    }

    positions[i3]     = x;
    positions[i3 + 1] = y;
    positions[i3 + 2] = z;

    // Gradiente lumínico integrado al entorno oscuro de la web
    const distanceToCenter = Math.sqrt(x*x + y*y + z*z) / (Math.sqrt(3) * halfSize);
    let particleColor = new THREE.Color().lerpColors(colorSecondary, colorPrimary, Math.min(1, distanceToCenter * 1.35));
    
    // Acentos en naranja eléctrico editorial (2.5% de los vértices externos)
    if (Math.random() < 0.025 && distanceToCenter > 0.68) {
      particleColor = colorAccent;
    }

    colors[i3]     = particleColor.r;
    colors[i3 + 1] = particleColor.g;
    colors[i3 + 2] = particleColor.b;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  // MATERIAL SUTIL, OPACO Y ELEGANTE (Mezcla normal mate sin cegar al espectador)
  const material = new THREE.PointsMaterial({
    size: 0.07,
    vertexColors: true,
    transparent: true,
    opacity: 0.48, // Opacidad calibrada para un fondo artístico exquisito
    sizeAttenuation: true,
    blending: THREE.NormalBlending,
    depthWrite: false
  });

  const particleCube = new THREE.Points(geometry, material);

  const cubeGroup = new THREE.Group();
  cubeGroup.add(particleCube);
  
  // Cubo interior hiperdimensional contrarrotante
  const innerCube = particleCube.clone();
  innerCube.scale.set(0.52, 0.52, 0.52);
  innerCube.rotation.set(Math.PI / 4, Math.PI / 4, 0);
  cubeGroup.add(innerCube);

  scene.add(cubeGroup);

  // 5. SISTEMA DE APARICIÓN INTELIGENTE (ACTIVO SOLO DESDE GALLERY EN ADELANTE)
  const gallerySection = document.getElementById('galeria-collage');
  
  function checkScrollVisibility() {
    if (!gallerySection) return;
    const rect = gallerySection.getBoundingClientRect();
    // Se activa con suavidad en cuanto la parte superior de GALLERY se acerca o ingresa al viewport
    // o si el usuario ya bajó más allá de la galería
    const triggerOffset = window.innerHeight * 0.75;
    
    if (rect.top <= triggerOffset || window.scrollY >= (gallerySection.offsetTop - 300)) {
      canvas.classList.add('is-visible');
    } else {
      canvas.classList.remove('is-visible');
    }
  }

  window.addEventListener('scroll', checkScrollVisibility, { passive: true });
  checkScrollVisibility(); // Verificar posición en la carga inicial

  // 6. INTERACCIÓN MAGNÉTICA CON EL MOUSE & SCROLL (Lerp inercial de alta suavidad)
  let mouseX = 0;
  let mouseY = 0;
  let targetRotationX = 0;
  let targetRotationY = 0;
  let windowHalfX = window.innerWidth / 2;
  let windowHalfY = window.innerHeight / 2;

  window.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - windowHalfX) * 0.0018;
    mouseY = (event.clientY - windowHalfY) * 0.0018;
  }, { passive: true });

  let scrollProgress = 0;
  window.addEventListener('scroll', () => {
    const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress = (window.scrollY || window.pageYOffset) / (scrollTotal || 1);
  }, { passive: true });

  // 7. REDIMENSIÓN AUTOMÁTICA
  window.addEventListener('resize', () => {
    windowHalfX = window.innerWidth / 2;
    windowHalfY = window.innerHeight / 2;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    checkScrollVisibility();
  }, { passive: true });

  // 8. BUCLE DE ANIMACIÓN (60/120 FPS)
  const clock = new THREE.Clock();
  
  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    particleCube.rotation.y = elapsed * 0.1;
    particleCube.rotation.x = Math.sin(elapsed * 0.12) * 0.12;
    
    innerCube.rotation.y = -elapsed * 0.16;
    innerCube.rotation.z = elapsed * 0.12;

    targetRotationY += (mouseX - targetRotationY) * 0.05;
    targetRotationX += (mouseY - targetRotationX) * 0.05;

    cubeGroup.rotation.y = targetRotationY * 2.4;
    cubeGroup.rotation.x = targetRotationX * 2.4;
    
    cubeGroup.position.y = -(scrollProgress * 1.5);
    cubeGroup.rotation.z = scrollProgress * Math.PI * 0.4;

    renderer.render(scene, camera);
  }

  animate();
});
