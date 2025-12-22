import * as THREE from "three";
import WorldManager from "@/worldManager.ts";
import Fox, {AnimState} from "@/builders/fox.ts";
import ThirdPersonCamera from "@/camera/thirdPersonCamera.ts";
import Vector3 from "@/utils/Vector3.ts";

export default class Player extends THREE.Group {
    private readonly tpsCamera: ThirdPersonCamera;
    private readonly model: Fox;

    private readonly direction = Vector3.Zero;
    private keys: Record<string, boolean> = {};

    private readonly parameters = {
        walkingSpeed: 4,
        runningSpeed: 8,
        playerRotationSmoothing: 10,
        logPosition: () => console.log(this.position),
    }

    public constructor(gui = false) {
        super();

        this.model = new Fox(Vector3.Zero);
        this.add(this.model);

        this.tpsCamera = new ThirdPersonCamera(gui);
        this.tpsCamera.position.y += 0.5;
        this.add(this.tpsCamera);

        window.addEventListener("keydown", this.onKeyDown);
        window.addEventListener("keyup", this.onKeyUp);

        WorldManager.addObjectToScene(this);
        WorldManager.addAnimationCallback(this.movement);

        if (gui) this.bindGUI();
    }

    private bindGUI() {
        const className: string = Object.getPrototypeOf(this).constructor.name;
        const f = WorldManager.gui.addFolder(className);
        f.add(this.parameters, 'walkingSpeed', 0, 30, 0.1);
        f.add(this.parameters, 'runningSpeed', 0, 30, 0.1);
        //f.add(this.parameters, 'playerRotationSmoothing', 0, 30, 0.1);
        f.add(this.parameters, 'logPosition');
    }

    private onKeyDown = (e: KeyboardEvent) => {
        this.keys[e.code] = true;
    };

    private onKeyUp = (e: KeyboardEvent) => {
        this.keys[e.code] = false;
    };

    private movement = (delta: number) => {
        const oldDirLength = this.direction.length();
        this.direction.set(0, 0, 0);

        if (this.keys["KeyW"] || this.keys["ArrowUp"]) this.direction.add(Vector3.Front);
        if (this.keys["KeyS"] || this.keys["ArrowDown"]) this.direction.add(Vector3.Back);
        if (this.keys["KeyA"] || this.keys["ArrowLeft"]) this.direction.add(Vector3.Left);
        if (this.keys["KeyD"] || this.keys["ArrowRight"]) this.direction.add(Vector3.Right);

        if (this.direction.length() === 0 && oldDirLength === 0) return;
        if (this.direction.length() === 0) {
            this.model.setAnimState("idle");
            return;
        }

        this.direction.normalize();

        const yaw = this.tpsCamera.yaw;
        this.direction.applyAxisAngle(Vector3.Up, yaw);

        const sprinting = this.keys["ShiftLeft"];
        const speed = sprinting ? this.parameters.runningSpeed : this.parameters.walkingSpeed;
        this.position.addScaledVector(this.direction, speed * delta);

        const targetAngle = Math.atan2(this.direction.x, this.direction.z);
        const targetQuat = new THREE.Quaternion().setFromAxisAngle(Vector3.Up, targetAngle);

        this.model.quaternion.slerp( targetQuat, 1 - Math.exp(-this.parameters.playerRotationSmoothing * delta));

        if (sprinting) this.model.setAnimState(AnimState.RUNNING);
        else this.model.setAnimState(AnimState.WALKING);
    };
}