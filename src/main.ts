import '@/style.css';
import "@/utils/ClickHandler.ts";
import '@/utils/canvasFullscreenResize.ts'
import { House, RoofBird } from "@/builders/house.ts";
import Player from "@/builders/player.ts";
import Ground from "@/builders/ground.ts";
import Vector3 from "@/utils/Vector3.ts";
import Duck from "@/builders/duck.ts";
import Streetlamp from "@/builders/streetlamp.ts";
import DayNightCycle from "@/builders/dayNightCycle.ts";
import OrbitalCamera from "@/camera/orbitalCamera.ts";
import {Gun} from "@/builders/gun.ts";

new DayNightCycle(Math.PI/4, true);
new Player(true);
//new OrbitalCamera();

new Ground();

new House(new Vector3(8,0,-8), "yann.lemetayer", RoofBird.PARROT, true);
new House(new Vector3(-8,0,-8), "ines.mathibas", RoofBird.NONE, false);
new House(new Vector3(8,0,8), "alex.blanco", RoofBird.NONE, false, new Vector3(0,Math.PI,0));
new House(new Vector3(-8,0,8), "pierre.maunier", RoofBird.FLAMINGO, false, new Vector3(0,Math.PI,0));

new Duck(new Vector3(-1,0,-60));
new Duck(new Vector3(0,0,-60));
new Duck(new Vector3(1,0,-60));

new Streetlamp(new Vector3(-13,0,-4.8), 1, Vector3.Zero, true);
new Streetlamp(new Vector3(13,0,4.8), 1, Vector3.Zero, true);
new Streetlamp(new Vector3(-13,0,4.8), 1, Vector3.Zero, false);
new Streetlamp(new Vector3(13,0,-4.8), 1, Vector3.Zero, false);
new Streetlamp(new Vector3(-4.8,0,-13), 1, Vector3.Zero, false);
new Streetlamp(new Vector3(4.8,0,-13), 1, Vector3.Zero, false);
new Streetlamp(new Vector3(-4.8,0,13), 1, Vector3.Zero, false);
new Streetlamp(new Vector3(4.8,0,13), 1, Vector3.Zero, false);

new Gun(Vector3.Zero);
