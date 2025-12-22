import * as THREE from 'three';
import WorldManager from "@/worldManager.ts";
import EventBus from "@/utils/EventBus.ts";

export default class DayNightCycle extends THREE.Group {
    private readonly parameters = {
        cycleDuration: 20, // seconds (full day)
        sunlightIntensity: 5,
        sunlightColor: 0xfffed6,
        moonlightIntensity: 1,
        moonlightColor: 0xc3cbf9,
        moonRadius: 50,
        sunRadius: 50,
        radius: 1000,
    };

    private readonly sunlight: THREE.DirectionalLight;
    private readonly moonLight: THREE.DirectionalLight;

    private readonly sunBulbMaterial: THREE.MeshBasicMaterial;
    private readonly moonBulbMaterial: THREE.MeshBasicMaterial;

    private time = 0;
    private isDay : boolean = true;

    public constructor(
        rotation?: number,
        gui = false
    ) {
        super();

        this.sunlight = new THREE.DirectionalLight(
            this.parameters.sunlightColor,
            this.parameters.sunlightIntensity
        );
        this.sunlight.target = this;

        this.sunBulbMaterial = new THREE.MeshBasicMaterial({
            color: this.parameters.sunlightColor
        });

        const sunMesh = new THREE.Mesh(
            new THREE.SphereGeometry(this.parameters.sunRadius),
            this.sunBulbMaterial
        );

        sunMesh.add(this.sunlight);
        sunMesh.position.set(this.parameters.radius, 0, 0);
        this.add(sunMesh);

        this.moonLight = new THREE.DirectionalLight(
            this.parameters.moonlightColor,
            this.parameters.moonlightIntensity
        );
        this.moonLight.target = this;

        this.moonBulbMaterial = new THREE.MeshBasicMaterial({
            color: this.parameters.moonlightColor
        });

        const moonMesh = new THREE.Mesh(
            new THREE.SphereGeometry(this.parameters.moonRadius),
            this.moonBulbMaterial
        );

        moonMesh.add(this.moonLight);
        moonMesh.position.set(-this.parameters.radius, 0, 0);
        this.add(moonMesh);

        if (rotation) this.rotation.y = rotation;

        WorldManager.addAnimationCallback(this.update);
        WorldManager.addObjectToScene(this);

        if (gui) {
            const className = Object.getPrototypeOf(this).constructor.name;
            const f = WorldManager.gui.addFolder(className);
            f.addColor(this.parameters, 'moonlightColor').onChange(this.onMoonlightColorChange);
            f.add(this.parameters, 'moonlightIntensity', 0).onChange(this.onMoonlightIntensityChange);
            f.add(this.parameters, 'sunlightIntensity', 0).onChange(this.onSunlightIntensityChange);
            f.addColor(this.parameters, 'sunlightColor').onChange(this.onSunlightColorChange);
            f.add(this.parameters, 'cycleDuration', 0);
        }
    }

    private update = (delta: number) => {
        this.time = (this.time + delta) % this.parameters.cycleDuration;

        this.rotation.z = this.time / this.parameters.cycleDuration * Math.PI * 2;

        const sunWorldPos = new THREE.Vector3();
        const moonWorldPos = new THREE.Vector3();

        this.sunlight.getWorldPosition(sunWorldPos);
        this.moonLight.getWorldPosition(moonWorldPos);

        const sunFactor = Math.max(sunWorldPos.y / this.parameters.radius, 0);
        const moonFactor = Math.max(moonWorldPos.y / this.parameters.radius, 0);

        this.sunlight.intensity =
            sunFactor * this.parameters.sunlightIntensity;

        this.moonLight.intensity =
            moonFactor * this.parameters.moonlightIntensity;

        this.updateDayNightState(sunFactor);
    };

    private updateDayNightState(sunFactor: number) {
        const nowDay = sunFactor > 0.01;

        if (nowDay !== this.isDay) {
            this.isDay = nowDay;

            EventBus.emit("timeChanged", this.isDay);
        }
    }

    private onSunlightIntensityChange = () => {
        this.sunlight.intensity = this.parameters.sunlightIntensity ?? 0;
    }

    private onSunlightColorChange = () => {
        const color = new THREE.Color(this.parameters.sunlightColor);
        this.sunlight.color = color;
        this.sunBulbMaterial.color = color;
    }

    private onMoonlightIntensityChange = () => {
        this.moonLight.intensity = this.parameters.moonlightIntensity;
    }

    private onMoonlightColorChange = () => {
        const color = new THREE.Color(this.parameters.moonlightColor);
        this.moonLight.color = color;
        this.moonBulbMaterial.color = color;
    }
}
