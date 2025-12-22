import * as THREE from "three";
import WorldManager from "@/worldManager.ts";
import type {Interactable} from "@/builders/interactable.ts";
import ModelLoaderCustom from "@/utils/modelLoaderCustom.ts";
import Vector3 from "@/utils/Vector3.ts";

export default class Duck extends THREE.Group implements Interactable {
    private readonly parameters = {
        duckBaseScaleMultiplier: 0.3,
        duckBaseYOffset: -0.2,
    }

    private sizeDoubled = false;

    constructor(
        position: Vector3,
        scale?: number,
        rotation?: Vector3
    ) {
        super();

        void this.loadGLTF();

        this.position.copy(position);
        this.scale.setScalar(scale ?? this.parameters.duckBaseScaleMultiplier);
        if (rotation) this.rotation.setFromVector3(rotation);

        WorldManager.addObjectToScene(this);
    }

    private async loadGLTF() {
        try {
            const { gltf } = await ModelLoaderCustom.load("/static/models/Duck/glTF/Duck.gltf");
            gltf.scene.position.y += this.parameters.duckBaseYOffset;
            this.add(gltf.scene);
        } catch (err: any) {
            console.error("Couldn't load Duck model", err);
        }
    }

    public interact() {
        this.sizeDoubled = !this.sizeDoubled;
        this.scale.multiplyScalar( this.sizeDoubled ? 2 : 0.5);
    }
}