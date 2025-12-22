import * as THREE from 'three';
import WorldManager from "@/worldManager.ts";
import {isInteractable} from "@/builders/interactable.ts";

const raycaster = new THREE.Raycaster();

const onClick = (event: MouseEvent) => {
    const camera = WorldManager.camera;
    if (!camera) return;

    const pointer = new THREE.Vector2(
        (event.x / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1
    );
    raycaster.setFromCamera(pointer, camera);

    const intersects = raycaster.intersectObjects(WorldManager.interactableObjects, true);

    const interactedObjects = new Set<number>();
    for (const intersect of intersects) {
        let obj = intersect.object.parent;
        while (obj && !isInteractable(obj)) obj = obj.parent;

        if (!obj || interactedObjects.has(obj.id)) continue;

        obj.interact();
        interactedObjects.add(obj.id);
    }
}

window.addEventListener('click', onClick);
