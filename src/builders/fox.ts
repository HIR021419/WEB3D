import type {Interactable} from "@/builders/interactable.ts";
import * as THREE from "three";
import ModelLoaderCustom from "@/utils/modelLoaderCustom.ts";
import WorldManager from "@/worldManager.ts";
import Vector3 from "@/utils/Vector3.ts";

export default class Fox extends THREE.Group implements Interactable {
    private animationsMap: Map<AnimState, THREE.AnimationAction> = new Map();
    private animState: AnimState = AnimState.IDLE;
    private currentAnimation?: THREE.AnimationAction;

    private parameters = {
        modelBaseScaleMultiplier: 0.01,
        modelBaseYRotation: Math.PI,
        fadeAnimationDuration: 0.5,
    }

    public constructor(
        position: Vector3,
        scale?: number,
        rotation?: Vector3
    ) {
        super();

        void this.loadGLTF();

        this.position.copy(position);
        this.scale.setScalar(scale ?? this.parameters.modelBaseScaleMultiplier);
        rotation = rotation ?? Vector3.Zero;
        rotation.y += this.parameters.modelBaseYRotation;
        this.rotation.setFromVector3(rotation);

        WorldManager.addObjectToScene(this);
    }

    private async loadGLTF() {
        try {
            const {gltf, anim} = await ModelLoaderCustom.load("/static/models/Fox/glTF/Fox.gltf");
            this.add(gltf.scene);

            this.animationsMap.set(AnimState.SURVEY, anim.clipAction(gltf.animations[0]));
            this.animationsMap.set(AnimState.WALKING, anim.clipAction(gltf.animations[1]));
            this.animationsMap.set(AnimState.RUNNING, anim.clipAction(gltf.animations[2]));
        } catch (err: any) {
            console.error("Couldn't load fox model", err);
        }
    }

    public setAnimState(state: AnimState) {
        if (state === this.animState) return;

        const duration = this.parameters.fadeAnimationDuration;

        const next = this.animationsMap.get(state);

        if (this.currentAnimation) this.currentAnimation.fadeOut(duration);
        this.animState = state;
        this.currentAnimation = next;

        if (!next) return;

        next.reset().fadeIn(duration).play();
    }

    public interact() {
        if (this.animState === AnimState.SURVEY) this.setAnimState(AnimState.IDLE);
        else if (this.animState === AnimState.IDLE) this.setAnimState(AnimState.SURVEY);
        // we can't interact while the model is moving on purpose
    }
}

export const AnimState = {
    RUNNING: "running",
    WALKING: "walking",
    SURVEY: "survey",
    IDLE: "idle",
}

export type AnimState = (typeof AnimState)[keyof typeof AnimState];