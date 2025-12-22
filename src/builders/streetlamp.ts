import * as THREE from "three";
import Vector3 from "@/utils/Vector3.ts";
import WorldManager from "@/worldManager.ts";
import type {Interactable} from "@/builders/interactable.ts";
import EventBus from "@/utils/EventBus.ts";

export default class Streetlamp extends THREE.Group implements Interactable{
    private readonly parameters = {
        lightIntensity: 100,
        lightColor: 0xffffff,
        modelBaseScaleMultiplier: 2,
        poleHeight: 5,
        poleRadius: 0.1,
        interact: () => this.interact(),
    }

    private readonly light: THREE.PointLight;
    private readonly bulbMaterial: THREE.MeshBasicMaterial;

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
            color: this.parameters.lightColor,
        });
        const bulbGeometry = new THREE.SphereGeometry(this.parameters.poleRadius);
        const bulb = new THREE.Mesh(bulbGeometry, this.bulbMaterial);
        bulb.position.y = this.parameters.poleHeight / 2;
        this.add(bulb);

        this.light = new THREE.PointLight( this.parameters.lightColor, this.parameters.lightIntensity);
        this.light.position.copy(bulb.position);
        this.add(this.light);

        this.position.copy(position);
        this.scale.setScalar(scale ?? this.parameters.modelBaseScaleMultiplier);
        this.rotation.setFromVector3(rotation ?? Vector3.Zero);

        WorldManager.addObjectToScene(this);

        if (gui) this.bindGUI();

        EventBus.on<boolean>('timeChanged', (isDay) => {
            this.interact(!isDay);
        });

        this.interact(false);
    }

    private bindGUI() {
        const className: string = Object.getPrototypeOf(this).constructor.name;
        const f = WorldManager.gui.addFolder(className);
        f.title(className);
        f.add(this.parameters, 'lightIntensity').onChange(this.onLightIntensityChange);
        f.addColor(this.parameters, 'lightColor').onChange(this.onLightColorChange);
        f.add(this.parameters, 'interact');
    }

    public interact(state?: boolean) {
        const activate = state ?? this.light.intensity === 0;
        this.light.intensity = activate ? this.parameters.lightIntensity : 0;
        this.bulbMaterial.color = new THREE.Color(activate ? this.parameters.lightColor : 0x000000);
    }

    private onLightIntensityChange = () => {
        this.light.intensity = this.parameters.lightIntensity;
    }

    private onLightColorChange = () => {
        const color = new THREE.Color(this.parameters.lightColor);
        this.light.color = color;
        this.bulbMaterial.color = color;
    }
}