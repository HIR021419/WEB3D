import * as THREE from 'three';
import WorldManager from "@/worldManager.ts";

export default class ThirdPersonCamera extends THREE.Group {
    public readonly camera: THREE.PerspectiveCamera;

    private readonly yawPivot = new THREE.Object3D();
    private readonly pitchPivot = new THREE.Object3D();

    private readonly parameters = {
        cameraRadius: 4,
        cameraSensitivity: 0.008,
        cameraSmoothing: 14,
        cameraMinPitch: -1.0, // prevent seeing upside down
        cameraMaxPitch: 0, // prevent going through ground
    }

    private _yaw = 0;
    private _pitch = 0.3;

    private targetYaw = 0;
    private targetPitch = 0;

    public constructor(gui = false) {
        super();

        const width = window.innerWidth;
        const height = window.innerHeight;

        this.camera = new THREE.PerspectiveCamera(100, width / height, 0.01, 10000);
        this.add(this.yawPivot);
        this.yawPivot.add(this.pitchPivot);

        this.camera.position.set(0, 0, this.parameters.cameraRadius);
        this.pitchPivot.add(this.camera);

        WorldManager.renderer.domElement.addEventListener('mousemove', this.onMouseMove);

        WorldManager.addAnimationCallback(this.update);
        WorldManager.setCamera(this.camera);

        if (gui) this.bindGUI();
    }

    private bindGUI() {
        const className: string = Object.getPrototypeOf(this).constructor.name;
        const f = WorldManager.gui.addFolder(className);
        f.add(this.parameters, 'cameraSensitivity', 0, 0.05, 0.001);
        //f.add(this.parameters, 'cameraSmoothing', 0, 30, 0.1);
        f.add(this.parameters, 'cameraRadius').onChange(() => {
            this.camera.position.z = Math.abs(this.parameters.cameraRadius);
        });
    }

    private onMouseMove = (e: MouseEvent) => {
        if (e.buttons !== 1) return;

        this.targetYaw -= e.movementX * this.parameters.cameraSensitivity;
        this.targetPitch -= e.movementY * this.parameters.cameraSensitivity;

        this.targetPitch = THREE.MathUtils.clamp(
            this.targetPitch,
            this.parameters.cameraMinPitch,
            this.parameters.cameraMaxPitch
        );
    };

    private update = (delta: number) => {
        this._yaw = THREE.MathUtils.damp(
            this._yaw,
            this.targetYaw,
            this.parameters.cameraSmoothing,
            delta
        );

        this._pitch = THREE.MathUtils.damp(
            this._pitch,
            this.targetPitch,
            this.parameters.cameraSmoothing,
            delta
        );

        this.yawPivot.rotation.y = this._yaw;
        this.pitchPivot.rotation.x = this._pitch;
    };

    public get yaw() {
        return this.targetYaw;
    }

    public get pitch() {
        return this.targetPitch;
    }
}
