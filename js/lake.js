"use strict";

let font = new FontFace("fnt_main", 'url("/fnt/fnt_main.ttf")');
const grid = {"rows": 12, "columns": 20}
let tiles = {
    187: [],
    188: [],
    204: [],
    206: [],
    223: [],
    226: [],
    244: [],
    178: [],
    179: [],
    189: [],
    197: [],
    198: [],
    199: [],
    203: [],
    204: [],
    207: [],
    208: [],
    209: [],
    214: [],
    216: [],
    217: [],
    218: [],
    219: [],
    223: [],
    225: [],
    227: [],
    228: [],
    229: [],
    127: [],
    128: [],
    129: [],
    136: [],
    137: [],
    138: [],
    139: [],
    146: [],
    147: [],
    148: [],
    149: [],
    156: [],
    157: [],
    158: [],
    159: []
}

let tilekeys = [];
for (let tile in tiles) {
    tilekeys.push(tile);
}
tilekeys = tilekeys.reverse();

// tiling
for (let i = 0; i < grid.rows; i++) {
    for (let j = 0; j < grid.columns; j++) {
        let c = `${j},${i}`;
        if (j < 17 && i > 2 && i < 10) {
            if (i == 6) {
                if (j == 10) tiles[204].push(c);
                else if (j == 1) tiles[216].push(c);
                else if ([5,13].includes(j)) tiles[214].push(c);
                else if ([2,8,15].includes(j)) tiles[203].push(c);
                else tiles[223].push(c);
            } else if (i == 7) {
                if (j == 4) tiles[214].push(c);
                else if ([5,12].includes(j)) tiles[203].push(c);
                else if ([0,9].includes(j)) tiles[204].push(c);
                else if ([7,15].includes(j)) tiles[216].push(c);
                else tiles[223].push(c);
            } else if (i == 8) {
                if ([2,11].includes(j)) tiles[225].push(c);
                else tiles[226].push(c);
            } else tiles[({3: 244, 4: 188, 5: 206, 9: 187})[i]].push(c);
        } else if ([17,18].includes(j) && i > 2 && i < 10) {
            tiles[({3:161+j,4:171+j,5:180+j,6:190+j,7:200+j,8:210+j,9:179})[i]].push(c);
        } else if (j == 19) {
            if (i<5 || i>8) tiles[179].push(c);
            else tiles[({5:199,6:209,7:219,8:229})[i]].push(c);
        }
        if (i == 9 && j < 19) tiles[({0:128,1:127})[j%2]].push(c);
        else if (i > 9 && j < 19) tiles[({0:137,1:136})[(i+j)%2]].push(c);
        else if (i > 8 && j == 19) tiles[({9:129,10:139,11:139})[i]].push(c);
        if (i < 3 && j < 19) tiles[({0:138,1:137})[(i+j)%2]].push(c);
        else if ([3,4].includes(i) && j < 19) {
            if (j%2==1) tiles[147+(i-3)*10].push(c);
            else if ([0,6,10,14].includes(j)) tiles[146+(i-3)*10].push(c);
            else tiles[148+(i-3)*10].push(c);
        }
        else if (i < 5 && j == 19) tiles[({0:139,1:139,2:139,3:149,4:159})[i]].push(c);
    }
}

// palettes
let pal_tiles = {
    '255,177,0': ['255,177,0', '34,40,78'],
    '234,88,0': ['234,88,0', '27,27,78'],
    '171,59,0': ['171,59,0', '27,27,78'],
    '158,149,113': ['158,149,113', '45,61,102'],
    '253,177,0': ['253,177,0', '34,40,78'],
    '255,177,2': ['255,177,2', '34,40,78'],
    '249,90,51': ['249,90,51', '27,27,78'],
    '255,177,1': ['255,177,1', '34,40,78'],
    '251,90,51': ['251,90,51', '27,27,78'],
    '234,145,0': ['234,145,0', '29,30,78'],
    '255,179,0': ['255,179,0', '34,40,78'],
    '247,91,53': ['247,91,53', '29,30,78'],
    '246,88,49': ['246,88,49', '27,27,78'],
    '255,176,0': ['255,176,0', '34,40,78'],
    '121,50,0': ['121,50,0', '16,20,87'],
    '105,14,1': ['105,14,1', '15,28,80'],
    '148,74,0': ['148,74,0', '38,37,84'],
    '115,89,136': ['115,89,136', '28,26,77'],
    '113,87,89': ['113,87,89', '35,36,84'],
    '119,48,0': ['119,48,0', '16,20,87'],
    '113,85,89': ['113,85,89', '35,36,84'],
    '103,12,0': ['103,12,0', '4,0,80'],
    '163,91,89': ['163,91,89', '36,42,104'],
    '221,126,0': ['221,126,0', '0,29,127'],
    '162,91,89': ['162,91,89', '36,42,104'],
    '163,90,89': ['163,90,89', '36,42,104'],
    '148,72,0': ['148,72,0', '38,37,84'],
    '185,117,84': ['185,117,84', '34,56,112'],
    '202,178,139': ['202,178,139', '56,74,119'],
    '202,179,139': ['202,179,139', '56,74,119'],
    '185,119,84': ['185,119,84', '34,56,112'],
    '185,117,86': ['185,117,86', '34,56,112'],
    '187,117,84': ['187,117,84', '34,56,112'],
    '152,110,82': ['152,110,82', '33,56,99'],
    '142,70,0': ['142,70,0', '0,36,95'],
    '185,116,84': ['185,116,84', '34,56,112'],
    '190,204,80': ['190,204,80', '42,55,120'],
    '163,149,69': ['163,149,69', '28,40,104'],
    '140,70,0': ['140,70,0', '0,36,95'],
    '184,117,84': ['184,117,84', '34,56,112'],
    '158,149,115': ['158,149,115', '45,61,102'],
    '254,177,0': ['254,177,0', '34,40,78']
}

let pal_leaves_shaking = {
    '64,96,128': ['64,96,128', '26,38,90'],
    '128,64,64': ['128,64,64', '51,26,64'],
    '64,64,64': ['64,64,64', '26,26,64'],
    '224,128,0': ['224,128,0', '90,51,38'],
    '160,96,64': ['160,96,64', '64,38,64'],
    '128,96,64': ['128,96,64', '51,38,64'],
    '224,192,0': ['224,192,0', '90,77,38']
}

let cols_tiles = [[255, 177, 0], [234, 88, 0], [171, 59, 0], [158, 149, 113], [253, 177, 0], [255, 177, 2], [249, 90, 51], [255, 177, 1], [251, 90, 51], [234, 145, 0], [255, 179, 0], [247, 91, 53], [246, 88, 49], [255, 176, 0], [121, 50, 0], [105, 14, 1], [148, 74, 0], [115, 89, 136], [113, 87, 89], [119, 48, 0], [113, 85, 89], [103, 12, 0], [163, 91, 89], [221, 126, 0], [162, 91, 89], [163, 90, 89], [148, 72, 0], [185, 117, 84], [202, 178, 139], [202, 179, 139], [185, 119, 84], [185, 117, 86], [187, 117, 84], [152, 110, 82], [142, 70, 0], [185, 116, 84], [190, 204, 80], [163, 149, 69], [140, 70, 0], [184, 117, 84], [158, 149, 115], [254, 177, 0]];

let cols_leaves_shaking = [[64,64,64],[64,96,128],[160,96,64],[128,96,64],[128,64,64],[224,128,0],[224,192,0]]

function getNearestColour(cols, c) {
    cols.sort((a, b) => (Math.pow(a[0]-c[0],2) + Math.pow(a[1]-c[1],2) + Math.pow(a[2]-c[2],2)) - (Math.pow(b[0]-c[0],2) + Math.pow(b[1]-c[1],2) + Math.pow(b[2]-c[2],2)))
    let r = cols[0];
    return `${r[0]},${r[1]},${r[2]}`;
}

let canvas = document.createElement("canvas");
canvas.width = 640;
canvas.height = 240;
let scale = visualViewport.height/canvas.height;
canvas.style.position = "absolute";
canvas.style.imageRendering = "pixelated";
canvas.style.scale = scale
canvas.style.top = `${canvas.height/2*(scale-1)}px`;
canvas.style.right = `${canvas.width/2*(scale-1)}px`;
let ctx = canvas.getContext("2d");

function getTile(tile, palswap_id) {
    let tileset = assets.get("spr/bg_towntiles_tileset.png");
    let tmp = ~~(tile/16)
    let oc = document.createElement("canvas");
    oc.width = 20;
    oc.height = 20;
    let octx = oc.getContext("2d");
    octx.drawImage(tileset, (tile-tmp*16)*24+2, tmp*24+2, 20, 20, 0, 0, 20, 20);
    let D = octx.getImageData(0, 0, 20, 20);
    let d = D.data;
    for (let i = 0; i < d.length; i += 4) {
        let nearestcol = getNearestColour(cols_tiles, [d[i],d[i+1],d[i+2]]);
        let newcol = pal_tiles[nearestcol][palswap_id].split(",");
        for (let j = 0; j < newcol.length; j++) {
            d[i+j] = parseInt(newcol[j]);
        }
    }
    octx.putImageData(D, 0, 0);
    return oc
}

let wave_siner = 1

function whatTimeIsIt() {
    let now = new Date();
    let hour = `${(now.getHours()+100).toString().substring(1)}:${(now.getMinutes()+100).toString().substring(1)}:${(now.getSeconds()+100).toString().substring(1)}`;
    if (hour < "07:00:00") {
        return "night";
    } else if (hour < "18:00:00") {
        return "day";
    } else if (hour < "21:00:00") {
        return "evening";
    } else return "night";
}

function getLeavesShaking(timeLeft) {
    let leaves_shaking_spr = assets.get("spr/spr_leaves_shaking.png");
    let leaves_shaking_day = document.createElement("canvas");
    leaves_shaking_day.width = leaves_shaking_spr.width;
    leaves_shaking_day.height = leaves_shaking_spr.height;
    let leaves_shaking_day_ctx = leaves_shaking_day.getContext("2d");
    let leaves_shaking_evening = document.createElement("canvas");
    leaves_shaking_evening.width = leaves_shaking_spr.width;
    leaves_shaking_evening.height = leaves_shaking_spr.height;
    let leaves_shaking_evening_ctx = leaves_shaking_evening.getContext("2d");
    let leaves_shaking_night = document.createElement("canvas");
    leaves_shaking_night.width = leaves_shaking_spr.width;
    leaves_shaking_night.height = leaves_shaking_spr.height;
    let leaves_shaking_night_ctx = leaves_shaking_night.getContext("2d");
    leaves_shaking_day_ctx.font = `16px fnt_main`;
    leaves_shaking_evening_ctx.font = `16px fnt_main`;
    leaves_shaking_night_ctx.font = `16px fnt_main`;
    leaves_shaking_day_ctx.fillStyle = `#a06040`;
    leaves_shaking_evening_ctx.fillStyle = `#d52d09`;
    leaves_shaking_night_ctx.fillStyle = `#a06040`;
    leaves_shaking_day_ctx.drawImage(leaves_shaking_spr, 0, 0);
    leaves_shaking_evening_ctx.drawImage(assets.get("spr/spr_leaves_shaking_sunset.png"), 0, 0);
    leaves_shaking_night_ctx.drawImage(leaves_shaking_spr, 0, 0);
    leaves_shaking_day_ctx.fillText(timeLeft, leaves_shaking_spr.width/8, 16 + leaves_shaking_spr.height/2);
    leaves_shaking_evening_ctx.fillText(timeLeft, leaves_shaking_spr.width/8, 16 + leaves_shaking_spr.height/2);
    leaves_shaking_night_ctx.fillText(timeLeft, leaves_shaking_spr.width/8, 16 + leaves_shaking_spr.height/2);
    let D0 = leaves_shaking_day_ctx.getImageData(0, 0, leaves_shaking_spr.width, leaves_shaking_spr.height);
    let d0 = D0.data;
    let D1 = leaves_shaking_night_ctx.getImageData(0, 0, leaves_shaking_spr.width, leaves_shaking_spr.height);
    let d1 = D1.data;
    for (let i = 0; i < d0.length; i += 4) {
        let newcol0 = pal_leaves_shaking[getNearestColour(cols_leaves_shaking, [d0[i],d0[i+1],d0[i+2]])][0].split(",");
        let newcol1 = pal_leaves_shaking[getNearestColour(cols_leaves_shaking, [d1[i],d1[i+1],d1[i+2]])][1].split(",");
        for (let j = 0; j < newcol0.length; j++) {
            d0[i+j] = parseInt(newcol0[j]);
            d1[i+j] = parseInt(newcol1[j]);
        }
    }
    leaves_shaking_day_ctx.putImageData(D0, 0, 0);
    leaves_shaking_night_ctx.putImageData(D1, 0, 0);
    return {"day": leaves_shaking_day, "evening": leaves_shaking_evening, "night": leaves_shaking_night};
}

function getTiles() {
    let tiles_day = document.createElement("canvas");
    tiles_day.width = 400;
    tiles_day.height = canvas.height;
    let tiles_day_ctx = tiles_day.getContext("2d");
    let tiles_night = document.createElement("canvas");
    tiles_night.width = 400;
    tiles_night.height = canvas.height;
    let tiles_night_ctx = tiles_night.getContext("2d");
    for (let tile of tilekeys) {
        let st0 = getTile(tile, 0);
        let st1 = getTile(tile, 1);
        for (let d of tiles[tile]) {
            let tmp = d.split(",");
            let dt = {"x": parseInt(tmp[0]), "y": parseInt(tmp[1])};
            tiles_day_ctx.drawImage(st0, dt.x*20, dt.y*20);
            tiles_night_ctx.drawImage(st1, dt.x*20, dt.y*20);
        }
    }
    return {"day": tiles_day, "evening": assets.get("spr/spr_lw_beach_bg_sunset_full.png"), "night": tiles_night};
}

function main() {
    document.body.style.overflow = "hidden";
    let timeLeft = calcTime().timeLeft;
    let prevTimeLeft = timeLeft;
    let ls = getLeavesShaking(timeLeft);
    let towntiles = getTiles();
    // draw
    let alpha = 1;
    document.body.appendChild(canvas);
    let time = whatTimeIsIt();
    let prevTime = time;
    setInterval(function () {
        timeLeft = calcTime().timeLeft;
        if (timeLeft !== prevTimeLeft) {
            ls = getLeavesShaking(timeLeft);
        }
        prevTimeLeft = timeLeft;
        time = whatTimeIsIt();
        if (time !== prevTime) {
            ctx.globalAlpha = 0;
        }
        if (ctx.globalAlpha < 1) {
            ctx.globalAlpha += 0.0001;
        }
        prevTime = time;
        ctx.drawImage(towntiles[time], 0, 0);
        let leaves_shaking = ls[time];
        let x = 400;
        let y = 0;
        for (let i = 0; i < leaves_shaking.width; i++) {
            ctx.drawImage(leaves_shaking, i, 0, 1, leaves_shaking.height, x+i+(Math.sin((wave_siner+i)/30)*2), y, 1, leaves_shaking.height);
        }
        wave_siner += 1;
    }, 1000/30);
}

const assets = new Map();
const paths = ["spr/bg_towntiles_tileset.png", "spr/spr_leaves_shaking.png", "spr/spr_lw_beach_bg_sunset_full.png", "spr/spr_leaves_shaking_sunset.png"];

async function load() {
    new Promise((resolve, reject) => {
        let count = 0;
        let goal = paths.length;
        for (let path of paths) {
            let __tmp = path.indexOf("/")
            switch (path.substring(0, __tmp)) {
                case "spr": {
                    let img = new Image();
                    img.src = path;
                    img.onload = function () {
                        assets.set(path, img);
                        count += 1;
                        if (count >= goal) {
                            resolve();
                        }
                    }
                    break;
                }
                case "fnt": {
                    let name = path.substring(__tmp + 1).replace(".ttf", "");
                    let fnt = new FontFace(name, `url(${path})`);
                    fnt.load().then(() => {
                        let fontFace = `<style>@font-face{font-family:"${name}";src:url("${path}");}</style>`;
                        document.head.innerHTML += fontFace;
                        count += 1;
                        if (count >= goal) {
                            resolve();
                        }
                    });
                    break;
                }
                default: break;
            }
        }
    })
    .then(() => {font.load().then(main)})
    .catch((err) => { console.error(err); });
}

document.addEventListener("DOMContentLoaded", load);
