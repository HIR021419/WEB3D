import * as THREE from "three";
import TextureLoaderCustom from "@/utils/textureLoaderCustom.ts";
import RoofBird from "@/builders/roofBird.ts";
import type {Interactable} from "@/builders/interactable.ts";
import WorldManager from "@/worldManager.ts";
import ModelLoaderCustom from "@/utils/modelLoaderCustom.ts";
import Vector3 from "@/utils/Vector3.ts";

export default class House extends THREE.Group implements Interactable{
    private readonly owner: string;
    private readonly parameters = {
        birdRotationSpeed: 2.0,
        houseBaseScaleMultiplier: 1.0,
        birdBaseScaleMultiplier: 0.01,
        roofColor: 0xc04657,
        wallsColor: 0xffffff,
    }

    public constructor(
        position: Vector3,
        owner: string,
        bird = RoofBird.NONE,
        gui = false,
        scale?: Vector3,
        rotation?: Vector3
    ) {
        super();
        this.owner = owner;

        void this.buildWalls(gui);
        void this.buildDoor();
        void this.buildRoof(gui);
        void this.addBird(bird, gui);

        this.position.copy(position);
        if (scale) this.scale.copy(scale);
        this.scale.multiplyScalar(this.parameters.houseBaseScaleMultiplier);
        if (rotation) this.rotation.setFromVector3(rotation);

        WorldManager.instance.scene.add(this);

        if (gui) {
            WorldManager.instance.gui.add(this.parameters, 'houseBaseScaleMultiplier').onChange(() => {
                const baseScale = scale ?? Vector3.Zero;
                this.scale.copy(baseScale.multiplyScalar(this.parameters.houseBaseScaleMultiplier));
            })
        }
    }

    private async buildWalls(gui: boolean) {
        const basePath = "/static/textures/house/";
        const [ aoMap, map, normalMap, roughnessMap,] = await Promise.all([
            TextureLoaderCustom.load(basePath + 'ambientOcclusion.jpg'),
            TextureLoaderCustom.load(basePath + 'color.jpg'),
            TextureLoaderCustom.load(basePath + 'normal.jpg'),
            TextureLoaderCustom.load(basePath + 'roughness.jpg'),
        ]);

        const material = new THREE.MeshStandardMaterial({
            color: this.parameters.wallsColor,
            aoMap,
            map,
            normalMap,
            roughnessMap
        });
        const geometry = new THREE.BoxGeometry(2,1.5,2);

        this.add(new THREE.Mesh(geometry, material));

        if (gui) {
            WorldManager.instance.gui.addColor(this.parameters, 'wallsColor').onChange(() => {
                material.color.set(this.parameters.wallsColor);
            })
        }
    }

    private async buildDoor() {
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
        const door = new THREE.Mesh(geometry, material);

        door.position.set(0,-0.3, 1.01);

        this.add(door);
    }

    private async buildRoof(gui: boolean) {
        const material = new THREE.MeshToonMaterial({
            color: this.parameters.roofColor,
        });
        const geometry = new THREE.ConeGeometry(1.7,0.5);
        const roof = new THREE.Mesh(geometry, material)

        roof.position.set(0,1, 0);

        this.add(roof);

        if (gui) {
            WorldManager.instance.gui.addColor(this.parameters, 'roofColor').onChange(() => {
                material.color.set(this.parameters.roofColor);
            })
        }
    }

    private async addBird(bird: RoofBird, gui: boolean) {
        if (bird === RoofBird.NONE) return;

        const path = "/static/models/" + (bird === RoofBird.PARROT ? "Parrot.glb" : "Flamingo.glb");
        const { gltf, anim } = await ModelLoaderCustom.load(path);
        gltf.scene.scale.multiplyScalar(this.parameters.birdBaseScaleMultiplier);
        gltf.scene.rotation.y = Math.PI / 2;

        gltf.scene.position.set(0,2, 2);

        const flyingParrot = new THREE.Group();
        flyingParrot.add(gltf.scene);
        this.add(flyingParrot);

        anim.clipAction(gltf.animations[0])?.play();

        WorldManager.instance.addAnimationCallback((delta) => {
            const currentYRotation = flyingParrot.rotation.y;
            flyingParrot.rotation.y = (currentYRotation + delta * this.parameters.birdRotationSpeed) % (Math.PI * 2);
        })

        if (gui) {
            WorldManager.instance.gui.add(this.parameters, 'birdRotationSpeed', 0, 30, 1);
        }
    }

    public interact() {
        console.log(`This house belongs to ${this.owner}`);
    }
}