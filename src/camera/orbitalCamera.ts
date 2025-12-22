import * as THREE from 'three';
import WorldManager from "@/worldManager.ts";
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export default class OrbitalCamera extends THREE.Group {
    public readonly camera = new THREE.PerspectiveCamera();
    public readonly controls: OrbitControls;

    public constructor() {
        super();
        this.add(this.camera);
        this.controls = new OrbitControls(this.camera);

        WorldManager.addObjectToScene(this);
        WorldManager.addAnimationCallback((delta) => this.controls.update(delta));
        WorldManager.setCamera(this.camera);
    }
}