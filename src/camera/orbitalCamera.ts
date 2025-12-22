import * as THREE from 'three';
import WorldManager from "@/worldManager.ts";
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export default class OrbitalCamera extends THREE.Group {
    public readonly camera = new THREE.PerspectiveCamera();
    public readonly controls: OrbitControls;

    private parameters = {
        cameraRadius: 10,
    }

    public constructor(gui = false) {
        super();

        this.camera.position.z = -10;
        this.camera.position.y += 0.2;
        this.controls = new OrbitControls(this.camera, WorldManager.renderer.domElement);
        this.add(this.camera);

        WorldManager.addObjectToScene(this);
        WorldManager.addAnimationCallback((delta) => this.controls.update(delta));
        WorldManager.setCamera(this.camera);

        if (gui) {
            const className = Object.getPrototypeOf(this).constructor.name;
            const f = WorldManager.gui.addFolder(className);
            f.add(this.parameters, 'cameraRadius').onChange(() => {
                this.camera.position.set(0,0, -Math.abs(this.parameters.cameraRadius));
            });
        }
    }
}