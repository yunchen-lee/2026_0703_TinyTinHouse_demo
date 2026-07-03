// let color_palette = ["#9DADBE", "#5D759A", "#222837", "#945031"];
// let basePalette = ["#78ade5", "#465365"];
let color_palette;
let basePalette;
let padding = 200;


let features_color;
let features_layout;
let features_wave;


function setFeatures() {

    let color_rand = random();
    if (color_rand < 0.3) {
        features_color = "rusty blue"
    } else if (color_rand < 0.8) {
        features_color = "blue"
    } else {
        features_color = "yellow"
    }

    let wave_rand = random();
    if (wave_rand < 0.3) {
        features_wave = "col wave"
    } else if (wave_rand < 0.6) {
        features_wave = "row wave"
    } else if (wave_rand < 0.8) {
        features_wave = "mix wave"
    } else if (wave_rand < 0.9) {
        features_wave = "mix with size"
    } else {
        features_wave = "twins"
    }

    let layout_rand = random();
    if (layout_rand < 0.4) {
        features_layout = "random";
        if (random() < 0.5) features_wave = "col wave"
        else features_wave = "row wave"
    } else if (layout_rand < 0.7) {
        features_layout = "grid"
    } else if (layout_rand < 0.85) {
        features_layout = "yRow"
    } else {
        features_layout = "yRow--"
    }




    console.log(features_color);
    console.log(features_layout);
    console.log(features_wave);

}




async function setup() {
    createCanvas(2000, 1400); // 畫布大小：width, height
    setFeatures()


    // features setting
    if (features_color == "rusty blue") {
        color_palette = ["#9DADBE", "#5D759A", "#222837", "#945031", "#945031", "#945031", "#945031", "#945031"];
        basePalette = ["#945031"];
    } else if (features_color == "blue") {
        color_palette = ["#9DADBE", "#5D759A", "#222837", "#945031"];
        basePalette = ["#78ade5", "#465365"];
    } else {
        color_palette = ["#AACDEF", "#9DADBE", "#EDDBB3", "#5D759A", "#699BE5", "#DFDCD2"];
        basePalette = ["#78ade5", "#465365"];
    }

    background(random(basePalette)); // 背景顏色
    colorMode(HSB);

    // 呼叫自己建立的函式
    // RJ_rect(100, 200, 10, 50, 10, 20, 5);

    if (features_layout == "grid") {
        for (let i = 0; i < 30; i++) {
            for (let j = 0; j < 5; j++) {


                let xCount = 10;
                let yCount = 50;
                let R = 4;
                let xSpan = R * 2;
                let ySpan = R * 2;
                let x = xCount * xSpan * i;
                let y = yCount * ySpan * j;
                RJ_rect(x, y, xCount, yCount, xSpan, ySpan, R);

                await sleep(10);
            }
        }
    }


    if (features_layout == "yRow") {
        let ysum = 0;
        let xsum = 0;
        let yCount = random([10, 30, 60]);

        for (let j = 0; j < 80; j++) {
            let xCount = random(10) * 5;

            let x = xsum;
            let y = ysum;
            let R = 4;
            let xSpan = R * 2;
            let ySpan = R * 2;

            RJ_rect(x, y, xCount, yCount, xSpan, ySpan, R);

            xsum += xCount * xSpan;
            if (xsum > width) {
                ysum += yCount * ySpan;
                yCount = random([10, 30, 60]);
                xsum = 0;

            }
            await sleep(10);

        }
    }

    if (features_layout == "yRow--") {
        let ysum = 0;
        let xsum = 0;
        let yCount = 70;

        for (let j = 0; j < 80; j++) {
            let xCount = random(10) * 5;

            let x = xsum;
            let y = ysum;
            let R = 4;
            let xSpan = R + 2;
            let ySpan = R + 2;

            RJ_rect(x, y, xCount, yCount, xSpan, ySpan, R);

            xsum += xCount * xSpan;
            if (xsum > width) {
                ysum += yCount * ySpan;
                yCount = yCount - 10;
                xsum = 0;

            }
            await sleep(10);

        }
    }





    if (features_layout == "random") {
        let xsum = 0;
        // 使用迴圈繪製 - 底色層
        for (let i = 0; i < 30; i++) {
            let x = xsum;
            let y = 0;
            let xCount = int(random(5, 20));
            let yCount = 350;
            let R = 4;
            let xSpan = R + random(2, 5);
            let ySpan = R + random(3);

            RJ_rect(x, y, xCount, yCount, xSpan, ySpan, R);
            xsum += xCount * xSpan;
            await sleep(10);

        }


        // 使用迴圈重複繪製 - 中間層
        for (let i = 0; i < 200; i++) {
            let x = random(-padding, width);
            let y = random(-padding, height);
            let xCount = int(random(5, 20));
            let yCount = int(random(20, 200));
            let R = 4;
            let xSpan = R + random(2, 5);
            let ySpan = R + random(3);
            RJ_rect(x, y, xCount, yCount, xSpan, ySpan, R);
            await sleep(10);

        }
    }

    // // 繪製電線
    // if (features_obj == "wire") {

    //     for (let i = 0; i < 8; i++) {
    //         strokeWeight(random(2, 4));
    //         noFill();
    //         stroke(random(["#683e1f", "#1c3450"]));
    //         arc(random(-padding, width + padding), random(-padding * 2, -padding), random(width / 2, width), random(400, height), 0, 2 * PI);
    //         await sleep(10);
    //     }
    // }

    if (random() < 0.1) {
        let xsum = 0;
        for (let i = 0; i < 15; i++) {

            let R = 3;
            let xSpan = 2
            let ySpan = R + 2;
            let xCount = 2;
            let yCount = 1000;
            let x = xsum;
            let y = 0;

            RJ_rect(x, y, xCount, yCount, xSpan, ySpan, R);
            RJ_rect(x + 15, y, xCount, yCount, xSpan, ySpan, R);

            xsum += 150;

        }
    }

    // 只畫一次
    noLoop();
}


function draw() {}


// _x: 起始x座標, _y: 起始y座標, _xCount: x方向點點排數, _yCount: y方向點點排數, _xSpan: x方向間距, _ySpan: y方向間距, _R: 點點大小
function RJ_rect(_x, _y, _xCount, _yCount, _xSpan, _ySpan, _R) {

    let mainClr = random(color_palette); // 隨機選一個顏色
    let fade_scale = random(); // 0-1

    let mainHue = hue(mainClr);
    let mainSat = saturation(mainClr);
    let mainBri = brightness(mainClr);

    let lightClr = color(mainHue, mainSat - 10, mainBri + 50); // 將當前顏色調亮
    let waveScl = random();

    // 繪製點點矩陣
    for (let i = 0; i < _xCount; i++) {
        let px = i * _xSpan + _x; // 計算 x 座標
        for (let j = 0; j < _yCount; j++) {
            let py = j * _ySpan + _y; // 計算 y 座標

            let fade_rate = j / _yCount; // 0-1
            fade_rate = map(fade_rate, 0, 1, 0, fade_scale);

            if (random() > fade_rate) {
                push(); // 儲存畫布目前狀態
                translate(px, py); // 移動畫布原點

                fill(mainClr); // 填色

                // fill(lightClr);

                // 控制鐵皮摺痕方向與密度
                if (features_wave == "mix wave") {
                    if (waveScl < 0.5) {
                        fill(abs(sin(px / 10)) < 0.3 ? lightClr : mainClr); // 畫出亮色線條
                    } else {
                        fill(abs(sin(py / 10)) < 0.3 ? lightClr : mainClr); // 畫出亮色
                    }
                }


                if (features_wave == "mix with size") {
                    if (waveScl < 0.3) {
                        fill(abs(sin(px / 10)) < 0.3 ? lightClr : mainClr); // 畫出亮色線條
                    } else if (waveScl < 0.7) {
                        fill(abs(sin(px / 5)) < 0.3 ? lightClr : mainClr); // 畫出亮色線條
                    } else {
                        fill(abs(sin(px / 25)) < 0.3 ? lightClr : mainClr); // 畫出亮色線條
                    }
                }

                if (features_wave == "col wave") {
                    fill(abs(sin(px / 10)) < 0.3 ? lightClr : mainClr); // 畫出亮色線條
                }


                if (features_wave == "row wave") {
                    fill(abs(sin(py / 10)) < 0.3 ? lightClr : mainClr); // 畫出亮色線條
                }
                noStroke(); // 不要外框線
                let r = _R * random(0.8, 1.5) + random(0.6, 0.8);
                circle(0, 0, r); // 


                // 用線條繪製 XX 材質
                if (random() < 0.05) {
                    noFill();
                    stroke(mainClr);
                    strokeWeight(2);
                    line(-r, -r, r, r);
                    line(-r, r, r, -r);
                }

                // 用弧線繪製毛茸茸材質
                if (random() < 0.01) {
                    noFill();
                    stroke(random(color_palette)); // 隨機跳色
                    strokeWeight(2);
                    push();
                    rotate(random(TWO_PI));
                    let arcW = r * 2 * random(0.8, 2);
                    let arcH = r * 2 * random(0.8, 2);
                    arc(-random(r), random(r), arcW, arcH, 0, PI * 1.5);
                    pop();
                }

                pop(); // 回復至畫布先前狀態




            }

        }
    }


}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}