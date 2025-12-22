import * as THREE from "three";
import GUI from 'lil-gui';
import {isInteractable} from "@/builders/interactable.ts";

export default class WorldManager {
    private static readonly instance = new WorldManager();
    private static _camera?: THREE.PerspectiveCamera;
    // TODO make every object create his own folder
    public static readonly gui = new GUI();

    private readonly _canvas: HTMLCanvasElement;
    private readonly scene: THREE.Scene;
    private readonly _renderer: THREE.WebGLRenderer;

    private readonly clock: THREE.Clock;
    private readonly animationsCallback: ((delta: number) => void)[];

    public static readonly interactableObjects: THREE.Object3D[] = [];

    private constructor() {
        this.scene = new THREE.Scene();
        this.clock = new THREE.Clock();
        this.clock.getDelta();
        this.animationsCallback = []

        this._canvas = document.querySelector('canvas.webgl')!!;
        this._renderer = new THREE.WebGLRenderer({canvas: this._canvas});

        const width = window.innerWidth;
        const height = window.innerHeight;
        this._renderer.setSize(width, height, false);

        // TODO replace by directional light
        const light = new THREE.AmbientLight(0xffffff, 0.1);
        this.scene.add(light);

        this._renderer.setAnimationLoop(this.animationLoop);
    }

    // Start after a camera is set
    private update = () => {
        this._renderer.render(this.scene, WorldManager._camera!!);
        requestAnimationFrame(this.update);
    }

    private animationLoop = () => {
        const delta = this.clock.getDelta();
        this.animationsCallback.forEach(callback => callback(delta));
    }

    public static addAnimationCallback(cb: (delta: number) => void) {
        this.instance.animationsCallback.push(cb);
    }

    public static removeAnimationCallback(cb: (delta: number) => void) {
        this.instance.animationsCallback.filter(v => v !== cb);
    }

    public static setCamera(camera: THREE.PerspectiveCamera) {
        if (this._camera) throw Error(`Multiple camera`);
        this._camera = camera;
        this.instance.update();
    }

    public static addObjectToScene(object: THREE.Object3D) {
        if (isInteractable(object)) this.interactableObjects.push(object);
        this.instance.scene.add(object);
    }

    public static get camera() {
        return this._camera;
    }

    public static get renderer() {
        return this.instance._renderer;
    }

    public static get canvas() {
        return this.instance._canvas;
    }
}