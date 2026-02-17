class Track3D {
    constructor(scene) {
        this.scene = scene;
        this.currentCircuit = 1;
        this.circuits = [null, null, null];
        this.collisionMeshes = [];
        this.startLine = null;
        this.finishLine = null;
        this.initCircuits();
        this.loadCircuit(1);
    }

    initCircuits() {
        this.circuits[0] = this.createCircuit1();
        this.circuits[1] = this.createCircuit2();
        this.circuits[2] = this.createCircuit3();
    }

    createCircuit1() {
        const meshes = [];
        const collisionMeshes = [];
        const roadWidth = 150;
        const wallThickness = 25;

        // Circuit 1: Bright light blue theme - SQUARE WITH TURNS
        const roadMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x6ab7ff, // Ultra bright blue
            metalness: 0.3,
            roughness: 0.3,
            emissive: 0x4a90e2,
            emissiveIntensity: 0.4
        });
        const wallMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xffffff,
            metalness: 0.2,
            roughness: 0.4,
            emissive: 0xffffff,
            emissiveIntensity: 0.3
        });

        // 4 segments forming a square: down, right, up, left
        const segments = [
            { x: 0, z: 0, len: 200, rot: 0 },          // Down (along Z)
            { x: 200, z: 200, len: 200, rot: Math.PI / 2 },  // Right (along X)
            { x: 200, z: 0, len: 200, rot: Math.PI },  // Up (along -Z)
            { x: 0, z: -200, len: 200, rot: 3 * Math.PI / 2 } // Left (along -X)
        ];

        segments.forEach((seg, i) => {
            const roadGeo = new THREE.BoxGeometry(roadWidth, 5, seg.len);
            const road = new THREE.Mesh(roadGeo, roadMaterial);
            road.position.set(seg.x, -10, seg.z);
            road.rotation.y = seg.rot;
            road.castShadow = true;
            road.receiveShadow = true;
            road.isCollider = true;
            this.scene.add(road);
            meshes.push(road);
            collisionMeshes.push(road);

            // Left wall
            const wLeftGeo = new THREE.BoxGeometry(wallThickness, 50, seg.len);
            const wLeft = new THREE.Mesh(wLeftGeo, wallMaterial);
            wLeft.position.set(
                seg.x - roadWidth / 2 * Math.cos(seg.rot) - wallThickness / 2 * Math.sin(seg.rot),
                15,
                seg.z - roadWidth / 2 * Math.sin(seg.rot) + wallThickness / 2 * Math.cos(seg.rot)
            );
            wLeft.rotation.y = seg.rot;
            wLeft.castShadow = true;
            wLeft.receiveShadow = true;
            wLeft.isCollider = true;
            this.scene.add(wLeft);
            meshes.push(wLeft);
            collisionMeshes.push(wLeft);

            // Right wall
            const wRightGeo = new THREE.BoxGeometry(wallThickness, 50, seg.len);
            const wRight = new THREE.Mesh(wRightGeo, wallMaterial);
            wRight.position.set(
                seg.x + roadWidth / 2 * Math.cos(seg.rot) + wallThickness / 2 * Math.sin(seg.rot),
                15,
                seg.z + roadWidth / 2 * Math.sin(seg.rot) - wallThickness / 2 * Math.cos(seg.rot)
            );
            wRight.rotation.y = seg.rot;
            wRight.castShadow = true;
            wRight.receiveShadow = true;
            wRight.isCollider = true;
            this.scene.add(wRight);
            meshes.push(wRight);
            collisionMeshes.push(wRight);
        });

        const startMaterial = new THREE.MeshStandardMaterial({ color: 0x00ff00, emissive: 0x00ff00, emissiveIntensity: 0.8 });
        const startGeo = new THREE.PlaneGeometry(100, 50);
        const startLine = new THREE.Mesh(startGeo, startMaterial);
        startLine.position.set(0, 2, 50);
        startLine.rotation.x = Math.PI / 2;
        this.scene.add(startLine);
        meshes.push(startLine);

        const finishMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000, emissive: 0xff0000, emissiveIntensity: 0.8 });
        const finishGeo = new THREE.PlaneGeometry(100, 50);
        const finishLine = new THREE.Mesh(finishGeo, finishMaterial);
        finishLine.position.set(50, 2, 0);
        finishLine.rotation.x = Math.PI / 2;
        this.scene.add(finishLine);
        meshes.push(finishLine);

        return { meshes, collisionMeshes, startLine, finishLine };
    }

    createCircuit2() {
        const meshes = [];
        const collisionMeshes = [];
        const roadWidth = 150;
        const wallThickness = 25;

        // Circuit 2: Bright Orange/Yellow theme - FIGURE 8 WITH LONG TURNS
        const roadMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xffcc66, // Ultra bright orange
            metalness: 0.3,
            roughness: 0.3,
            emissive: 0xffb84d,
            emissiveIntensity: 0.4
        });
        const wallMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xff9999, // Bright red
            metalness: 0.2,
            roughness: 0.4,
            emissive: 0xff6666,
            emissiveIntensity: 0.3
        });

        // 8 segments forming a figure-8 with wide turns
        const segments = [
            { x: -100, z: -150, len: 180, rot: 0 },        // Straight down
            { x: -100, z: 30, len: 180, rot: Math.PI / 3 }, // Turn right
            { x: 50, z: 150, len: 180, rot: Math.PI / 2 },  // Turn right
            { x: 200, z: 50, len: 180, rot: 5 * Math.PI / 6 }, // Turn right
            { x: 200, z: -150, len: 180, rot: Math.PI },   // Straight
            { x: 100, z: -300, len: 180, rot: -Math.PI / 3 }, // Turn left
            { x: -50, z: -250, len: 180, rot: -Math.PI / 2 }, // Turn left
            { x: -100, z: -350, len: 180, rot: -5 * Math.PI / 6 } // Turn left
        ];

        segments.forEach((seg) => {
            const roadGeo = new THREE.BoxGeometry(roadWidth, 5, seg.len);
            const road = new THREE.Mesh(roadGeo, roadMaterial);
            road.position.set(seg.x, -10, seg.z);
            road.rotation.y = seg.rot;
            road.castShadow = true;
            road.receiveShadow = true;
            road.isCollider = true;
            this.scene.add(road);
            meshes.push(road);
            collisionMeshes.push(road);

            const wLeftGeo = new THREE.BoxGeometry(wallThickness, 50, seg.len);
            const wLeft = new THREE.Mesh(wLeftGeo, wallMaterial);
            wLeft.position.set(
                seg.x - roadWidth / 2 * Math.cos(seg.rot) - wallThickness / 2 * Math.sin(seg.rot),
                15,
                seg.z - roadWidth / 2 * Math.sin(seg.rot) + wallThickness / 2 * Math.cos(seg.rot)
            );
            wLeft.rotation.y = seg.rot;
            wLeft.castShadow = true;
            wLeft.receiveShadow = true;
            wLeft.isCollider = true;
            this.scene.add(wLeft);
            meshes.push(wLeft);
            collisionMeshes.push(wLeft);

            const wRightGeo = new THREE.BoxGeometry(wallThickness, 50, seg.len);
            const wRight = new THREE.Mesh(wRightGeo, wallMaterial);
            wRight.position.set(
                seg.x + roadWidth / 2 * Math.cos(seg.rot) + wallThickness / 2 * Math.sin(seg.rot),
                15,
                seg.z + roadWidth / 2 * Math.sin(seg.rot) - wallThickness / 2 * Math.cos(seg.rot)
            );
            wRight.rotation.y = seg.rot;
            wRight.castShadow = true;
            wRight.receiveShadow = true;
            wRight.isCollider = true;
            this.scene.add(wRight);
            meshes.push(wRight);
            collisionMeshes.push(wRight);
        });

        const startMaterial = new THREE.MeshStandardMaterial({ color: 0x00ff00, emissive: 0x00ff00, emissiveIntensity: 0.8 });
        const startGeo = new THREE.PlaneGeometry(100, 50);
        const startLine = new THREE.Mesh(startGeo, startMaterial);
        startLine.position.set(-100, 2, -65);
        startLine.rotation.x = Math.PI / 2;
        this.scene.add(startLine);
        meshes.push(startLine);

        const finishMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000, emissive: 0xff0000, emissiveIntensity: 0.8 });
        const finishGeo = new THREE.PlaneGeometry(100, 50);
        const finishLine = new THREE.Mesh(finishGeo, finishMaterial);
        finishLine.position.set(100, 2, -215);
        finishLine.rotation.x = Math.PI / 2;
        this.scene.add(finishLine);
        meshes.push(finishLine);

        return { meshes, collisionMeshes, startLine, finishLine };
    }

    createCircuit3() {
        const meshes = [];
        const collisionMeshes = [];
        const roadWidth = 150;
        const wallThickness = 25;

        // Circuit 3: Bright Green/Cyan theme - TIGHT TURNS & HAIRPINS
        const roadMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x33ffaa, // Ultra bright neon green
            metalness: 0.3,
            roughness: 0.3,
            emissive: 0x00ff88,
            emissiveIntensity: 0.4
        });
        const wallMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xff66ff, // Bright magenta
            metalness: 0.2,
            roughness: 0.4,
            emissive: 0xff00ff,
            emissiveIntensity: 0.3
        });

        // 8 segments with tight turns and hairpins
        const segments = [
            { x: 0, z: -200, len: 160, rot: 0 },              // Straight down
            { x: 150, z: -100, len: 160, rot: Math.PI / 2.5 }, // Sharp right turn
            { x: 250, z: 0, len: 140, rot: Math.PI },         // Hairpin right
            { x: 100, z: 80, len: 140, rot: Math.PI / 2 },    // Turn left tight
            { x: -50, z: 150, len: 160, rot: Math.PI / 4 },   // Diagonal
            { x: -200, z: 50, len: 140, rot: 3 * Math.PI / 2 }, // Sharp left
            { x: -250, z: -100, len: 160, rot: -Math.PI / 2.5 }, // Hairpin left
            { x: -100, z: -200, len: 160, rot: -Math.PI / 2 } // Near finish
        ];

        segments.forEach((seg) => {
            const roadGeo = new THREE.BoxGeometry(roadWidth, 5, seg.len);
            const road = new THREE.Mesh(roadGeo, roadMaterial);
            road.position.set(seg.x, -10, seg.z);
            road.rotation.y = seg.rot;
            road.castShadow = true;
            road.receiveShadow = true;
            road.isCollider = true;
            this.scene.add(road);
            meshes.push(road);
            collisionMeshes.push(road);

            const wLeftGeo = new THREE.BoxGeometry(wallThickness, 50, seg.len);
            const wLeft = new THREE.Mesh(wLeftGeo, wallMaterial);
            wLeft.position.set(
                seg.x - roadWidth / 2 * Math.cos(seg.rot) - wallThickness / 2 * Math.sin(seg.rot),
                15,
                seg.z - roadWidth / 2 * Math.sin(seg.rot) + wallThickness / 2 * Math.cos(seg.rot)
            );
            wLeft.rotation.y = seg.rot;
            wLeft.castShadow = true;
            wLeft.receiveShadow = true;
            wLeft.isCollider = true;
            this.scene.add(wLeft);
            meshes.push(wLeft);
            collisionMeshes.push(wLeft);

            const wRightGeo = new THREE.BoxGeometry(wallThickness, 50, seg.len);
            const wRight = new THREE.Mesh(wRightGeo, wallMaterial);
            wRight.position.set(
                seg.x + roadWidth / 2 * Math.cos(seg.rot) + wallThickness / 2 * Math.sin(seg.rot),
                15,
                seg.z + roadWidth / 2 * Math.sin(seg.rot) - wallThickness / 2 * Math.cos(seg.rot)
            );
            wRight.rotation.y = seg.rot;
            wRight.castShadow = true;
            wRight.receiveShadow = true;
            wRight.isCollider = true;
            this.scene.add(wRight);
            meshes.push(wRight);
            collisionMeshes.push(wRight);
        });

        const startMaterial = new THREE.MeshStandardMaterial({ color: 0x00ff00, emissive: 0x00ff00, emissiveIntensity: 0.8 });
        const startGeo = new THREE.PlaneGeometry(100, 50);
        const startLine = new THREE.Mesh(startGeo, startMaterial);
        startLine.position.set(0, 2, -130);
        startLine.rotation.x = Math.PI / 2;
        this.scene.add(startLine);
        meshes.push(startLine);

        const finishMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000, emissive: 0xff0000, emissiveIntensity: 0.8 });
        const finishGeo = new THREE.PlaneGeometry(100, 50);
        const finishLine = new THREE.Mesh(finishGeo, finishMaterial);
        finishLine.position.set(-100, 2, -130);
        finishLine.rotation.x = Math.PI / 2;
        this.scene.add(finishLine);
        meshes.push(finishLine);

        return { meshes, collisionMeshes, startLine, finishLine };
    }

    loadCircuit(id) {
        if (id === this.currentCircuit) return;

        if (this.circuits[this.currentCircuit - 1]) {
            this.circuits[this.currentCircuit - 1].meshes.forEach(m => {
                this.scene.remove(m);
                if (m.geometry) m.geometry.dispose();
                if (m.material) m.material.dispose();
            });
        }

        this.currentCircuit = id;
        const circuit = this.circuits[id - 1];
        this.collisionMeshes = circuit.collisionMeshes;
        this.startLine = circuit.startLine;
        this.finishLine = circuit.finishLine;
    }

    selectCircuit(id) {
        if (id >= 1 && id <= 3) {
            this.loadCircuit(id);
        }
    }

    getCollisionMeshes() {
        return this.collisionMeshes;
    }

    getFinishLine() {
        return this.finishLine;
    }

    getStartLine() {
        return this.startLine;
    }

    getCurrentCircuit() {
        return this.currentCircuit;
    }
}

window.Track3D = Track3D;

