import WorldManager from "@/worldManager.ts";

function resizeCanvasToFullScreen() {
    const height = window.innerHeight
    const width = window.innerWidth
    const { canvas, renderer, camera } = WorldManager;
    if (canvas.width !== width || canvas.height !== height) {
        renderer.setSize(width, height, false);
        if (!camera) return;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    }
}

window.addEventListener('resize', resizeCanvasToFullScreen)
