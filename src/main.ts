import '@/style.css'
import "@/worldManager.ts";
import "@/utils/ClickHandler.ts";
import '@/utils/canvasFullscreenResize.ts'
import { House, RoofBird } from "@/builders/house.ts";
import Player from "@/builders/player.ts";
import Ground from "@/builders/ground.ts";
import Vector3 from "@/utils/Vector3.ts";
import Duck from "@/builders/duck.ts";

new Player(true);

new Ground();
new House(new Vector3(8,0,-8), "yann.lemetayer", RoofBird.PARROT, true);
new House(new Vector3(-8,0,-8), "ines.mathibas", RoofBird.NONE, false);
new House(new Vector3(8,0,8), "alex.blanco", RoofBird.NONE, false, new Vector3(0,Math.PI,0));
new House(new Vector3(-8,0,8), "pierre.maunier", RoofBird.FLAMINGO, false, new Vector3(0,Math.PI,0));

new Duck(new Vector3(-1,0,-60));
new Duck(new Vector3(0,0,-60));
new Duck(new Vector3(1,0,-60));
