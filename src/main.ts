import '@/style.css'
import * as THREE from 'three'
import resizeCanvasToFullScreen from '@/utils/canvasFullscreenResize.ts'
import House from "@/builders/house.ts";
import RoofBird from "@/builders/roofBird.ts";
import Player from "@/builders/player.ts";

window.addEventListener('resize', resizeCanvasToFullScreen)

new House(new THREE.Vector3(0,1,-10), "yann.lemetayer", RoofBird.PARROT, true);
new Player()