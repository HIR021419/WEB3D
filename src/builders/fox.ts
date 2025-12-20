import type {Interactable} from "@/builders/interactable.ts";
import type { GLTF } from 'three/addons/loaders/GLTFLoader.js';
import * as THREE from "three";
import ModelLoaderCustom from "@/utils/modelLoaderCustom.ts";
import WorldManager from "@/worldManager.ts";
import Vector3 from "@/utils/Vector3.ts";

export default class Fox extends THREE.Group implements Interactable {
    private _gltf?: GLTF;
    private _anim?: THREE.AnimationMixer;
    private walkAnimation?: THREE.AnimationAction;
    private runAnimation?: THREE.AnimationAction;
    private surveyAnimation?: THREE.AnimationAction;
    // TODO make a clean enum
    private animState: "running" | "walking" | "survey" | "idle" = "idle";
    private currentAnimation?: THREE.AnimationAction;

    private parameters = {
        modelBaseScaleMultiplier: 0.01,
        modelBaseYRotation: Math.PI,
        fadeAnimationDuration: 0.5,
    }

    public constructor(
        position: Vector3,
        scale?: Vector3,
        rotation?: Vector3
    ) {
        super();

        void this.loadGLTF();

        this.position.copy(position);
        if (scale) this.scale.copy(scale);
        this.scale.multiplyScalar(this.parameters.modelBaseScaleMultiplier);
        rotation = rotation ?? Vector3.Zero;
        rotation.y += this.parameters.modelBaseYRotation;
        this.rotation.setFromVector3(rotation);

        WorldManager.instance.scene.add(this);
    }

    private async loadGLTF() {
        const { gltf, anim } = await ModelLoaderCustom.load("/static/models/Fox/glTF/Fox.gltf");
        this._gltf = gltf;
        this._anim = anim;
        this.add(gltf.scene);

        this.surveyAnimation = anim.clipAction(gltf.animations[0]);
        this.walkAnimation = anim.clipAction(gltf.animations[1]);
        this.runAnimation = anim.clipAction(gltf.animations[2]);
    }

    public setAnimState(state: "running" | "walking" | "survey" | "idle") {
        if (state === this.animState) return;
        if (state === "survey" && this.animState !== "idle") return;

        const duration = this.parameters.fadeAnimationDuration;

        let next: THREE.AnimationAction | undefined;

        switch (state) {
            case "survey":
                next = this.surveyAnimation;
                break;
            case "running":
                next = this.runAnimation;
                break;
            case "walking":
                next = this.walkAnimation;
                break;
            case "idle":
                next = undefined;
                break;
        }

        if (this.currentAnimation) this.currentAnimation.fadeOut(duration);
        this.animState = state;
        this.currentAnimation = next;

        if (!next) return;

        next.reset().fadeIn(duration).play();

    }

    public interact() {
        this.setAnimState("survey");
    }

    public get gltf() {
        return this._gltf;
    }

    public get anim() {
        return this._anim;
    }
}