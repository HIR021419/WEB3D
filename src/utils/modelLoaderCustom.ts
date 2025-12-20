import * as THREE from "three";
import { GLTFLoader, type GLTF } from 'three/addons/loaders/GLTFLoader.js';
import WorldManager from "@/worldManager.ts";

export default class ModelLoaderCustom {
    private static readonly gltfLoader = new GLTFLoader();

    public static async load(path: string): Promise<{gltf: GLTF, anim: THREE.AnimationMixer}> {
        return new Promise((resolve, reject) => {
            this.gltfLoader.loadAsync(path).then((gltf) => {
                const anim = new THREE.AnimationMixer(gltf.scene);
                WorldManager.instance.addAnimationCallback((delta) => {
                    anim.update(delta);
                });

                console.info(`Loaded model ${path}`);

                resolve({gltf, anim});
            }).catch((error) => {
                reject(error);
            });
        })
    }
}