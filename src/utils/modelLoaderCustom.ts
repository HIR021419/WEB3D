import * as THREE from "three";
import { GLTFLoader, type GLTF } from 'three/addons/loaders/GLTFLoader.js';
import WorldManager from "@/worldManager.ts";

export default class ModelLoaderCustom {
    private static readonly gltfLoader = new GLTFLoader();

    public static async load(path: string): Promise<{gltf: GLTF, animMixer: THREE.AnimationMixer}> {
        return new Promise((resolve, reject) => {
            this.gltfLoader.loadAsync(path).then((gltf) => {
                const animMixer = new THREE.AnimationMixer(gltf.scene);
                WorldManager.instance.addAnimationCallback((delta) => {
                    animMixer.update(delta);
                });
                console.info(`Loaded model ${path}`);
                resolve({gltf, animMixer});
            }).catch((error) => {
                reject(error);
            });
        })
    }
}