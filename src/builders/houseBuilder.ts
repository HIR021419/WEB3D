import * as THREE from "three";
import TextureLoaderCustom from "@/utils/textureLoaderCustom.ts";
import RoofAnimal from "@/builders/roofAnimal.ts";

export default class HouseBuilder {
    public static async build(
        position: THREE.Vector3,
        gui = false,
        animal = RoofAnimal.NONE,
        size?: THREE.Vector3,
        rotation?: THREE.Vector3,
        owner?: string,
    ): Promise<THREE.Group> {
        const house = new THREE.Group;

        const walls = await this.buildWalls();
        const door = await this.buildDoor();
        door.position.set(0,-0.3, 1.01);
        const roof = await this.buildRoof();
        roof.position.set(0,1, 0);

        // TODO flamingo/parrot

        house.add(walls);
        house.add(door);
        house.add(roof);

        // TODO add animation on animals and owner in console when clicked

        house.position.copy(position);
        if (size) house.scale.copy(size);
        if (rotation) house.rotation.setFromVector3(rotation);
        return house;
    }

    private static async buildWalls() {
        const basePath = "/static/textures/house/";
        const [ aoMap, map, normalMap, roughnessMap,] = await Promise.all([
            TextureLoaderCustom.load(basePath + 'ambientOcclusion.jpg'),
            TextureLoaderCustom.load(basePath + 'color.jpg'),
            TextureLoaderCustom.load(basePath + 'normal.jpg'),
            TextureLoaderCustom.load(basePath + 'roughness.jpg'),
        ]);
        const material = new THREE.MeshStandardMaterial({
            aoMap,
            map,
            normalMap,
            roughnessMap
        });
        const geometry = new THREE.BoxGeometry(2,1.5,2);
        return new THREE.Mesh(geometry, material);
    }

    private static async buildDoor() {
        const basePath = "/static/textures/door/";
        const [alphaMap, aoMap, map, bumpMap, normalMap, roughnessMap, metalnessMap] = await Promise.all([
            TextureLoaderCustom.load(basePath + 'alpha.jpg'),
            TextureLoaderCustom.load(basePath + 'ambientOcclusion.jpg'),
            TextureLoaderCustom.load(basePath + 'color.jpg'),
            TextureLoaderCustom.load(basePath + 'height.jpg'),
            TextureLoaderCustom.load(basePath + 'metalness.jpg'),
            TextureLoaderCustom.load(basePath + 'normal.jpg'),
            TextureLoaderCustom.load(basePath + 'roughness.jpg'),
        ]);
        const material = new THREE.MeshStandardMaterial({
            alphaMap,
            aoMap,
            map,
            bumpMap,
            normalMap,
            roughnessMap,
            metalnessMap,
            transparent: true,
        });
        const geometry = new THREE.BoxGeometry(1,1,0)
        return new THREE.Mesh(geometry, material);
    }

    private static async buildRoof() {
        const material = new THREE.MeshToonMaterial({
            color: 0xc04657,
        });
        const geometry = new THREE.ConeGeometry(1.7,0.5);
        return new THREE.Mesh(geometry, material);
    }
}