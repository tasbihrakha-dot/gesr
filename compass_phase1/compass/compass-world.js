/* مشهد Three.js الأساسي: جزر عائمة وانتقال بالنقر */
(function () {
  "use strict";

  const host = document.getElementById("worldCanvas");
  if (!host || !window.THREE) {
    if (host) host.innerHTML = '<p class="loading">تعذر تحميل مشهد العالم. تأكدي من الاتصال بالإنترنت ثم أعيدي فتح الصفحة.</p>';
    return;
  }

  const islands = window.COMPASS_ISLANDS || [];
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x151936, 0.025);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(12, 13, 18);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xc9dcff, 0x272044, 2.0));
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
  keyLight.position.set(7, 13, 8);
  keyLight.castShadow = true;
  scene.add(keyLight);

  const world = new THREE.Group();
  scene.add(world);
  const islandObjects = [];
  const clickable = [];

  // نجوم بعيدة في الخلفية
  const starGeometry = new THREE.BufferGeometry();
  const starPositions = [];
  for (let i = 0; i < 420; i++) {
    starPositions.push((Math.random() - .5) * 55, Math.random() * 24 - 2, (Math.random() - .5) * 55);
  }
  starGeometry.setAttribute("position", new THREE.Float32BufferAttribute(starPositions, 3));
  const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0xb9c7ff, size: .055, transparent: true, opacity: .75 }));
  scene.add(stars);

  // سحب خفيفة
  const cloudMaterial = new THREE.MeshBasicMaterial({ color: 0x8b9bd0, transparent: true, opacity: .10 });
  for (let i = 0; i < 13; i++) {
    const cloud = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), cloudMaterial);
    cloud.scale.set(2.2 + Math.random(), .28, 1.1 + Math.random());
    cloud.position.set((Math.random() - .5) * 28, -1.7 + Math.random() * 2, (Math.random() - .5) * 24);
    world.add(cloud);
  }

  const groundGlow = new THREE.Mesh(
    new THREE.CircleGeometry(12, 64),
    new THREE.MeshBasicMaterial({ color: 0x312b70, transparent: true, opacity: .18 })
  );
  groundGlow.rotation.x = -Math.PI / 2;
  groundGlow.position.y = -3.8;
  world.add(groundGlow);

  islands.forEach((data, index) => {
    const group = new THREE.Group();
    group.position.set(data.position[0], data.position[1], data.position[2]);
    group.userData.islandId = data.id;

    const color = new THREE.Color(data.color);
    const topMaterial = new THREE.MeshStandardMaterial({ color: data.unlocked ? color : 0x454b70, roughness: .82, metalness: .08 });
    const rockMaterial = new THREE.MeshStandardMaterial({ color: data.unlocked ? 0x34365e : 0x252943, roughness: 1 });
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.35, .48, 7), topMaterial);
    top.position.y = 0;
    top.castShadow = true; top.receiveShadow = true;
    group.add(top);

    const rock = new THREE.Mesh(new THREE.ConeGeometry(1.45, 1.8, 7), rockMaterial);
    rock.position.y = -1.05;
    rock.rotation.y = .2;
    rock.castShadow = true;
    group.add(rock);

    const platform = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, .045, 8, 48),
      new THREE.MeshBasicMaterial({ color: data.unlocked ? data.color : 0x626984, transparent: true, opacity: .85 })
    );
    platform.rotation.x = Math.PI / 2;
    platform.position.y = .27;
    group.add(platform);

    // مبانٍ/بلورات زخرفية بسيطة
    for (let j = 0; j < 3; j++) {
      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(.22 + j * .045),
        new THREE.MeshStandardMaterial({ color: data.unlocked ? data.color : 0x6b718c, emissive: data.unlocked ? data.color : 0x252943, emissiveIntensity: .45, metalness: .25, roughness: .25 })
      );
      crystal.position.set((j - 1) * .58, .48 + (j % 2) * .12, .12);
      crystal.rotation.y = j * .8;
      crystal.castShadow = true;
      group.add(crystal);
    }

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(1.95, .018, 6, 64),
      new THREE.MeshBasicMaterial({ color: data.unlocked ? data.color : 0x5c6484, transparent: true, opacity: .65 })
    );
    halo.rotation.x = Math.PI / 2;
    halo.position.y = -.12;
    group.add(halo);

    group.userData = { islandId: data.id, baseY: data.position[1], unlocked: data.unlocked, index };
    world.add(group);
    islandObjects.push(group);
    clickable.push(top, platform, ...group.children.filter(child => child.geometry && child.geometry.type === "OctahedronGeometry"));
  });

  // جسور الطاقة بين الجزر - تظهر باهتة حتى تفتح المنطقة
  const bridgePairs = [[0,1],[0,2],[0,3],[0,4],[1,5],[2,5],[3,5],[4,5]];
  bridgePairs.forEach(pair => {
    const a = islands[pair[0]].position;
    const b = islands[pair[1]].position;
    const points = [
      new THREE.Vector3(a[0], a[1] - .1, a[2]),
      new THREE.Vector3((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + .45, (a[2] + b[2]) / 2),
      new THREE.Vector3(b[0], b[1] - .1, b[2])
    ];
    const curve = new THREE.QuadraticBezierCurve3(points[0], points[1], points[2]);
    const geometry = new THREE.TubeGeometry(curve, 24, .045, 6, false);
    const material = new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: .16 });
    const bridge = new THREE.Mesh(geometry, material);
    bridge.userData = { pair };
    world.add(bridge);
  });

  // روبوت مرافق صغير
  const robot = new THREE.Group();
  const robotBody = new THREE.Mesh(new THREE.SphereGeometry(.32, 18, 14), new THREE.MeshStandardMaterial({ color: 0xe9f4ff, metalness: .25, roughness: .28 }));
  robotBody.scale.set(1, 1.12, .85);
  robot.add(robotBody);
  const visor = new THREE.Mesh(new THREE.SphereGeometry(.22, 16, 12), new THREE.MeshBasicMaterial({ color: 0x102c52 }));
  visor.scale.set(1.2, .55, .3); visor.position.set(0, .06, .27); robot.add(visor);
  const eyeMaterial = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });
  [-.09, .09].forEach(x => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(.035, 10, 8), eyeMaterial);
    eye.position.set(x, .07, .36); robot.add(eye);
  });
  const robotGlow = new THREE.PointLight(0x8b5cf6, 1.2, 3);
  robotGlow.position.y = -.15; robot.add(robotGlow);
  robot.position.set(0, 1.1, 1.6);
  world.add(robot);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let selectedCallback = null;
  let targetCamera = null;
  let targetLook = new THREE.Vector3(0, 0, 0);
  let travelling = false;
  let activeIsland = null;

  function resize() {
    const width = host.clientWidth || 800;
    const height = host.clientHeight || 500;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }
  window.addEventListener("resize", resize);
  resize();

  function focusIsland(id, callback) {
    const item = islands.find(entry => entry.id === id);
    const object = islandObjects.find(entry => entry.userData.islandId === id);
    if (!item || !object) return;
    if (!item.unlocked) {
      if (callback) callback(item, false);
      return;
    }
    activeIsland = id;
    const p = object.position;
    targetCamera = new THREE.Vector3(p.x + 5.2, p.y + 5.0, p.z + 6.2);
    targetLook = new THREE.Vector3(p.x, p.y, p.z);
    travelling = true;
    if (callback) callback(item, true);
  }

  function returnToMap() {
    targetCamera = new THREE.Vector3(12, 13, 18);
    targetLook = new THREE.Vector3(0, 0, 0);
    travelling = true;
    activeIsland = null;
  }

  renderer.domElement.addEventListener("pointerdown", event => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(clickable, false);
    if (!hits.length) return;
    let node = hits[0].object;
    while (node && !node.userData.islandId) node = node.parent;
    if (node && selectedCallback) selectedCallback(node.userData.islandId);
  });

  function animate() {
    requestAnimationFrame(animate);
    const time = performance.now() * .001;
    islandObjects.forEach((obj, index) => {
      obj.position.y = obj.userData.baseY + Math.sin(time * 1.1 + index) * .10;
      obj.rotation.y = Math.sin(time * .25 + index) * .025;
    });
    robot.position.y = 1.15 + Math.sin(time * 2.2) * .12;
    robot.position.x = Math.sin(time * .55) * .45;
    stars.rotation.y = time * .006;

    if (travelling && targetCamera) {
      camera.position.lerp(targetCamera, .045);
      camera.lookAt(targetLook);
      if (camera.position.distanceTo(targetCamera) < .08) {
        travelling = false;
        targetCamera = null;
      }
    } else {
      camera.lookAt(targetLook);
    }
    renderer.render(scene, camera);
  }
  animate();

  window.CompassWorld = {
    onIslandClick(callback) { selectedCallback = callback; },
    travelTo: focusIsland,
    returnToMap,
    revealIsland(id) {
      const itemIndex = islands.findIndex(entry => entry.id === id);
      if (itemIndex < 0) return;
      islands[itemIndex].unlocked = true;
      const group = islandObjects[itemIndex];
      group.userData.unlocked = true;
      group.children.forEach(child => {
        if (child.material && child.material.color) {
          const isPlatform = child.geometry && child.geometry.type === "TorusGeometry";
          if (isPlatform) child.material.color.setHex(islands[itemIndex].color);
        }
      });
    }
  };
})();
