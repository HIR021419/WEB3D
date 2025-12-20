import * as THREE from "three";
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import GUI from 'lil-gui';

export default class WorldManager {
    public static readonly instance = new WorldManager();

    public readonly canvas: HTMLCanvasElement;
    public readonly scene: THREE.Scene;
    public readonly renderer: THREE.WebGLRenderer;
    public readonly camera: THREE.PerspectiveCamera;
    public readonly controls: OrbitControls;
    public readonly gui:  GUI;

    private readonly clock: THREE.Clock;
    private readonly animationsCallback: ((delta: number) => void)[];

    protected constructor() {
        this.scene = new THREE.Scene();
        this.gui = new GUI();
        //this.gui.hide();
        this.clock = new THREE.Clock();
        this.clock.getDelta();
        this.animationsCallback = []

        this.canvas = document.querySelector('canvas.webgl')!!;
        this.renderer = new THREE.WebGLRenderer({canvas: this.canvas});

        const height = window.innerHeight;
        const width = window.innerWidth;

        this.renderer.setSize(width, height, false);

        this.camera = new THREE.PerspectiveCamera(100, width / height, 0.01, 1000);
        this.camera.position.set(0, 1, 1);
        this.scene.add(this.camera);

        // TODO refactor to make camera moveable and restrain rotation
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enablePan = false; // Movement will be triggered on keyboard events
        this.controls.enableZoom = false;
        this.addAnimationCallback((delta) => this.controls.update(delta));

        // TODO replace by directional light
        const light = new THREE.AmbientLight(0xffffff, 1);
        this.scene.add(light);

        this.renderer.setAnimationLoop(this.animationLoop);
        this.update();
    }

    private update = () => {
        this.renderer.render(this.scene, this.camera);
        requestAnimationFrame(this.update);
    }

    private animationLoop = () => {
        const delta = this.clock.getDelta();
        this.animationsCallback.forEach(callback => callback(delta));
    }

    public addAnimationCallback(cb: (delta: number) => void) {
        this.animationsCallback.push(cb);
    }

    public removeAnimationCallback(cb: (delta: number) => void) {
        this.animationsCallback.filter(v => v !== cb);
    }
}