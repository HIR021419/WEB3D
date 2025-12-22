import * as THREE from "three";
import Vector3 from "@/utils/Vector3.ts";
import WorldManager from "@/worldManager.ts";
import type {Interactable} from "@/builders/interactable.ts";

export default class Streetlamp extends THREE.Group implements Interactable{
    private readonly parameters = {
        lightIntensity: 100,
        lightColor: 0xffffff,
        modelBaseScaleMultiplier: 2,
        poleHeight: 5,
        poleRadius: 0.1,
    }

    private readonly light: THREE.PointLight;
    private readonly bulbMaterial: THREE.MeshBasicMaterial;
    private activated = true;

    public constructor(
        position: Vector3,
        scale?: number,
        rotation?: Vector3,
        gui = false,
    ) {
        super();

        const poleMaterial = new THREE.MeshStandardMaterial({
            color: 0x000000,
            metalness: 1,
            roughness: 0,
        });
        const poleGeometry = new THREE.CylinderGeometry(
            this.parameters.poleRadius,
            this.parameters.poleRadius,
            this.parameters.poleHeight
        );
        const pole = new THREE.Mesh(poleGeometry, poleMaterial);
        this.add(pole);

        this.bulbMaterial = new THREE.MeshBasicMaterial({
            color: 0xffffff,
        });
        const bulbGeometry = new THREE.SphereGeometry(this.parameters.poleRadius);
        const bulb = new THREE.Mesh(bulbGeometry, this.bulbMaterial);
        bulb.position.y = this.parameters.poleHeight / 2;
        this.add(bulb);

        this.light = new THREE.PointLight(0xffffff, this.parameters.lightIntensity);
        this.light.position.copy(bulb.position);
        this.add(this.light);

        this.position.copy(position);
        this.scale.setScalar(scale ?? this.parameters.modelBaseScaleMultiplier);
        this.rotation.setFromVector3(rotation ?? Vector3.Zero);

        WorldManager.addObjectToScene(this);

        if (gui) {
            WorldManager.gui.add(this.parameters, 'lightIntensity').onChange(() => {
                this.light.intensity = this.parameters.lightIntensity;
            })
            WorldManager.gui.addColor(this.parameters, 'lightColor').onChange(() => {
                this.light.color = new THREE.Color(this.parameters.lightColor);
            })
        }
    }

    public interact() {
        this.activated = !this.activated;
        this.light.intensity = this.activated ? this.parameters.lightIntensity : 0;
        this.bulbMaterial.color = new THREE.Color(this.activated ? this.parameters.lightColor : 0x000000);
    }
}