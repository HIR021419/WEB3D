import * as THREE from "three";
import TextureLoaderCustom from "@/utils/textureLoaderCustom.ts";
import type {Interactable} from "@/builders/interactable.ts";
import WorldManager from "@/worldManager.ts";
import ModelLoaderCustom from "@/utils/modelLoaderCustom.ts";
import Vector3 from "@/utils/Vector3.ts";
import type GUI from "lil-gui";

export class House extends THREE.Group implements Interactable{
    private readonly owner: string;
    private readonly parameters = {
        birdRotationSpeed: 2.0,
        houseBaseScaleMultiplier: 3.0,
        birdBaseScaleMultiplier: 0.01,
        roofColor: 0xc04657,
        wallsColor: 0xffffff,
    };
    private readonly gui?: GUI;

    public constructor(
        position: Vector3,
        owner: string,
        bird = RoofBird.NONE,
        gui = false,
        rotation?: Vector3,
        scale?: number,
    ) {
        super();
        this.owner = owner;

        if (gui) {
            const className: string = Object.getPrototypeOf(this).constructor.name;
            this.gui = WorldManager.gui.addFolder(className);
            // TODO add offset to all elements instead of moving group to scale cleaner
            this.gui.add(this.parameters, 'houseBaseScaleMultiplier').onChange(() => {
                this.scale.setScalar(this.parameters.houseBaseScaleMultiplier);
            });
        }

        void this.buildWalls();
        void this.buildDoor();
        void this.buildRoof();
        void this.addBird(bird);

        // add y offset to simplify placement on ground
        this.position.copy(position.addScaledVector(Vector3.Up, 2));
        this.scale.setScalar(scale ?? this.parameters.houseBaseScaleMultiplier);
        if (rotation) this.rotation.setFromVector3(rotation);

        WorldManager.addObjectToScene(this);
    }

    private async buildWalls() {
        const basePath = "/static/textures/house/";
        try {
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

            if (this.gui) {
                this.gui.addColor(this.parameters, 'wallsColor').onChange(() => {
                    material.color.set(this.parameters.wallsColor);
                })
            }
        } catch (err: any) {
            console.error("Couldn't load wall texture", err);
        }
    }

    private async buildDoor() {
        const basePath = "/static/textures/door/";
        try {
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
            const geometry = new THREE.PlaneGeometry(1,1)
            const door = new THREE.Mesh(geometry, material);

            door.position.set(0,-0.3, 1.01);

            this.add(door);
        } catch (err: any) {
            console.error("Couldn\'t load door texture", err);
        }
    }

    private async buildRoof() {
        const material = new THREE.MeshToonMaterial({
            color: this.parameters.roofColor,
        });
        const geometry = new THREE.ConeGeometry(1.7,0.5);
        const roof = new THREE.Mesh(geometry, material)

        roof.position.set(0,1, 0);

        this.add(roof);

        if (this.gui) {
            this.gui.addColor(this.parameters, 'roofColor').onChange(() => {
                material.color.set(this.parameters.roofColor);
            })
        }
    }

    private async addBird(bird: RoofBird) {
        if (bird === RoofBird.NONE) return;

        const path = "/static/models/" + (bird === RoofBird.PARROT ? "Parrot.glb" : "Flamingo.glb");
        try {
            const { gltf, anim } = await ModelLoaderCustom.load(path);
            gltf.scene.scale.multiplyScalar(this.parameters.birdBaseScaleMultiplier);
            gltf.scene.rotation.y = Math.PI / 2;

            gltf.scene.position.set(0,2, 2);

            const flyingParrot = new THREE.Group();
            flyingParrot.add(gltf.scene);
            this.add(flyingParrot);

            anim.clipAction(gltf.animations[0])?.play();

            WorldManager.addAnimationCallback((delta) => {
                const currentYRotation = flyingParrot.rotation.y;
                flyingParrot.rotation.y = (currentYRotation + delta * this.parameters.birdRotationSpeed) % (Math.PI * 2);
            })

            if (this.gui) {
                this.gui.add(this.parameters, 'birdRotationSpeed', 0, 30, 1);
            }
        } catch (err: any) {
            console.error(`Couldn't load ${bird}`, err);
        }
    }

    public interact() {
        console.log(`This is the house of ${this.owner}`);
    }
}

export const RoofBird = {
    NONE: 'None',
    PARROT: 'PARROT',
    FLAMINGO: 'FLAMINGO',
}

export type RoofBird = (typeof RoofBird)[keyof typeof RoofBird];
