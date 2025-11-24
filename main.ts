/**
 * @author Isaac Biggs
 * @version 1.0.0
 * @date 2025-11-24
 * @fileoverview Calculate width, height and length of a cube from the volume
*/

// variables and constants
const VOLUME: number = 1000;
let height = ((VOLUME/10)/10);
let side_length = ((VOLUME / 10) / 10);
let width = ((VOLUME / 10) / 10);

// display the calculated height/lenght/width
console.log(
  "The length and width and height of a cube with a volume of 1000 mm³ is " + height + " mm." );

console.log("\nDone.");