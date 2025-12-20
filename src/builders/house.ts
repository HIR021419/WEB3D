import * as THREE from "three";
import TextureLoaderCustom from "@/utils/textureLoaderCustom.ts";
import RoofBird from "@/builders/roofBird.ts";
import type {Interactable} from "@/builders/interactable.ts";
import WorldManager from "@/worldManager.ts";
import ModelLoaderCustom from "@/utils/modelLoaderCustom.ts";

export default class House extends THREE.Group implements Interactable{
    private readonly owner: string;
    private readonly parameter = {
        // TODO add parameter for gui
        birdRotationSpeed: 2.0,
        houseScaleMultiplier: 1.0,
        roofColor: 0xc04657,
        wallsColor: 0xffffff,
    }

    public constructor(
        position: THREE.Vector3,
        owner: string,
        bird = RoofBird.NONE,
        gui = false,
        size?: THREE.Vector3,
        rotation?: THREE.Vector3
    ) {
        super();
        this.owner = owner;

        void this.buildWalls(gui);
        void this.buildDoor();
        void this.buildRoof(gui);
        void this.addBird(bird, gui);

        this.position.copy(position);
        if (size) this.scale.copy(size.multiplyScalar(this.parameter.houseScaleMultiplier));
        if (rotation) this.rotation.setFromVector3(rotation);

        WorldManager.instance.scene.add(this);

        if (gui) {
            WorldManager.instance.gui.add(this.parameter, 'houseScaleMultiplier').onChange(() => {
                const baseScale = new THREE.Vector3(1,1,1);
                this.scale.copy(baseScale.multiplyScalar(this.parameter.houseScaleMultiplier));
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
            color: this.parameter.wallsColor,
            aoMap,
            map,
            normalMap,
            roughnessMap
        });
        const geometry = new THREE.BoxGeometry(2,1.5,2);

        this.add(new THREE.Mesh(geometry, material));

        if (gui) {
            WorldManager.instance.gui.addColor(this.parameter, 'wallsColor').onChange(() => {
                material.color.set(this.parameter.wallsColor);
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
            color: this.parameter.roofColor,
        });
        const geometry = new THREE.ConeGeometry(1.7,0.5);
        const roof = new THREE.Mesh(geometry, material)

        roof.position.set(0,1, 0);

        this.add(roof);

        if (gui) {
            WorldManager.instance.gui.addColor(this.parameter, 'roofColor').onChange(() => {
                material.color.set(this.parameter.roofColor);
            })
        }
    }

    private async addBird(bird: RoofBird, gui: boolean) {
        if (bird === RoofBird.NONE) return;

        const path = "/static/models/" + (bird === RoofBird.PARROT ? "Parrot.glb" : "Flamingo.glb");
        const { gltf, animMixer } = await ModelLoaderCustom.load(path);
        gltf.scene.scale.set(0.01,0.01,0.01);
        gltf.scene.rotation.y = Math.PI / 2;

        gltf.scene.position.set(0,2, 2);

        const flyingParrot = new THREE.Group();
        flyingParrot.add(gltf.scene);
        this.add(flyingParrot);

        animMixer.clipAction(gltf.animations[0])?.play();

        WorldManager.instance.addAnimationCallback((delta) => {
            const currentYRotation = flyingParrot.rotation.y;
            flyingParrot.rotation.y = (currentYRotation + delta * this.parameter.birdRotationSpeed) % (Math.PI * 2);
        })

        if (gui) {
            WorldManager.instance.gui.add(this.parameter, 'birdRotationSpeed', 0, 30, 1);
        }
    }

    public interact() {
        console.log(`This house belongs to ${this.owner}`);
    }
}