class Scene3D {
    createScene(canvas) {
        // Create scene
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x87ceeb); // Bright blue sky
        scene.fog = new THREE.Fog(0x87ceeb, 200, 3000); // Fixed near/far order

        // Create renderer
        const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: false });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFShadowShadowMap;

        // Add strong ambient light for base illumination
        const ambientLight = new THREE.AmbientLight(0xffffff, 2.0);
        scene.add(ambientLight);

        // Add directional light
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
        directionalLight.position.set(200, 250, 200);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 4096;
        directionalLight.shadow.mapSize.height = 4096;
        directionalLight.shadow.camera.far = 2000;
        directionalLight.shadow.camera.left = -800;
        directionalLight.shadow.camera.right = 800;
        directionalLight.shadow.camera.top = 800;
        directionalLight.shadow.camera.bottom = -800;
        scene.add(directionalLight);

        // Create camera
        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            10000
        );
        camera.position.set(0, 80, -150);
        camera.lookAt(0, 20, 0);

        // Handle window resize
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });

        // Store in window for global access
        window.scene = scene;
        window.renderer = renderer;
        window.camera = camera;

        return scene;
    }
}

window.Scene3D = Scene3D;
