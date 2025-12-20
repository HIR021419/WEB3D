import WorldManager from "@/worldManager.ts";

export default function resizeCanvasToFullScreen() {
    const height = window.innerHeight
    const width = window.innerWidth
    const { canvas, renderer } = WorldManager.instance;
    if (canvas.width !== width || canvas.height !== height) {
        renderer.setSize(width, height, false);
        const camera = WorldManager.camera;
        if (!camera) return;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    }
}