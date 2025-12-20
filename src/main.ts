import '@/style.css'
import * as THREE from 'three'
import resizeCanvasToFullScreen from '@/utils/canvasFullscreenResize.ts'
import HouseBuilder from "@/builders/houseBuilder.ts";
import RoofAnimal from "@/builders/roofAnimal.ts";
import WorldManager from "@/worldManager.ts";

window.addEventListener('resize', resizeCanvasToFullScreen)

const house = await HouseBuilder.build(new THREE.Vector3(0,0,-10), RoofAnimal.NONE);
WorldManager.instance.scene.add(house);