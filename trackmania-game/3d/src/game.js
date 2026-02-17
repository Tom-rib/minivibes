class Game3D {
    constructor(canvas) {
        console.log('🎮 Game3D constructor called');
        this.canvas = canvas;
        this.lastTime = Date.now();
        this.running = false;
        this.gameState = 'menu';
        this.isFinished = false;
        this.selectedCircuit = 1;

        try {
            console.log('📍 Creating Scene3D...');
            const scene3D = new window.Scene3D();
            this.scene = scene3D.createScene(canvas);
            console.log('✅ Scene3D created');
            
            console.log('📍 Creating Track3D...');
            this.track = new window.Track3D(this.scene);
            console.log('✅ Track3D created');
            
            console.log('📍 Creating Player3D...');
            this.player = new window.Player3D(this.scene, 0, 50, -200);
            console.log('✅ Player3D created');
            console.log('   Player:', this.player);
            console.log('   Player.mesh:', this.player ? this.player.mesh : 'null player');
            
            console.log('📍 Creating Input3D...');
            this.input = new window.Input3D();
            console.log('✅ Input3D created');
            
            console.log('📍 Creating UI3D...');
            this.ui = new window.UI3D();
            console.log('✅ UI3D created');

            console.log('📍 Setting up camera...');
            console.log('✅ Camera setup complete');

            console.log('📍 Starting render loop...');
            const renderLoop = () => {
                this.gameLoop();
                requestAnimationFrame(renderLoop);
            };
            renderLoop();
            console.log('✅ Render loop started');
            
            console.log('✅ Game3D constructor complete');
        } catch (error) {
            console.error('❌ Error in Game3D constructor:', error);
            throw error;
        }
    }

    start() {
        console.log('🚀 Game3D start() called');
        try {
            this.input.init(window);
            this.input.init(document);
            this.running = true;
            this.lastTime = Date.now();
            console.log('✅ Trackmania 3D - Menu Ready');
            console.log('   Input listeners attached to: window + document');
        } catch (error) {
            console.error('❌ Error in Game3D start():', error);
        }
    }

    gameLoop = () => {
        const now = Date.now();
        const dt = Math.min((now - this.lastTime) / 1000, 0.016);
        this.lastTime = now;

        if (this.running) {
            this.update(dt);
        }

        this.render();
    }

    update(dt) {
        const inputState = this.input.update();

        if (this.gameState === 'menu') {
            if (inputState.select1) {
                this.selectedCircuit = 1;
                this.ui.setCircuit(1);
                this.track.selectCircuit(1);
            }
            if (inputState.select2) {
                this.selectedCircuit = 2;
                this.ui.setCircuit(2);
                this.track.selectCircuit(2);
            }
            if (inputState.select3) {
                this.selectedCircuit = 3;
                this.ui.setCircuit(3);
                this.track.selectCircuit(3);
            }
            if (inputState.start) {
                this.startGame();
            }
        } else if (this.gameState === 'playing') {
            if (inputState.restart) {
                this.reset();
            }

            if (!this.isFinished) {
                if (!this.player || !this.player.mesh) {
                    console.error('❌ Game.update() - player or mesh is null!');
                    console.log('   this.player:', this.player);
                    console.log('   this.player.mesh:', this.player ? this.player.mesh : 'N/A');
                    return;
                }
                
                const collisionMeshes = this.track.getCollisionMeshes();
                
                // Apply physics in order
                window.Physics.applyAcceleration(this.player, inputState, dt);
                window.Physics.limitSpeed(this.player);
                window.Physics.updatePosition(this.player, dt);
                
                // Keep player on ground - simple height snap
                if (collisionMeshes && collisionMeshes.length > 0) {
                    const roadMesh = collisionMeshes[0]; // First mesh is usually the road
                    if (roadMesh) {
                        const roadTop = roadMesh.position.y + 2.5; // road height/2
                        const playerBottomY = this.player.mesh.position.y - 10; // player height/2
                        
                        // If player is below or just above ground, snap to it
                        if (playerBottomY < roadTop + 1) {
                            this.player.mesh.position.y = roadTop + 10; // position center
                            this.player.vy = 0;
                            this.player.isGrounded = true;
                        }
                    }
                }

                const finish = this.track.getFinishLine();
                if (this.player.mesh && finish && this.player.mesh.position.z >= finish.position.z - 50) {
                    this.isFinished = true;
                }
            }

            this.ui.update(dt, this.isFinished);

            if (inputState.menu && this.isFinished) {
                this.goToMenu();
            }
        }


    }

    startGame() {
        this.gameState = 'playing';
        this.isFinished = false;
        this.ui.reset();
        // Position player ON the road (road center is at y=-10, height=5, so top is at y=-7.5)
        // Player half-height is 10, so center at y=2.5 puts bottom at y=-7.5 (on the road)
        this.player.mesh.position.set(0, 2.5, -200);
        this.player.vx = 0;
        this.player.vy = 0;
        this.player.vz = 0;
        this.player.isGrounded = true; // Start as grounded
    }

    reset() {
        this.isFinished = false;
        // Position player ON the road
        this.player.mesh.position.set(0, 2.5, -200);
        this.player.vx = 0;
        this.player.vy = 0;
        this.player.vz = 0;
        this.player.isGrounded = true;
        this.ui.reset();
    }

    goToMenu() {
        this.gameState = 'menu';
        this.isFinished = false;
        this.ui.reset();
        this.reset();
    }

    render() {
        this.ui.render(this.player, this.isFinished, this.gameState);
        // Update camera to look at player
        if (window.camera && this.player && this.player.mesh) {
            const playerPos = this.player.mesh.position;
            const cameraDistance = 80;
            const cameraHeight = 40;
            window.camera.position.set(
                playerPos.x,
                playerPos.y + cameraHeight,
                playerPos.z - cameraDistance
            );
            window.camera.lookAt(playerPos.x, playerPos.y + 20, playerPos.z);
        }
        window.renderer.render(this.scene, window.camera);
    }
}

window.Game3D = Game3D;


