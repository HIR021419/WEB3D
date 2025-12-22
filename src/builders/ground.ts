import * as THREE from "three";
import WorldManager from "@/worldManager.ts";

export default class Ground extends THREE.Group{
    private readonly parameters = {
        grassColor: 0x4dc75b,
        roadColor: 0x000000,
        lakeColor: 0x6b94e6,
        roadWidth: 10,
        roadHeight: 100,
        lakeRadius: 20,
    }

    public constructor() {
        super();

        const grass = this.buildGrass();
        this.add(grass);

        const zRoad = this.buildRoad();
        this.add(zRoad);

        const xRoad = this.buildRoad();
        xRoad.rotation.z = Math.PI / 2;
        this.add(xRoad);

        const lake = this.buildLake();
        this.add(lake);

        WorldManager.addObjectToScene(this);
    }

    private buildGrass() {
        const grassMaterial = new THREE.MeshStandardMaterial({
            color: this.parameters.grassColor,
        });
        const grassGeometry = new THREE.PlaneGeometry(1000, 1000);
        const grass = new THREE.Mesh(grassGeometry, grassMaterial);
        grass.position.set(0,-0.2, 0);
        grass.rotation.x = -Math.PI / 2;
        return grass;
    }

    private buildRoad() {
        const roadMaterial = new THREE.MeshStandardMaterial({
            color: this.parameters.roadColor,
        })
        const roadGeometry = new THREE.PlaneGeometry(this.parameters.roadWidth, this.parameters.roadHeight);
        const road = new THREE.Mesh(roadGeometry, roadMaterial);
        road.position.set(0,-0.1, 0);
        road.rotation.x = -Math.PI / 2;
        return road;
    }

    private buildLake() {
        const lakeMaterial = new THREE.MeshStandardMaterial({
            color: this.parameters.lakeColor,
            roughness: 0.2,
            metalness: 0.1,
        });
        const lakeGeometry = new THREE.CircleGeometry(this.parameters.lakeRadius);
        const lake = new THREE.Mesh(lakeGeometry, lakeMaterial);

        lake.rotation.x = -Math.PI / 2;
        lake.position.set(0,-0.1, -80);

        return lake;
    }
}