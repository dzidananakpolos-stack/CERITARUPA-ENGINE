import * as THREE from 'three';

const container = document.getElementById('scene-container');
const playButton = document.getElementById('playButton');

const scene = new THREE.Scene();
scene.background = new THREE.Color('#b8d8ed');
scene.fog = new THREE.Fog('#b8d8ed', 15, 45);

const camera = new THREE.PerspectiveCamera(
  45,
  1,
  0.1,
  100
);

camera.position.set(7, 5, 9);
camera.lookAt(0, 1, 0);

const renderer = new THREE.WebGLRenderer({
  antialias: true
});

renderer.setPixelRatio(
  Math.min(window.devicePixelRatio, 2)
);

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

container.appendChild(renderer.domElement);

// LIGHTING
scene.add(new THREE.HemisphereLight(
  0xffffff, 0x647b54, 2
));

const sunlight = new THREE.DirectionalLight(
  0xffffff, 3
);

sunlight.position.set(5, 10, 6);
sunlight.castShadow = true;
scene.add(sunlight);

// GROUND
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 40),
  new THREE.MeshStandardMaterial({
    color: '#83ad72'
  })
);

ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// ROAD
const road = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 4),
  new THREE.MeshStandardMaterial({
    color: '#777777'
  })
);

road.rotation.x = -Math.PI / 2;
road.position.set(0, 0.015, -4);
scene.add(road);

// HOUSE
function createHouse(x, z, color) {
  const house = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(3, 2.5, 2.5),
    new THREE.MeshStandardMaterial({ color })
  );

  body.position.y = 1.25;
  body.castShadow = true;
  house.add(body);

  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(2.4, 1.5, 4),
    new THREE.MeshStandardMaterial({
      color: '#963f32'
    })
  );

  roof.position.y = 3.2;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  house.add(roof);

  house.position.set(x, 0, z);
  scene.add(house);
}

createHouse(-5, -7, '#f0d3a0');
createHouse(5, -8, '#e6b88b');

// TREE
function createTree(x, z) {
  const tree = new THREE.Group();

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.3, 2),
    new THREE.MeshStandardMaterial({
      color: '#79502e'
    })
  );

  trunk.position.y = 1;
  tree.add(trunk);

  const leaves = new THREE.Mesh(
    new THREE.SphereGeometry(1.2, 16, 16),
    new THREE.MeshStandardMaterial({
      color: '#39834b'
    })
  );

  leaves.position.y = 2.6;
  tree.add(leaves);

  tree.position.set(x, 0, z);
  scene.add(tree);
}

createTree(-7, -2);
createTree(7, -1);

// CHARACTER PLACEHOLDER
const character = new THREE.Group();

const skin = new THREE.MeshStandardMaterial({
  color: '#f1c49c'
});

const shirt = new THREE.MeshStandardMaterial({
  color: '#2778c5'
});

const body = new THREE.Mesh(
  new THREE.CapsuleGeometry(0.42, 0.65, 4, 8),
  shirt
);

body.position.y = 1.05;
character.add(body);

const head = new THREE.Mesh(
  new THREE.SphereGeometry(0.48, 24, 24),
  skin
);

head.position.y = 2;
character.add(head);

// EYES
const eyeMaterial = new THREE.MeshBasicMaterial({
  color: '#222222'
});

for (const x of [-0.17, 0.17]) {
  const eye = new THREE.Mesh(
    new THREE.SphereGeometry(0.045, 12, 12),
    eyeMaterial
  );

  eye.position.set(x, 2.05, 0.42);
  character.add(eye);
}

character.position.set(0, 0, 0);
scene.add(character);

// ANIMATION
let playing = true;
let clock = new THREE.Clock();

playButton.addEventListener('click', () => {
  playing = !playing;
  playButton.textContent = playing
    ? 'PAUSE ANIMATION'
    : 'PLAY ANIMATION';
});

function resize() {
  const width = container.clientWidth;
  const height = container.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
}

window.addEventListener('resize', resize);
resize();

function animate() {
  requestAnimationFrame(animate);

  const time = clock.getElapsedTime();

  if (playing) {
    character.position.y =
      Math.abs(Math.sin(time * 3)) * 0.12;

    character.rotation.y =
      Math.sin(time * 0.7) * 0.15;

    camera.position.x =
      7 + Math.sin(time * 0.2) * 0.7;

    camera.lookAt(0, 1, 0);
  }

  renderer.render(scene, camera);
}

animate();

document.getElementById('loading').style.display = 'none';
