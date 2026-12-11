let scene = 1;
let lakeTransition = false;
let SeameadowTransition = false;
let lakeDisappeared = 0;
let SeameadowDisappeared = 0;
let urbanTransition = false;
let urbanDisappeared = 0;

let flows = [];
let ripps = [];
let fishes = [];
let music;
let music2;
let music3;
let rain;
let water;
let Seameadow = [];
let buildings = [];
let fallingflowers = [];
let txtX, txtY;
let textDuaration = 0
let textDuration2 = 0;
let txtDuration3 = 0;
let clickCount = 0;
let txtDuration4 = 0;
let txtDuration5 = 0;


async function setup() {

  music = await loadSound("assets/Fragments.mp3");
  rain = await loadSound("assets/Rain.mp3");
  water = await loadSound("assets/water.mp3");
  music2 = await loadSound("assets/Longest-Summer.mp3");
  music3 = await loadSound("assets/Far-Away.mp3");

  music.amp(1.0);
  music2.amp(1.0);
  music3.amp(1.0);
  rain.amp(0.1);
  water.amp(0.8);


  createCanvas(1000, 600);

  for (let i = 0; i < 25; i++) {
    fishes.push(new Fish(random([-30, width + 30]), random(height), 30));
  }


  for (let i = 0; i < 8; i++) {
    ripps.push(new Ripple(random(width), random(height), random(120)));
  }



  while (flows.length < 200) {


    let x = random(width);
    let y = random(height);
    let overlapping = false;

    for (let flower of flows) {

      let dst = dist(x, y, flower.x, flower.y);

      if (dst < flower.size / 2 + 10) {
        overlapping = true;
        break;
      }
    }

    if (overlapping == false) {
      flows.push(new Flower(x, y, 15));

    }

  }

  for (let i = 0; i < 15; i++) {
    Seameadow.push(new grass(map(i, 0, 19, 250, height)));
  }
  for (let i = 0; i < 15; i++) {
    Seameadow.push(new grass(map(i, 0, 19, 250, height)));
  }

  for (let i = 0; i < 20; i++) {
    buildings.push(new building(i * (width / 10) + random(20), 40 + i, random(380, 400), 1));
  }
  for (let i = 0; i < 20; i++) {
    buildings.push(new building(i * (width / 10) + random(20), 100 + i, random(300, 380), 2));
  }
  for (let i = 0; i < 20; i++) {
    buildings.push(new building(i * (width / 10) + random(10, 30), 200 + i, random(180, 330), 3));
  }

  txtX = width / 2;
  txtY = height / 2;
  txtDuration = 300;
  textDuration2 = 0;
  txtDuration3 = 0;
  txtDuration4 = 0;
  txtDuration5 = 0;


  //
}

function draw() {
  background(0);

  if (scene == 1) {
    lakeScene();
  }
  if (scene == 2) {
    SeameadowScene();
  }
  if (scene == 3) {
    urbanScene();
  }
  if (scene == 4) {
    darkScene();
  }





}

function lakeScene() {
  lakeMusic();
  background(255);

  if (lakeTransition) {
    lakeDisappeared += 0.005;
    lakeDisappeared = constrain(lakeDisappeared, 0, 1);
  }

  for (let i = 0; i < height; i++) {
    let amt = map(i, 0, height, 0, 1);

    let lakeColor = lerpColor(
      color(55, 127, 134),
      color(139, 189, 176),
      amt
    );

    let c = lakeColor;

    if (lakeTransition) {
      let SeameadowColor = color(75, 145, 164);

      let c = lerpColor(
        lakeColor,
        SeameadowColor,
        lakeDisappeared
      );
    }



    stroke(c);
    line(0, i, width, i);


  }


  let goneflowers = 0;

  for (let i = 0; i < flows.length; i++) {
    let flower = flows[i];

    if (flower.x < 0 || flower.x > width || flower.y < 0 || flower.y > height) {
      goneflowers++;
    }
  }




  if (goneflowers > 45) {

    for (let i = 0; i < fishes.length; i++) {
      fishes[i].display();
      fishes[i].update();


    }
  }


  for (let i = 0; i < ripps.length; i++) {
    ripps[i].display();
    ripps[i].update();
  }





  for (let i = 0; i < flows.length; i++) {
    flows[i].display();
    flows[i].update();


  }

  if (goneflowers >= 90) {
    lakeTransition = true;
  }





  if (lakeDisappeared == 1) {

    music.stop();
    rain.stop();
    water.stop();

    scene = 2;


  }

}



function lakeMusic() {
  if (!music.isPlaying()) {
    music.loop(true);
    rain.loop(true);
    water.loop(true);

    music.play();
    rain.play();
    water.play();

  }


}

class Ripple {
  constructor(x, y, size) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.alpha = 50;
  }
  update() {
    this.size += 3;
    if (this.size > 120) {
      this.size = 0;
      if (lakeTransition) {
        this.alpha -= 15;
      }

    }

  }
  display() {
    for (let i = 0; i < 3; i++) {
      push()
      noFill();
      stroke(255, this.alpha - i * 30);
      strokeWeight(5);

      circle(this.x, this.y, this.size + i * 45);
      pop()
    }


  }

}


class Flower {
  constructor(x, y, size) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.offset = random(TWO_PI);
    this.x2 = 0;
    this.y2 = 0;
    this.angle = 0;
    this.speed = 0;

  }
  update() {
    this.x += (sin(frameCount) * 0.0001 + this.offset) * 0.03;
    this.y += (sin(frameCount) * 0.01 + this.offset) * 0.03;

    let dst2 = dist(mouseX, mouseY, this.x, this.y);

    if (dst2 < 35) {

      this.x2 = (this.x - mouseX) * 0.6;
      this.y2 = (this.y - mouseY) * 0.6;

      this.speed = lerp(this.speed, 0.3, 0.1);

      if (!water.isPlaying()) {
        water.loop();
      }


    } else {
      this.speed = lerp(this.speed, 0, 0.05)
    }


    this.x += this.x2;
    this.y += this.y2;

    this.x2 *= 0.6;
    this.y2 *= 0.6;

    this.angle += this.speed;

    if (lakeTransition) {
      this.x += (this.x - width / 2) * 0.013;
      this.y += (this.y - height / 2) * 0.013;

      return;
    }
  }

  display() {
    push();
    translate(this.x, this.y);

    rotate(this.angle);
    noStroke()

    for (let i = 0; i < 6; i++) {
      ellipse(0, -10, this.size / 2, this.size);
      rotate(PI / 3);
    }
    fill(255, 255, 200);
    circle(0, 0, this.size);
    pop();


  }



}

class Fish {
  constructor(x, y, size) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.leftturn = random(20, 150);
    this.rightturn = random(width - 150, width - 20);
    this.topturn = random(20, 150);
    this.bottomturn = random(height - 20, height - 150);
    this.directionX = random(1, -1);
    this.directionY = random(1, -1);
    this.color = "tomato";
    this.speed = random(1, 2);
    this.originalSpeed = this.speed;
    this.panicktime = 0;
    this.panick = false;

  }
  update() {
    this.directionX += random(-0.02, 0.02);
    this.directionY += random(-0.02, 0.02);

    this.directionX = constrain(this.directionX, -1, 1);
    this.directionY = constrain(this.directionY, -1, 1);



    this.x += this.speed * this.directionX;
    this.y += this.speed * this.directionY;

    if (this.x < 0) {

      this.directionX = 1;
    }
    if (this.x > width) {
      this.directionX = -1;
    }


    if (this.y < 0) {

      this.directionY = 1;
    }
    if (this.y > height) {
      this.directionY = -1;
    }
    if (mouseIsPressed && dist(mouseX, mouseY, this.x, this.y) < 30 && !this.panick) {
      this.panick = true;
    }
    if (this.panick) {
      this.panicktime++;
      this.directionX += random(-0.08, 0.08);
      this.directionY += random(-0.08, 0.08);
      this.speed *= 1.02;

      if (this.panicktime > 100) {
        this.panick = false;
        this.speed = this.originalSpeed;
        this.panicktime = 0;
      }
    } else {
      this.directionX += random(-0.02, 0.02);
      this.directionY += random(-0.02, 0.02);

      if (lakeTransition) {
        this.x += (this.x - width / 2) * 0.013;
        this.y += (this.y - height / 2) * 0.013;

        return;
      }

    }






  }

  display() {
    push();
    translate(this.x, this.y);

    let angle = atan2(this.directionY, this.directionX);
    rotate(angle);
    noStroke();
    fill(this.color)
    ellipse(0, 0, this.size, this.size * 0.45);
    triangle(-this.size * 0.35, 0, -this.size * 0.8, -this.size * 0.3, -this.size * 0.8, this.size * 0.3);
    pop()



  }
}


function SeameadowScene() {
  background(255);
  SeameadowMusic();

  if (SeameadowTransition) {
    SeameadowDisappeared += 0.005;
    SeameadowDisappeared = constrain(SeameadowDisappeared, 0, 1);
  }

  let topColor = color(190, 224, 235);
  let middleColor = color(132, 195, 207);
  let bottomColor = color(75, 145, 164);

  for (let i = 0; i < height; i++) {
    let amt = map(i, 0, height, 0, 1);
    let c;

    if (amt < 0.5) {
      c = lerpColor(topColor, middleColor, amt * 2);
    } else {
      c = lerpColor(middleColor, bottomColor, (amt - 0.5) * 2);
    }


    if (SeameadowTransition) {
      let urbanColor = color(65, 75, 125);
      c = lerpColor(c, urbanColor, SeameadowDisappeared);
    }

    stroke(c);
    line(0, i, width, i);

    if (SeameadowDisappeared == 1) {
      music2.stop();
      rain.stop();
      water.stop();
      scene = 3;
    }
  }



  for (let i = 0; i < Seameadow.length; i++) {

    Seameadow[i].display();

  }
}

function SeameadowMusic() {
  if (scene == 2) {
    if (!music2.isPlaying()) {
      music.loop(true);
      water.loop(true);

      music2.play();
      water.play();
    }
  }
}




class grass {
  constructor(y) {
    this.x = random(width);
    this.orginaly = y;
    this.newy = 0;
    this.amp = random(45, 70);
    this.noiseValue = 0;
    this.offset = random(1000);
    this.greens = [color(180, 201, 143), color(163, 187, 131), color(145, 173, 124), color(128, 159, 117), color(113, 143, 112), color(104, 127, 112)];
    this.originalColor = [];
    this.flowerColors = [color(245, 190, 200), color(245, 220, 150), color(195, 180, 220), color(170, 205, 235), color(245, 238, 220)];
    this.currentColor = [];
    this.flowerTime = [];
    this.activeFlowerColors = [];
    this.swipe = 0;

  }



  display() {

    for (let i = 0; i < width; i += 13) {
      this.x = i;

      this.freq = this.x * 0.003 + this.offset + frameCount * 0.008;

      let noiseValue = (noise(this.freq) - 0.5) * 2 * this.amp;
      this.newy = this.orginaly + noiseValue;


      let colorIndex = floor(noise(this.x * 0.01 + this.offset * 0.35) * this.greens.length);

      let dst3 = dist(mouseX, mouseY, this.x, this.newy);

      if (this.originalColor[i] === undefined) {
        this.originalColor[i] = this.greens[colorIndex];
        this.flowerTime[i] = 0;
      }


      if (dst3 < 15 && this.flowerTime[i] <= 0) {
        this.activeFlowerColors[i] = random(this.flowerColors);
        this.flowerTime[i] = 50;
        this.swipe++;
        if (this.swipe > 80) {
          SeameadowTransition = true;
        }
      }


      if (this.flowerTime[i] > 0) {
        this.currentColor[i] = this.activeFlowerColors[i];
        this.flowerTime[i]--;
      } else {
        this.currentColor[i] = this.originalColor[i];
      }
      if (SeameadowTransition) {
        fill(red(this.currentColor[i]), green(this.currentColor[i]), blue(this.currentColor[i]), map(SeameadowDisappeared, 0, 1, 255, 0));
      }
      else {

        fill(this.currentColor[i]);
      }

      noStroke();
      circle(this.x, this.newy, 10);
    }

  }
}



function urbanScene() {
  urbanMusic();
  let darkviolet = color(65, 75, 125);
  let lightviolet = color(175, 185, 220);
  for (let i = 0; i < height; i++) {
    let amt3 = map(i, 0, height, 0, 1);
    let c3 = lerpColor(darkviolet, lightviolet, amt3);

    stroke(c3);
    line(0, i, width, i);
  }

  for (let i = 0; i < buildings.length; i++) {
    buildings[i].display();
  }
  for (let i = 0; i < fallingflowers.length; i++) {
    fallingflowers[i].update();
    fallingflowers[i].display();
  }
  if (clickCount >= 35) {
    urbanTransition = true;
  }
  if (urbanTransition) {
    urbanDisappeared += 0.005;
    urbanDisappeared = constrain(urbanDisappeared, 0, 1);
  }

  if (urbanDisappeared >= 1) {
    scene = 4;
  }

}

function urbanMusic() {
  if (scene == 3) {
    if (!music3.isPlaying()) {
      music3.loop(true);

      music3.play();
    }
  }

}

class building {
  constructor(x, alpha, h, layer) {
    this.x = x;

    this.w = random(80, 100);
    this.h = h;
    this.y = height - this.h - 50;
    this.color = color(25, 45, 75, alpha);
    this.layer = layer;
    this.windows = [];
    if (this.layer == 3) {
      for (let windowx = this.x + 12; windowx < this.x + this.w - 12; windowx += 22) {
        for (let windowy = this.y + 12; windowy < this.y + this.h - 12; windowy += 22) {
          this.windows.push(new Window(windowx, windowy));

        }
      }


    }

  }



  display() {
    noStroke();
    fill(this.color);
    rect(this.x, this.y, this.w, this.h);



    fill(255);

    for (let i = 0; i < this.windows.length; i++) {
      this.windows[i].display();
    }

  }

}



class Window {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.click = false;
    this.offset = random(0, 10);


  }
  checkclick() {

    if (!this.click &&
      mouseX > this.x && mouseX < this.x + 10 &&
      mouseY > this.y && mouseY < this.y + 10) {

      this.click = true;

      fallingflowers.push(new Flower2(this.x + 5, this.y + 5, 10));

      clickCount++;



    }
  }
  display() {
    if (!this.click) {

      let brightness = map(sin(frameCount * 0.5 + this.offset), -1, 1, 150, 255);
      let fading = map(urbanDisappeared, 0, 1, 1, 0);


      blendMode(ADD);
      fill(255, 50 * fading);
      rect(this.x - 4, this.y - 4, 13, 13);
      blendMode(BLEND);
      fill(255, brightness * fading);
      rect(this.x, this.y, 8, 8);

    }


  }
}

class Flower2 {
  constructor(x, y, size) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.petalColors = random([color(255, 182, 193), color(200, 162, 230), color(173, 216, 230), color(255)]);
    this.speed = random(1, 3);
    this.angle = 0;
    this.offsetX = random(-5, 5);



  }
  update() {
    this.x += this.offsetX;
    this.y += this.speed;
    this.angle += 0.02;
  }
  display() {
    push();
    translate(this.x, this.y);

    rotate(this.angle);
    noStroke();

    fill(this.petalColors);

    for (let i = 0; i < 6; i++) {
      ellipse(0, -10, this.size / 2, this.size);
      rotate(PI / 3);
    }

    fill(255, 255, 200);
    circle(0, 0, this.size);

    pop();
  }
}

function mousePressed() {
  if (scene == 3) {
    for (let i = 0; i < buildings.length; i++) {
      for (let j = 0; j < buildings[i].windows.length; j++) {
        buildings[i].windows[j].checkclick();
      }
    }
  }
}


function darkScene() {
  background(0);
  if (txtDuration > 0) {
    let a = map(txtDuration, 300, 0, 255, 0);

    fill(255, a);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("Dear Future", txtX, txtY);

    txtDuration--;

    if (txtDuration == 0) {
      txtDuration2 = 300;
    }
    return;

  }

  if (txtDuration2 > 0) {
    let a = map(txtDuration2, 300, 0, 255, 0);

    fill(255, a);
    textAlign(CENTER, CENTER);
    text("May you find relief and peace in the gifts", txtX, txtY);

    txtDuration2--;

    if (txtDuration2 == 0) {
      txtDuration3 = 300;
    }
    return;

  }

  if (txtDuration3 > 0) {

    let a = map(txtDuration3, 300, 0, 255, 0);

    fill(255, a);
    textAlign(CENTER, CENTER);
    text("Always remember what makes life meaningful", txtX, txtY);

    txtDuration3--;

    if (txtDuration3 == 0) {
      txtDuration4 = 300;
    }
    return;

  }

  if (txtDuration4 > 0) {

    let a = map(txtDuration4, 300, 0, 255, 0);

    fill(255, a);
    textAlign(CENTER, CENTER);
    text("Treasure small moments in our lives.", txtX, txtY);

    txtDuration4--;

    if (txtDuration4 == 0) {
      txtDuration5 = 300;
    }
    return;

  }

  if (txtDuration5 > 0) {
    txtDuration5 = 300;
    if (txtDuration5 > 0) {
      let a = map(txtDuration5, 300, 0, 255, 0);

      fill(255, a);
      textAlign(CENTER, CENTER);
      textSize(32);
      text("Credits to the past talented artists-kyu, ", txtX, txtY);
      text(" Avenoir, Kayou, Liecio, and an anonymous audio creator", txtX, txtY + 40);


      txtDuration5--;
      return;

    }
  }
}



