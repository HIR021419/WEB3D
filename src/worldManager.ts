import * as THREE from "three";
import GUI from 'lil-gui';

export default class WorldManager {
    public static readonly instance = new WorldManager();
    private static _camera?: THREE.PerspectiveCamera;

    public readonly canvas: HTMLCanvasElement;
    public readonly scene: THREE.Scene;
    public readonly renderer: THREE.WebGLRenderer;
    // TODO separate GUI for each object
    public readonly gui: GUI;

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

        const width = window.innerWidth;
        const height = window.innerHeight;
        this.renderer.setSize(width, height, false);

        // TODO replace by directional light
        const light = new THREE.AmbientLight(0xffffff, 1);
        this.scene.add(light);

        this.renderer.setAnimationLoop(this.animationLoop);
    }

    // Start after a camera is set
    private update = () => {
        this.renderer.render(this.scene, WorldManager._camera!!);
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

    public static setCamera(camera: THREE.PerspectiveCamera) {
        if (this._camera) throw Error(`Multiple camera`);
        this._camera = camera;
        this.instance.update();
    }

    public static get camera() {
        return this._camera;
    }
}