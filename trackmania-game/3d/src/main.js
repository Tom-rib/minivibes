// Get canvas element - fix ID mismatch
const canvas = document.getElementById('renderCanvas') || document.getElementById('canvas');

if (!canvas) {
    console.error('Canvas element not found!');
    alert('Canvas element not found. Check HTML.');
} else {
    try {
        const game = new window.Game3D(canvas);
        game.start();
        console.log('Game started successfully!');
    } catch (error) {
        console.error('Error starting game:', error);
    }
}
