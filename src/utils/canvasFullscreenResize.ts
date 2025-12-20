import WorldManager from "@/worldManager.ts";

export default function resizeCanvasToFullScreen() {
    const height = window.innerHeight
    const width = window.innerWidth
    const { canvas, renderer, camera } = WorldManager.instance;
    if (canvas.width !== width || canvas.height !== height) {
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    }
}