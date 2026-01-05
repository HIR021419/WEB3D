import * as THREE from "three";
import Vector3 from "@/utils/Vector3.ts";
import WorldManager from "@/worldManager.ts";

export class Gun extends THREE.Group {
    private parameters = {
        modelBaseScaleMultiplier: 0.1,
        shootingCooldown: 0.5,
        canonColor: 0x6d6b70,
        cannonSupportColor: 0x76757a,
        crossColor: 0xba702c,
    }

    constructor(
        position: Vector3,
        scale?: number,
        rotation?: Vector3
    ) {
        super();

        this.buildModel();

        this.position.copy(position);
        this.scale.setScalar(scale ?? this.parameters.modelBaseScaleMultiplier);
        this.rotation.setFromVector3(rotation ?? Vector3.Zero);

        WorldManager.addObjectToScene(this);
    }

    private buildModel() {
        const canonMaterial = new THREE.MeshBasicMaterial({
            color: this.parameters.canonColor,
        });
        const canonSupportMaterial = new THREE.MeshBasicMaterial({
            color: this.parameters.cannonSupportColor,
        })
        const crossMaterial = new THREE.MeshBasicMaterial({
            color: this.parameters.crossColor,
        })
        const canonGeometry = new THREE.CylinderGeometry(0.5, 0.5, 3.5);
        const crossGeometry = new THREE.BoxGeometry(1, 2, 1);
        const canonSupportGeometry = new THREE.BoxGeometry(0.5, 0.5, 2);
        const canon = new THREE.Mesh(canonGeometry, canonMaterial);
        canon.rotation.x = Math.PI / 2;
        canon.position.set(0, 1, 1.5);
        this.add(canon);
        this.add(new THREE.Mesh(crossGeometry, crossMaterial));
        const canonSupport = new THREE.Mesh(canonSupportGeometry, canonSupportMaterial);
        canonSupport.position.set(0, canon.position.y - canon.geometry.parameters.radiusTop, 2.1);
        this.add(canonSupport);

    }

    public shoot() {
        // setup bullet
        // make shoot anim
    }
}