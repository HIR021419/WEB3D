import * as THREE from "three";
import Vector3 from "@/utils/Vector3.ts";
import WorldManager from "@/worldManager.ts";

// TODO
export class Bullet extends THREE.Group {
    private static availableBullets: Bullet[] = [];
    private model: THREE.Object3D;
    private canInteract: boolean = true;

    private parameters = {
        bulletColor: 0xe2fb65,
        lifeTime: 20, // secondes
        speed: 1, // unit/frame
        baseRadius: 0.5,
        baseScaleFactor: 0.05,
    }

    public static shootBullet(initialPosition: Vector3, target: THREE.Object3D, ): void {
        const bullet: Bullet = this.availableBullets.pop() ?? new Bullet();
        bullet.reset();
        bullet.position.copy(initialPosition);
        bullet.lookAt(target.position);
        bullet.shoot()
    }

    private constructor() {
        super();

        this.model = new THREE.Group();
        const bulletMaterial = new THREE.MeshBasicMaterial({
            color: this.parameters.bulletColor,
        });
        const baseGeometry = new THREE.CylinderGeometry(this.parameters.baseRadius, this.parameters.baseRadius, 5);
        const topGeometry = new THREE.ConeGeometry(this.parameters.baseRadius, 2);
        const base = new THREE.Mesh(baseGeometry, bulletMaterial);
        this.model.add(base);
        const top = new THREE.Mesh(topGeometry, bulletMaterial);
        top.position.y += base.geometry.parameters.height / 2 + top.geometry.parameters.height / 2;
        this.model.add(top);
        this.add(this.model);

        this.scale.setScalar(this.parameters.baseScaleFactor);

        WorldManager.addObjectToScene(this);
    }

    private reset(): void {
        this.visible = true;
        this.canInteract = true;
        this.model.position.copy(Vector3.Zero);
    }

    private shoot(): void {
        // add to WorldManager interact detection
        // add to WorldManager moving animation
        // add to WorldManager lifeCycle
    }

    private disable(): void {
        this.visible = false;
        this.canInteract = false;
        // remove loops from WorldManager
    }
}