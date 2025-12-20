import * as THREE from 'three'

export default class Vector3 extends THREE.Vector3 {
    public static Up = new THREE.Vector3(0, 1, 0);
    public static Down = new THREE.Vector3(0, -1, 0);
    public static Left = new THREE.Vector3(-1, 0, 0);
    public static Right = new THREE.Vector3(1, 0, 0);
    public static Front = new THREE.Vector3(0, 0, -1);
    public static Back = new THREE.Vector3(0, 0, 1);
    public static Zero = new THREE.Vector3(0, 0, 0);
    public static One = new THREE.Vector3(1, 1, 1);
}