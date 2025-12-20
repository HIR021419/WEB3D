import * as THREE from "three";

export default class TextureLoaderCustom {
    private static readonly loader = new THREE.TextureLoader()

    public static async load(path: string): Promise<THREE.Texture> {
        return new Promise((resolve, reject) => {
            this.loader.load(
                path,
                resolve,
                undefined,
                (error) => {
                    console.error(`[TextureLoader] Failed to load: ${path}`, error);
                    reject(error);
                }
            );
        })
    }
}