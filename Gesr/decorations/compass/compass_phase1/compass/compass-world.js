/* =====================================
   GESR - COMPASS WORLD
   عالم بوصلتي ثلاثي الأبعاد
   حركة الروبوت بين الجزر بالنقر
===================================== */

(function () {
  "use strict";

  const host = document.getElementById("worldCanvas");

  if (!host || !window.THREE) {
    if (host) {
      host.innerHTML =
        '<p class="loading">تعذر تحميل مشهد العالم. تأكدي من الاتصال بالإنترنت ثم أعيدي فتح الصفحة.</p>';
    }
    return;
  }

  const islands = window.COMPASS_ISLANDS || [];

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x151936, 0.025);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);

  camera.position.set(12, 13, 18);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
  });

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, 1.7)
  );

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  host.appendChild(renderer.domElement);

  // =====================================
  // LIGHTING
  // =====================================

  scene.add(
    new THREE.HemisphereLight(
      0xc9dcff,
      0x272044,
      2.0
    )
  );

  const keyLight = new THREE.DirectionalLight(
    0xffffff,
    2.4
  );

  keyLight.position.set(7, 13, 8);
  keyLight.castShadow = true;

  scene.add(keyLight);

  const world = new THREE.Group();
  scene.add(world);

  const islandObjects = [];
  const clickable = [];

  // =====================================
  // STARS
  // =====================================

  const starGeometry = new THREE.BufferGeometry();
  const starPositions = [];

  for (let i = 0; i < 420; i++) {
    starPositions.push(
      (Math.random() - 0.5) * 55,
      Math.random() * 24 - 2,
      (Math.random() - 0.5) * 55
    );
  }

  starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(starPositions, 3)
  );

  const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
      color: 0xb9c7ff,
      size: 0.055,
      transparent: true,
      opacity: 0.75
    })
  );

  scene.add(stars);

  // =====================================
  // CLOUDS
  // =====================================

  const cloudMaterial = new THREE.MeshBasicMaterial({
    color: 0x8b9bd0,
    transparent: true,
    opacity: 0.10
  });

  for (let i = 0; i < 13; i++) {
    const cloud = new THREE.Mesh(
      new THREE.SphereGeometry(1, 12, 10),
      cloudMaterial
    );

    cloud.scale.set(
      2.2 + Math.random(),
      0.28,
      1.1 + Math.random()
    );

    cloud.position.set(
      (Math.random() - 0.5) * 28,
      -1.7 + Math.random() * 2,
      (Math.random() - 0.5) * 24
    );

    world.add(cloud);
  }

  // =====================================
  // GROUND GLOW
  // =====================================

  const groundGlow = new THREE.Mesh(
    new THREE.CircleGeometry(12, 64),
    new THREE.MeshBasicMaterial({
      color: 0x312b70,
      transparent: true,
      opacity: 0.18
    })
  );

  groundGlow.rotation.x = -Math.PI / 2;
  groundGlow.position.y = -3.8;

  world.add(groundGlow);

  // =====================================
  // CREATE ISLANDS
  // =====================================

  islands.forEach((data, index) => {
    const group = new THREE.Group();

    group.position.set(
      data.position[0],
      data.position[1],
      data.position[2]
    );

    group.userData.islandId = data.id;

    const color = new THREE.Color(data.color);

    const topMaterial = new THREE.MeshStandardMaterial({
      color: data.unlocked ? color : 0x454b70,
      roughness: 0.82,
      metalness: 0.08
    });

    const rockMaterial = new THREE.MeshStandardMaterial({
      color: data.unlocked ? 0x34365e : 0x252943,
      roughness: 1
    });

    // الجزيرة العلوية
    const top = new THREE.Mesh(
      new THREE.CylinderGeometry(
        1.75,
        1.35,
        0.48,
        7
      ),
      topMaterial
    );

    top.position.y = 0;
    top.castShadow = true;
    top.receiveShadow = true;

    group.add(top);

    // قاعدة الجزيرة
    const rock = new THREE.Mesh(
      new THREE.ConeGeometry(1.45, 1.8, 7),
      rockMaterial
    );

    rock.position.y = -1.05;
    rock.rotation.y = 0.2;
    rock.castShadow = true;

    group.add(rock);

    // حلقة الطاقة
    const platform = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, 0.045, 8, 48),
      new THREE.MeshBasicMaterial({
        color: data.unlocked ? data.color : 0x626984,
        transparent: true,
        opacity: 0.85
      })
    );

    platform.rotation.x = Math.PI / 2;
    platform.position.y = 0.27;

    group.add(platform);

    // البلورات
    for (let j = 0; j < 3; j++) {
      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(
          0.22 + j * 0.045
        ),
        new THREE.MeshStandardMaterial({
          color: data.unlocked ? data.color : 0x6b718c,
          emissive: data.unlocked ? data.color : 0x252943,
          emissiveIntensity: 0.45,
          metalness: 0.25,
          roughness: 0.25
        })
      );

      crystal.position.set(
        (j - 1) * 0.58,
        0.48 + (j % 2) * 0.12,
        0.12
      );

      crystal.rotation.y = j * 0.8;
      crystal.castShadow = true;

      group.add(crystal);
    }

    // الهالة الخارجية
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(1.95, 0.018, 6, 64),
      new THREE.MeshBasicMaterial({
        color: data.unlocked ? data.color : 0x5c6484,
        transparent: true,
        opacity: 0.65
      })
    );

    halo.rotation.x = Math.PI / 2;
    halo.position.y = -0.12;

    group.add(halo);

    group.userData = {
      islandId: data.id,
      baseY: data.position[1],
      unlocked: data.unlocked,
      index: index
    };

    world.add(group);
    islandObjects.push(group);

    clickable.push(
      top,
      platform,
      ...group.children.filter(
        child =>
          child.geometry &&
          child.geometry.type === "OctahedronGeometry"
      )
    );
  });
  // =====================================
  // IDENTITY ISLAND - WELCOME HOLOGRAM
  // =====================================

  const identityIslandObject = islandObjects.find(
    obj => obj.userData.islandId === "identity"
  );

  let welcomeHologram = null;

  if (identityIslandObject) {

    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 320;

    const ctx = canvas.getContext("2d");

    // خلفية زجاجية
    ctx.fillStyle = "rgba(20, 25, 65, 0.88)";
    ctx.beginPath();
    ctx.roundRect(20, 20, 984, 280, 45);
    ctx.fill();

    // إطار مضيء
    ctx.strokeStyle = "#67e8f9";
    ctx.lineWidth = 5;
    ctx.shadowColor = "#8b5cf6";
    ctx.shadowBlur = 25;
    ctx.stroke();

    // النص
    ctx.direction = "rtl";
    ctx.textAlign = "center";
    ctx.shadowBlur = 0;

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 48px Arial";
    ctx.fillText(
      "مستقبلك مش مكان هتوصله بالصدفة...",
      512,
      125
    );

    ctx.fillStyle = "#67e8f9";
    ctx.font = "bold 53px Arial";
    ctx.fillText(
      "دي رحلة هتبنيها بنفسك!",
      512,
      215
    );

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    const material = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });

    welcomeHologram = new THREE.Sprite(material);

    welcomeHologram.position.set(0, 2.7, 0);
    welcomeHologram.scale.set(5.4, 1.7, 1);

    identityIslandObject.add(welcomeHologram);
  }

  // =====================================
  // ENERGY BRIDGES
  // =====================================

  const bridgePairs = [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [1, 5],
    [2, 5],
    [3, 5],
    [4, 5]
  ];

  bridgePairs.forEach(pair => {
    if (!islands[pair[0]] || !islands[pair[1]]) {
      return;
    }

    const a = islands[pair[0]].position;
    const b = islands[pair[1]].position;

    const points = [
      new THREE.Vector3(
        a[0],
        a[1] - 0.1,
        a[2]
      ),

      new THREE.Vector3(
        (a[0] + b[0]) / 2,
        Math.max(a[1], b[1]) + 0.45,
        (a[2] + b[2]) / 2
      ),

      new THREE.Vector3(
        b[0],
        b[1] - 0.1,
        b[2]
      )
    ];

    const curve = new THREE.QuadraticBezierCurve3(
      points[0],
      points[1],
      points[2]
    );

    const geometry = new THREE.TubeGeometry(
      curve,
      24,
      0.045,
      6,
      false
    );

    const material = new THREE.MeshBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.16
    });

    const bridge = new THREE.Mesh(
      geometry,
      material
    );

    bridge.userData = { pair };

    world.add(bridge);
  });

  // =====================================
  // GESR ROBOT
  // =====================================

  const robot = new THREE.Group();

  const robotBody = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 18, 14),
    new THREE.MeshStandardMaterial({
      color: 0xe9f4ff,
      metalness: 0.25,
      roughness: 0.28
    })
  );

  robotBody.scale.set(1, 1.12, 0.85);

  robot.add(robotBody);

  const visor = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 16, 12),
    new THREE.MeshBasicMaterial({
      color: 0x102c52
    })
  );

  visor.scale.set(1.2, 0.55, 0.3);
  visor.position.set(0, 0.06, 0.27);

  robot.add(visor);

  const eyeMaterial = new THREE.MeshBasicMaterial({
    color: 0x67e8f9
  });

  [-0.09, 0.09].forEach(x => {
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 10, 8),
      eyeMaterial
    );

    eye.position.set(x, 0.07, 0.36);

    robot.add(eye);
  });

  const robotGlow = new THREE.PointLight(
    0x8b5cf6,
    1.2,
    3
  );

  robotGlow.position.y = -0.15;

  robot.add(robotGlow);

  // تحديد جزيرة البداية
  const startIsland = islands.find(
    island => island.id === "identity"
  );

  const startPosition = startIsland
    ? startIsland.position
    : [0, 0, 0];

  // مكان الروبوت الأساسي
  let robotHeight = startPosition[1] + 1.15;

  robot.position.set(
    startPosition[0],
    robotHeight,
    startPosition[2] + 1.6
  );

  world.add(robot);

  // هدف حركة الروبوت
  const targetRobot = new THREE.Vector3(
    startPosition[0],
    robotHeight,
    startPosition[2] + 1.6
  );

  // =====================================
  // CAMERA AND MOVEMENT VARIABLES
  // =====================================

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  let selectedCallback = null;

  let targetCamera = null;

  let targetLook = new THREE.Vector3(0, 0, 0);

  const currentLook = new THREE.Vector3(0, 0, 0);

  let travelling = false;

  let activeIsland = null;

  // =====================================
  // RESIZE
  // =====================================

  function resize() {
    const width = host.clientWidth || 800;
    const height = host.clientHeight || 500;

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    renderer.setSize(width, height, false);
  }

  window.addEventListener("resize", resize);

  resize();

  // =====================================
  // MOVE TO SELECTED ISLAND
  // =====================================

  function focusIsland(id, callback) {
    const item = islands.find(
      entry => entry.id === id
    );

    const object = islandObjects.find(
      entry => entry.userData.islandId === id
    );

    if (!item || !object) return;

    // لا ننتقل إلى جزيرة مقفولة
    if (!item.unlocked) {
      if (callback) {
        callback(item, false);
      }

      return;
    }

    activeIsland = id;

    const p = object.position;

    // هدف الكاميرا
    targetCamera = new THREE.Vector3(
      p.x + 5.2,
      p.y + 5.0,
      p.z + 6.2
    );

    // اتجاه نظر الكاميرا
    targetLook.set(
      p.x,
      p.y,
      p.z
    );

    // هدف الروبوت الجديد
    // الروبوت ينتقل بجانب الجزيرة المختارة
    targetRobot.set(
      p.x,
      p.y + 1.15,
      p.z + 1.6
    );

    travelling = true;

    if (callback) {
      callback(item, true);
    }
  }

  // =====================================
  // RETURN TO START ISLAND
  // =====================================

  function returnToMap() {
    targetCamera = new THREE.Vector3(
      12,
      13,
      18
    );

    targetLook.set(0, 0, 0);

    targetRobot.set(
      startPosition[0],
      startPosition[1] + 1.15,
      startPosition[2] + 1.6
    );

    travelling = true;

    activeIsland = null;
  }

  // =====================================
  // CLICK ON ISLAND
  // =====================================

  renderer.domElement.addEventListener(
    "pointerdown",
    event => {
      const rect =
        renderer.domElement.getBoundingClientRect();

      pointer.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

      pointer.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);

      const hits = raycaster.intersectObjects(
        clickable,
        false
      );

      if (!hits.length) return;

      let node = hits[0].object;

      while (node && !node.userData.islandId) {
        node = node.parent;
      }

      if (!node) return;

      // صوت النقرة
      if (
        window.GesrSound &&
        typeof window.GesrSound.playButtonClick === "function"
      ) {
        window.GesrSound.playButtonClick();
      }

      // إرسال الجزيرة المختارة إلى compass.js
      if (selectedCallback) {
        selectedCallback(node.userData.islandId);
      }
    }
  );

  // =====================================
  // ANIMATION
  // =====================================

  function animate() {
    requestAnimationFrame(animate);

    const time = performance.now() * 0.001;
    // =================================
// IDENTITY HOLOGRAM ANIMATION
// =================================

if (welcomeHologram) {

  // ظهور تدريجي
  welcomeHologram.material.opacity = Math.min(
    welcomeHologram.material.opacity + 0.012,
    1
  );

  // حركة عائمة هادئة
  welcomeHologram.position.y =
    2.7 + Math.sin(time * 1.2) * 0.12;
}

    // حركة الجزر العائمة
    islandObjects.forEach((obj, index) => {
      obj.position.y =
        obj.userData.baseY +
        Math.sin(time * 1.1 + index) * 0.10;

      obj.rotation.y =
        Math.sin(time * 0.25 + index) * 0.025;
    });

    // =================================
    // ROBOT FOLLOW MOVEMENT
    // =================================

    // انتقال تدريجي لمكان الروبوت الجديد
    robot.position.x +=
      (targetRobot.x - robot.position.x) * 0.055;

    robot.position.z +=
      (targetRobot.z - robot.position.z) * 0.055;

    robotHeight +=
      (targetRobot.y - robotHeight) * 0.055;

    // حركة عائمة مستمرة
    robot.position.y =
      robotHeight +
      Math.sin(time * 2.2) * 0.12;

    // إضاءة النجوم
    stars.rotation.y = time * 0.006;

    // =================================
    // CAMERA FOLLOW MOVEMENT
    // =================================

    if (travelling && targetCamera) {
      camera.position.lerp(
        targetCamera,
        0.045
      );

      currentLook.lerp(
        targetLook,
        0.045
      );

      if (
        camera.position.distanceTo(targetCamera) < 0.08
      ) {
        travelling = false;
        targetCamera = null;
      }
    } else {
      currentLook.lerp(
        targetLook,
        0.045
      );
    }

    camera.lookAt(currentLook);

    renderer.render(scene, camera);
  }

  animate();

  // =====================================
  // PUBLIC COMPASS WORLD API
  // =====================================

  window.CompassWorld = {

    // استقبال الضغط على الجزر
    onIslandClick(callback) {
      selectedCallback = callback;
    },

    // الانتقال إلى جزيرة
    travelTo: focusIsland,

    // العودة إلى الخريطة
    returnToMap,

    // فتح جزيرة بعد التقدم
    revealIsland(id) {
      const itemIndex = islands.findIndex(
        entry => entry.id === id
      );

      if (itemIndex < 0) return;

      islands[itemIndex].unlocked = true;

      const group = islandObjects[itemIndex];

      group.userData.unlocked = true;

      group.children.forEach(child => {
        if (child.material && child.material.color) {

          const isPlatform =
            child.geometry &&
            child.geometry.type === "TorusGeometry";

          if (isPlatform) {
            child.material.color.setHex(
              islands[itemIndex].color
            );
          }
        }
      });
    }
  };

})();