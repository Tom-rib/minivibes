class Player3D {
    constructor(scene, x, y, z) {
        console.log('🎮 Player3D constructor:');
        console.log('   scene:', typeof scene, scene);
        console.log('   THREE:', typeof THREE);
        
        this.scene = scene;
        this.vx = 0;
        this.vy = 0;
        this.vz = 0;
        this.angle = 0;
        this.speed = 0;
        this.maxSpeed = 200;
        this.isGrounded = false;

        // Create player material
        const playerMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            metalness: 0.5,
            roughness: 0.5
        });

        // Create player mesh (box)
        const geometry = new THREE.BoxGeometry(20, 20, 20);
        this.mesh = new THREE.Mesh(geometry, playerMaterial);
        this.mesh.position.set(x, y, z);
        this.mesh.castShadow = true;
        this.mesh.receiveShadow = true;

        scene.add(this.mesh);
        console.log('   ✅ Player3D created');
    }

    update(dt, input, collisionMeshes) {
        if (!this.mesh) {
            console.error('❌ Player.update() - mesh is null!');
            return;
        }
        
        window.Physics.applyGravity(this, dt);
        window.Physics.applyAcceleration(this, input, dt);
        window.Physics.limitSpeed(this);
        window.Physics.updatePosition(this, dt);
        window.Physics.checkCollision3D(this, collisionMeshes);

        this.speed = Math.sqrt(this.vx ** 2 + this.vz ** 2);
        this.mesh.rotation.y = this.angle;
    }

    render() {
        // three.js updates mesh position directly in physics
    }
}

window.Player3D = Player3D;


