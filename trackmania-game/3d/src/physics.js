function applyGravity(player, dt) {
    // Only apply gravity if not grounded
    if (!player.isGrounded) {
        player.vy += 9.8 * dt;
    }
}

function applyAcceleration(player, input, dt) {
    const acceleration = 150;

    const forward = {
        x: Math.sin(player.angle) * acceleration,
        y: 0,
        z: Math.cos(player.angle) * acceleration
    };

    if (input.forward) {
        player.vx += forward.x * dt;
        player.vz += forward.z * dt;
    }
    if (input.back) {
        player.vx -= forward.x * dt * 0.5;
        player.vz -= forward.z * dt * 0.5;
    }
    if (input.left) {
        player.angle += 3 * dt;
    }
    if (input.right) {
        player.angle -= 3 * dt;
    }

    // Air resistance
    player.vx *= 0.98;
    player.vz *= 0.98;
}

function limitSpeed(player) {
    const horizontalSpeed = Math.sqrt(player.vx ** 2 + player.vz ** 2);
    const maxHorizontalSpeed = 200;

    if (horizontalSpeed > maxHorizontalSpeed) {
        const scale = maxHorizontalSpeed / horizontalSpeed;
        player.vx *= scale;
        player.vz *= scale;
    }

    const maxVerticalSpeed = 500;
    if (player.vy > maxVerticalSpeed) {
        player.vy = maxVerticalSpeed;
    }
}

function updatePosition(player, dt) {
    if (!player || !player.mesh) {
        console.error('❌ updatePosition() - player or mesh is null!');
        return;
    }
    player.mesh.position.x += player.vx * dt;
    player.mesh.position.y += player.vy * dt;
    player.mesh.position.z += player.vz * dt;
}

function isAABB3D(min1, max1, min2, max2) {
    return min1.x < max2.x && max1.x > min2.x &&
           min1.y < max2.y && max1.y > min2.y &&
           min1.z < max2.z && max1.z > min2.z;
}

function getAABBBounds(position, size) {
    return {
        min: {
            x: position.x - size.x,
            y: position.y - size.y,
            z: position.z - size.z
        },
        max: {
            x: position.x + size.x,
            y: position.y + size.y,
            z: position.z + size.z
        }
    };
}

function getGeometrySize(mesh) {
    // For three.js BoxGeometry, we need to get half-sizes
    if (mesh.geometry && mesh.geometry.parameters) {
        const params = mesh.geometry.parameters;
        return {
            x: (params.width || 1) / 2,
            y: (params.height || 1) / 2,
            z: (params.depth || 1) / 2
        };
    }
    // Default fallback size
    return { x: 10, y: 10, z: 10 };
}

function snapToGround(player, collisionMeshes) {
    if (!player || !player.mesh || !collisionMeshes || collisionMeshes.length === 0) {
        return; // Safety check
    }
    
    const playerSize = { x: 10, y: 10, z: 10 };
    const checkRadius = 15; // How far to look below the player
    
    let lowestGround = player.mesh.position.y - checkRadius;
    let foundGround = false;
    
    // Check all collision meshes below the player
    for (let mesh of collisionMeshes) {
        if (!mesh.isCollider) continue;
        
        const meshSize = getGeometrySize(mesh);
        // Check if player is horizontally aligned with this mesh
        const dx = Math.abs(mesh.position.x - player.mesh.position.x);
        const dz = Math.abs(mesh.position.z - player.mesh.position.z);
        
        if (dx < meshSize.x + playerSize.x && dz < meshSize.z + playerSize.z) {
            // This mesh is below or near the player horizontally
            const meshTop = mesh.position.y + meshSize.y;
            
            if (meshTop > lowestGround && meshTop < player.mesh.position.y) {
                lowestGround = meshTop;
                foundGround = true;
            }
        }
    }
    
    if (foundGround) {
        // Snap player's bottom to the ground surface
        const playerHalfHeight = playerSize.y;
        const targetY = lowestGround + playerHalfHeight;
        
        // Set player position to ground
        player.mesh.position.y = targetY;
        
        player.vy = 0; // No vertical velocity when grounded
        player.isGrounded = true;
    }
}

function checkCollision3D(player, collisionMeshes) {
    const playerSize = { x: 10, y: 10, z: 10 };
    const playerBounds = getAABBBounds(player.mesh.position, playerSize);
    
    // Reset grounded status each frame
    let wasGrounded = player.isGrounded;
    player.isGrounded = false;
    let collisionDetected = false;

    for (let mesh of collisionMeshes) {
        if (!mesh.isCollider) continue;

        const meshSize = getGeometrySize(mesh);
        const meshBounds = getAABBBounds(mesh.position, meshSize);

        if (isAABB3D(playerBounds.min, playerBounds.max, meshBounds.min, meshBounds.max)) {
            collisionDetected = true;
            const prevPos = {
                x: player.mesh.position.x - player.vx * (1/60),
                y: player.mesh.position.y - player.vy * (1/60),
                z: player.mesh.position.z - player.vz * (1/60)
            };

            player.mesh.position.set(prevPos.x, prevPos.y, prevPos.z);

            const dx = Math.abs(mesh.position.x - player.mesh.position.x);
            const dy = Math.abs(mesh.position.y - player.mesh.position.y);
            const dz = Math.abs(mesh.position.z - player.mesh.position.z);

            const minDist = Math.min(dx, dy, dz);

            // Collision response based on which side we hit
            if (minDist === dy) {
                // Collided from top/bottom
                if (player.vy > 0.1) {
                    // Falling down - stop velocity and ground the player
                    player.vy = 0;
                    player.isGrounded = true;
                } else if (player.vy < -0.1) {
                    // Hitting ceiling
                    player.vy = 0;
                }
            } else if (minDist === dx) {
                // Collided from side (x-axis)
                player.vx *= -0.5;
            } else if (minDist === dz) {
                // Collided from side (z-axis)
                player.vz *= -0.5;
            }

            break;
        }
    }
}

window.Physics = { applyGravity, applyAcceleration, limitSpeed, updatePosition, checkCollision3D, snapToGround };
