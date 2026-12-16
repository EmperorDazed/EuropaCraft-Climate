"use strict";

// ============================================================
// SYNOPTICLAB
// Geographical domain: 30W - 60E, 30N - 90N
// Resolution: 0.25 degrees
// ============================================================

const WEST = -30;
const EAST = 60;
const NORTH = 90;
const SOUTH = 30;
const RESOLUTION = 0.25;

const W = 361;
const H = 241;
const N = W * H;

const $ = id => document.getElementById(id);

const canvas = $("canvas");
const ctx = canvas.getContext("2d");

const raster = document.createElement("canvas");
raster.width = W;
raster.height = H;

const rc = raster.getContext("2d");

// ============================================================
// EMBEDDED GEOGRAPHICAL DATA
// ============================================================

const MASK_DATA = `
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
`;

const PALETTE_DATA = `
CmhoaApwcHAKd3d3CoeHhwmTk5MKm5ubCqOjowqvr68Kurq6CsTExArg4OAK4tflCuXM6grjxeoK4bbqCd2u6ArZmegK5I75Ct6H
8grefPQK3G70Ctlq8grYY/IK1E3yCtA38grNKfIKvx/iCbcY2wqqFswKnRS8CpIYrQqFFp4KZhKHCloShwo2EHcKHBB3Ch4Shwoi
FZYJJRelCigZtQobG8QKHCXOChw3zgocSc4KHFvOChxszgoni84KJ5zOCietzgonvc4JJ87OCifOegomzGYKJsxVCibMNApNzDAK
XMwwCnvMMAqLzDAKoswwCrLMMArBzDAJzMQwCsy8MArMtDAKzKowCsyiMArMmjAKzJMwCsyLMArMgzAKzHkwCsxxMAnMaTAKzGIw
CsxaMArMSjAKzDswCswkJAqlHR0KjhkZCn8WFgp1FRUKbRQUCmYSEgleEBAKWRAQClYPDwpPDg4KRwwMCj8LCwowCAgKKAcHCiEF
BQoZBAQKFgACCRYABAoWAAgKFgALFBYADQ==
`;

const COAST_DATA = `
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
`;

// ============================================================
// DATA DECODING
// ============================================================

function decodeBase64(value) {
    return Uint8Array.from(
        atob(value.replace(/\s/g, "")),
        character => character.charCodeAt(0)
    );
}

function encodeBase64(bytes) {
    let result = "";

    for (let i = 0; i < bytes.length; i += 8192) {
        result += String.fromCharCode(
            ...bytes.subarray(i, i + 8192)
        );
    }

    return btoa(result);
}

function binaryReader(encoded) {
    const bytes = decodeBase64(encoded);

    let position = 0;

    function byte() {
        if (position >= bytes.length) {
            throw new Error("Unexpected end of embedded data.");
        }

        return bytes[position++];
    }

    function unsigned() {
        let value = 0;
        let shift = 0;

        while (shift <= 28) {
            const b = byte();

            value += (b & 127) * Math.pow(2, shift);

            if (!(b & 128)) {
                return value;
            }

            shift += 7;
        }

        throw new Error("Invalid embedded integer.");
    }

    function signed() {
        const v = unsigned();

        return v % 2 === 0
            ? v / 2
            : -(v + 1) / 2;
    }

    return {
        byte,
        unsigned,
        signed,
        remaining: () => bytes.length - position
    };
}

function loadLandMask() {
    const reader = binaryReader(MASK_DATA);

    const output = new Uint8Array(N);

    let position = 0;
    let land = 0;

    while (reader.remaining()) {
        const length = reader.unsigned();

        if (position + length > N) {
            throw new Error("Invalid land-mask length.");
        }

        output.fill(
            land,
            position,
            position + length
        );

        position += length;
        land = 1 - land;
    }

    if (position !== N) {
        throw new Error("Incomplete land mask.");
    }

    return output;
}

function loadTemperaturePalette() {
    const reader = binaryReader(PALETTE_DATA);

    const output = [];

    while (reader.remaining()) {
        const length = reader.unsigned();

        const colour = [
            reader.byte(),
            reader.byte(),
            reader.byte()
        ];

        for (let i = 0; i < length; i++) {
            output.push(colour);
        }
    }

    if (output.length !== 1001) {
        throw new Error("Invalid temperature palette.");
    }

    return output;
}

function loadCoastlines() {
    const reader = binaryReader(COAST_DATA);

    const output = [];

    while (reader.remaining()) {
        const count = reader.unsigned();

        const ring = [];

        let longitude = 0;
        let latitude = 0;

        for (let i = 0; i < count; i++) {
            longitude += reader.signed();
            latitude += reader.signed();

            ring.push([
                longitude / 100,
                latitude / 100
            ]);
        }

        output.push(ring);
    }

    return output;
}

const landMask = loadLandMask();
const temperaturePalette = loadTemperaturePalette();
const coastlines = loadCoastlines();

// ============================================================
// PRECIPITATION PALETTE
// ============================================================

const precipitationPalette = [
    ["None",             [0, 0, 0]],

    ["Rain - light",     [69, 162, 216]],
    ["Rain - medium",    [60, 122, 158]],
    ["Rain - heavy",     [37, 96, 130]],

    ["Sleet - light",    [204, 108, 191]],
    ["Sleet - medium",   [204, 71, 186]],
    ["Sleet - heavy",    [204, 40, 182]],

    ["Snow - light",     [158, 158, 158]],
    ["Snow - medium",    [196, 196, 196]],
    ["Snow - heavy",     [247, 247, 247]],

    ["Thunder",          [255, 216, 0]]
];

// ============================================================
// WEATHER STATE
// ============================================================

function blankFrame() {
    return {
        T: new Int16Array(N),
        P: new Uint8Array(N),
        edited: false
    };
}

let frames = Array.from(
    {length: 24},
    blankFrame
);

let hour = new Date().getUTCHours();

let T = frames[hour].T;
let P = frames[hour].P;

let elevation = null;

let history = [];
let future = [];

let painting = false;
let lastPoint = null;
let hover = null;
let renderScheduled = false;

function clamp(value, minimum, maximum) {
    return Math.max(
        minimum,
        Math.min(maximum, value)
    );
}

function hh(value) {
    return String(value).padStart(2, "0");
}

function status(message) {
    $("status").textContent = message;
}

// ============================================================
// UNDO / REDO
// ============================================================

function snapshot(selectedHour = hour) {
    const frame = frames[selectedHour];

    return {
        hour: selectedHour,
        T: frame.T.slice(),
        P: frame.P.slice(),
        edited: frame.edited
    };
}

function checkpoint() {
    history.push(snapshot());

    if (history.length > 25) {
        history.shift();
    }

    future = [];

    frames[hour].edited = true;

    updateTimeline();
}

function restore(snapshot) {
    frames[snapshot.hour] = {
        T: snapshot.T,
        P: snapshot.P,
        edited: snapshot.edited
    };

    selectHour(snapshot.hour);
}

$("undo").onclick = () => {
    if (!history.length) {
        return;
    }

    const previous = history.pop();

    future.push(snapshot(previous.hour));

    restore(previous);
};

$("redo").onclick = () => {
    if (!future.length) {
        return;
    }

    const next = future.pop();

    history.push(snapshot(next.hour));

    restore(next);
};

// ============================================================
// HOURLY TIMELINE
// ============================================================

function updateTimeline() {
    $("hourLabel").textContent =
        `${hh(hour)}:00 UTC`;

    const editedCount = frames.filter(
        frame => frame.edited
    ).length;

    $("frameStatus").textContent =
        `${editedCount}/24 hours edited` +
        (frames[hour].edited ? " | Edited" : " | Blank");

    $("hour").value = hour;

    $("prevHour").disabled = hour === 0;
    $("nextHour").disabled = hour === 23;
    $("copyPrevious").disabled = hour === 0;

    for (let h = 0; h < 24; h++) {
        const button = $("hourmarks").children[h];

        if (!button) {
            continue;
        }

        button.classList.toggle(
            "active",
            h === hour
        );

        button.classList.toggle(
            "edited",
            frames[h].edited
        );

        button.setAttribute(
            "aria-pressed",
            String(h === hour)
        );
    }
}

function selectHour(value) {
    painting = false;
    lastPoint = null;

    hour = clamp(
        Math.round(Number(value) || 0),
        0,
        23
    );

    T = frames[hour].T;
    P = frames[hour].P;

    updateTimeline();

    if (hover) {
        probe(hover);
    }

    draw();
}

for (let h = 0; h < 24; h++) {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = hh(h);
    button.title = `${hh(h)}:00 UTC`;

    button.onclick = () => selectHour(h);

    $("hourmarks").appendChild(button);
}

$("hour").oninput = () => {
    selectHour($("hour").value);
};

$("prevHour").onclick = () => {
    selectHour(hour - 1);
};

$("nextHour").onclick = () => {
    selectHour(hour + 1);
};

$("copyPrevious").onclick = () => {
    if (hour === 0) {
        return;
    }

    checkpoint();

    T.set(frames[hour - 1].T);
    P.set(frames[hour - 1].P);

    status(
        `Copied ${hh(hour - 1)}:00 to ${hh(hour)}:00 UTC.`
    );

    draw();
};

// ============================================================
// COLOUR LEGENDS
// ============================================================

precipitationPalette.forEach(([name, colour], index) => {
    const option = document.createElement("option");

    option.value = index;
    option.textContent = name;

    $("precip").appendChild(option);

    if (index === 0) {
        return;
    }

    const entry = document.createElement("span");
    const swatch = document.createElement("i");

    swatch.className = "swatch";
    swatch.style.background = `rgb(${colour.join(",")})`;

    entry.append(swatch, name);

    $("precipLegend").appendChild(entry);
});

$("tempLegend").style.background =
    "linear-gradient(to right," +
    temperaturePalette
        .filter((colour, index) => index % 20 === 0)
        .map(colour => `rgb(${colour.join(",")})`)
        .join(",") +
    ")";

// ============================================================
// MAP PROJECTION
// ============================================================

function pixelX(longitude) {
    return (
        (longitude - WEST) /
        (EAST - WEST)
    ) * canvas.width;
}

function pixelY(latitude) {
    return (
        (NORTH - latitude) /
        (NORTH - SOUTH)
    ) * canvas.height;
}

function pointerCoordinates(event) {
    const bounds = canvas.getBoundingClientRect();

    return {
        x: clamp(
            (event.clientX - bounds.left) /
            bounds.width * (W - 1),
            0,
            W - 1
        ),

        y: clamp(
            (event.clientY - bounds.top) /
            bounds.height * (H - 1),
            0,
            H - 1
        )
    };
}

// ============================================================
// MAP RENDERING
// ============================================================

function draw() {
    renderScheduled = false;

    const image = rc.createImageData(W, H);
    const pixels = image.data;

    const showElevation =
        $("showElev").checked && elevation !== null;

    const showPrecipitation =
        $("overlay").checked;

    const differentiateOcean =
        $("ocean").checked;

    for (let i = 0; i < N; i++) {
        let colour = temperaturePalette[
            clamp(T[i] + 500, 0, 1000)
        ];

        if (showElevation) {
            const height = clamp(
                elevation[i] / 3500,
                0,
                1
            );

            colour = landMask[i]
                ? [
                    55 + 190 * height,
                    88 + 150 * height,
                    62 + 150 * height
                ]
                : [31, 66, 96];

        } else if (showPrecipitation && P[i] > 0) {
            colour = precipitationPalette[P[i]][1];
        }

        const factor =
            differentiateOcean && !landMask[i]
                ? 0.82
                : 1;

        const offset = i * 4;

        pixels[offset] = colour[0] * factor;
        pixels[offset + 1] = colour[1] * factor;
        pixels[offset + 2] = colour[2] * factor;
        pixels[offset + 3] = 255;
    }

    rc.putImageData(image, 0, 0);

    ctx.imageSmoothingEnabled = true;

    ctx.drawImage(
        raster,
        0,
        0,
        canvas.width,
        canvas.height
    );

    if ($("grid").checked) {
        drawCoordinateGrid();
    }

    if ($("coast").checked) {
        drawCoastlines();
    }

    if (hover) {
        drawBrushOutline();
    }
}

function drawCoordinateGrid() {
    ctx.strokeStyle = "#d8e4ee45";
    ctx.fillStyle = "#f2f5f8";

    ctx.lineWidth = 1;
    ctx.font = "12px system-ui";

    for (let longitude = -20;
         longitude < EAST;
         longitude += 10) {

        const x = pixelX(longitude);

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();

        const label = longitude === 0
            ? "0°"
            : Math.abs(longitude) + "°" +
              (longitude < 0 ? "W" : "E");

        ctx.fillText(label, x + 3, 15);
    }

    for (let latitude = SOUTH;
         latitude <= NORTH;
         latitude += 10) {

        const y = pixelY(latitude);

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();

        ctx.fillText(
            `${latitude}°N`,
            4,
            clamp(y - 4, 28, canvas.height - 4)
        );
    }
}

function drawCoastlines() {
    ctx.strokeStyle = "#10212bd9";
    ctx.lineWidth = 1.6;

    ctx.beginPath();

    for (const ring of coastlines) {
        for (let i = 0; i < ring.length; i++) {
            const [longitude, latitude] = ring[i];

            const x = pixelX(longitude);
            const y = pixelY(latitude);

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
    }

    ctx.stroke();
}

function drawBrushOutline() {
    const radius = Number($("radius").value);

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.5;

    ctx.beginPath();

    ctx.ellipse(
        hover.x / (W - 1) * canvas.width,
        hover.y / (H - 1) * canvas.height,

        radius / (EAST - WEST) * canvas.width,
        radius / (NORTH - SOUTH) * canvas.height,

        0,
        0,
        Math.PI * 2
    );

    ctx.stroke();
}

function requestDraw() {
    if (renderScheduled) {
        return;
    }

    renderScheduled = true;

    requestAnimationFrame(draw);
}

// ============================================================
// GEOGRAPHICAL MASKS
// ============================================================

function allowed(index) {
    const selected = $("mask").value;

    if (selected === "land") {
        return landMask[index] === 1;
    }

    if (selected === "ocean") {
        return landMask[index] === 0;
    }

    return true;
}

// ============================================================
// WEATHER PAINTING
// ============================================================

function paintCell(index, weight) {
    if (!allowed(index)) {
        return;
    }

    if ($("layer").value === "precip") {
        if (weight >= 0.5) {
            P[index] = Number($("precip").value);
        }

        return;
    }

    let temperature = Number($("temp").value) * 10;

    if (!Number.isFinite(temperature)) {
        return;
    }

    const mode = $("mode").value;

    if (mode === "sea") {
        if (!elevation) {
            return;
        }

        const lapseRate = clamp(
            Number($("lapse").value) || 0,
            0,
            15
        );

        const metres = landMask[index]
            ? Math.max(0, elevation[index])
            : 0;

        temperature -= metres * lapseRate / 100;
    }

    if (mode === "add") {
        temperature += T[index];
    }

    T[index] = Math.round(
        clamp(
            T[index] +
            (temperature - T[index]) * weight,
            -500,
            500
        )
    );
}

function brush(point) {
    const radius =
        Number($("radius").value) / RESOLUTION;

    const softness =
        Number($("soft").value) / 100;

    const minX = Math.max(
        0,
        Math.floor(point.x - radius)
    );

    const maxX = Math.min(
        W - 1,
        Math.ceil(point.x + radius)
    );

    const minY = Math.max(
        0,
        Math.floor(point.y - radius)
    );

    const maxY = Math.min(
        H - 1,
        Math.ceil(point.y + radius)
    );

    for (let y = minY; y <= maxY; y++) {
        for (let x = minX; x <= maxX; x++) {
            const distance = Math.hypot(
                x - point.x,
                y - point.y
            ) / radius;

            if (distance > 1) {
                continue;
            }

            const weight = softness === 0
                ? 1
                : clamp(
                    (1 - distance) / softness,
                    0,
                    1
                );

            paintCell(
                y * W + x,
                weight
            );
        }
    }
}

function checkPaint() {
    if (
        $("layer").value === "temp" &&
        $("mode").value === "sea" &&
        !elevation
    ) {
        status(
            "Import an elevation raster before using " +
            "sea-level temperature correction."
        );

        return false;
    }

    $("showElev").checked = false;

    return true;
}

// ============================================================
// MOUSE AND TOUCH CONTROLS
// ============================================================

canvas.onpointerdown = event => {
    if (event.button !== 0 || !checkPaint()) {
        return;
    }

    canvas.setPointerCapture(event.pointerId);

    checkpoint();

    painting = true;

    lastPoint = pointerCoordinates(event);
    hover = lastPoint;

    brush(lastPoint);
    probe(lastPoint);
    requestDraw();
};

canvas.onpointermove = event => {
    const point = pointerCoordinates(event);

    hover = point;

    if (painting && lastPoint) {
        const distance = Math.hypot(
            point.x - lastPoint.x,
            point.y - lastPoint.y
        );

        if (distance >= 0.5) {
            const spacing = Math.max(
                0.5,
                Number($("radius").value) * 1.5
            );

            const steps = Math.max(
                1,
                Math.ceil(distance / spacing)
            );

            for (let i = 1; i <= steps; i++) {
                brush({
                    x: lastPoint.x +
                        (point.x - lastPoint.x) * i / steps,

                    y: lastPoint.y +
                        (point.y - lastPoint.y) * i / steps
                });
            }

            lastPoint = point;
        }
    }

    probe(point);
    requestDraw();
};

function endPainting() {
    painting = false;
    lastPoint = null;
}

canvas.onpointerup = endPainting;
canvas.onpointercancel = endPainting;
canvas.onlostpointercapture = endPainting;

canvas.onpointerleave = () => {
    hover = null;
    requestDraw();
};

$("fill").onclick = () => {
    if (!checkPaint()) {
        return;
    }

    checkpoint();

    for (let i = 0; i < N; i++) {
        paintCell(i, 1);
    }

    draw();
};

// ============================================================
// WEATHER PROBE
// ============================================================

function probe(point) {
    const x = Math.round(point.x);
    const y = Math.round(point.y);

    const index = y * W + x;

    const latitude = NORTH - y * RESOLUTION;
    const longitude = WEST + x * RESOLUTION;

    const lonLabel =
        Math.abs(longitude).toFixed(2) + "°" +
        (longitude < 0 ? "W" : "E");

    const elevationText = elevation
        ? ` | ${Math.round(elevation[index])} m`
        : "";

    $("probe").textContent =
        `${latitude.toFixed(2)}°N, ${lonLabel}` +
        ` | ${(T[index] / 10).toFixed(1)}°C` +
        ` | ${precipitationPalette[P[index]][0]}` +
        ` | ${landMask[index] ? "Land" : "Ocean"}` +
        elevationText;
}

// ============================================================
// CONTROL EVENTS
// ============================================================

$("radius").oninput = () => {
    $("radiusLabel").textContent =
        $("radius").value;

    requestDraw();
};

$("layer").onchange = () => {
    const temperature =
        $("layer").value === "temp";

    $("tempTools").hidden = !temperature;
    $("precipTools").hidden = temperature;
};

for (const id of [
    "grid",
    "coast",
    "ocean",
    "overlay",
    "showElev"
]) {
    $(id).onchange = draw;
}

document.addEventListener("keydown", event => {
    if (
        event.target.matches(
            "input, textarea, select"
        )
    ) {
        return;
    }

    if (event.ctrlKey || event.metaKey) {
        if (event.key.toLowerCase() === "z") {
            event.preventDefault();

            if (event.shiftKey) {
                $("redo").click();
            } else {
                $("undo").click();
            }
        }

        if (event.key.toLowerCase() === "y") {
            event.preventDefault();
            $("redo").click();
        }
    }
});

// ============================================================
// ELEVATION RASTER
// ============================================================

function validateGrid(project) {
    if (
        !project ||
        project.width !== W ||
        project.height !== H ||
        project.resolution !== RESOLUTION ||
        JSON.stringify(project.bounds) !==
            "[-30,30,60,90]"
    ) {
        throw new Error(
            "Incompatible geographical grid."
        );
    }
}

function readElevation(values) {
    if (
        !Array.isArray(values) ||
        values.length !== N ||
        values.some(value =>
            !Number.isFinite(value) ||
            value < -12000 ||
            value > 9000
        )
    ) {
        throw new Error(
            "Invalid elevation raster."
        );
    }

    return Float32Array.from(values);
}

$("elevBtn").onclick = () => {
    $("elevFile").click();
};

$("elevFile").onchange = async () => {
    try {
        const file = $("elevFile").files[0];

        if (!file) {
            return;
        }

        const project = JSON.parse(
            await file.text()
        );

        validateGrid(project);

        elevation = readElevation(
            project.metres
        );

        $("elevStatus").textContent =
            "Elevation loaded: metres above sea level.";

        status(
            "Elevation corrections are available."
        );

        draw();

    } catch (error) {
        status(error.message);

    } finally {
        $("elevFile").value = "";
    }
};

// ============================================================
// FORECAST EXPORT
// ============================================================

function dateValue() {
    const date = $("date").value;

    if (
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !Number.isFinite(Date.parse(date))
    ) {
        throw new Error(
            "Select a valid forecast date."
        );
    }

    return date;
}

function gridMetadata() {
    return {
        bounds: [WEST, SOUTH, EAST, NORTH],
        resolution: RESOLUTION,
        width: W,
        height: H
    };
}

function encodeFields(frame) {
    const temperature = new Uint8Array(N * 2);

    const view = new DataView(
        temperature.buffer
    );

    for (let i = 0; i < N; i++) {
        view.setInt16(
            i * 2,
            frame.T[i],
            true
        );
    }

    return {
        temperature: encodeBase64(temperature),
        precipitation: encodeBase64(frame.P)
    };
}

function hourProject() {
    return {
        format: "synopticlab-1",

        name:
            $("name").value.trim() ||
            "Untitled forecast",

        validTime:
            dateValue() + "T" + hh(hour) +
            ":00:00Z",

        ...gridMetadata(),

        ...encodeFields(frames[hour])
    };
}

function dayProject() {
    return {
        format: "synopticlab-day-1",

        name:
            $("name").value.trim() ||
            "Untitled forecast",

        date: dateValue(),

        ...gridMetadata(),

        selectedHour: hour,

        frames: frames.map((frame, h) => ({
            hour: h,
            edited: frame.edited,
            ...encodeFields(frame)
        })),

        ...(elevation
            ? {elevation: Array.from(elevation)}
            : {})
    };
}

function download(project, filename) {
    const blob = new Blob(
        [JSON.stringify(project)],
        {type: "application/json"}
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);

    link.click();
    link.remove();

    setTimeout(
        () => URL.revokeObjectURL(url),
        1000
    );
}

$("export").onclick = () => {
    try {
        download(
            dayProject(),
            `weather-${dateValue()}-24h.json`
        );

        status(
            "Exported all 24 forecast hours."
        );

    } catch (error) {
        status(error.message);
    }
};

$("exportHour").onclick = () => {
    try {
        download(
            hourProject(),
            `weather-${dateValue()}-${hh(hour)}00Z.json`
        );

        status(
            `Exported ${hh(hour)}:00 UTC.`
        );

    } catch (error) {
        status(error.message);
    }
};

// ============================================================
// FORECAST IMPORT
// ============================================================

function readFields(project) {
    if (
        typeof project.temperature !== "string" ||
        typeof project.precipitation !== "string"
    ) {
        throw new Error(
            "Missing weather fields."
        );
    }

    const temperature = decodeBase64(
        project.temperature
    );

    const precipitation = decodeBase64(
        project.precipitation
    );

    if (
        temperature.length !== N * 2 ||
        precipitation.length !== N
    ) {
        throw new Error(
            "Invalid weather field dimensions."
        );
    }

    const view = new DataView(
        temperature.buffer
    );

    const decodedTemperature =
        new Int16Array(N);

    for (let i = 0; i < N; i++) {
        decodedTemperature[i] = view.getInt16(
            i * 2,
            true
        );

        if (
            decodedTemperature[i] < -500 ||
            decodedTemperature[i] > 500 ||
            precipitation[i] >=
                precipitationPalette.length
        ) {
            throw new Error(
                "Invalid weather field value."
            );
        }
    }

    return {
        T: decodedTemperature,
        P: precipitation,
        edited: project.edited !== false
    };
}

function installProject(project) {
    validateGrid(project);

    const name = typeof project.name === "string"
        ? project.name.slice(0, 80)
        : "Untitled forecast";

    if (project.format === "synopticlab-day-1") {
        if (
            !/^\d{4}-\d{2}-\d{2}$/.test(project.date) ||
            !Number.isFinite(Date.parse(project.date)) ||
            !Array.isArray(project.frames) ||
            project.frames.length !== 24
        ) {
            throw new Error(
                "Invalid daily forecast."
            );
        }

        const importedFrames =
            project.frames.map((frame, h) => {
                if (frame.hour !== h) {
                    throw new Error(
                        "Invalid forecast hour sequence."
                    );
                }

                return readFields(frame);
            });

        const importedElevation =
            project.elevation === undefined
                ? null
                : readElevation(project.elevation);

        frames = importedFrames;
        elevation = importedElevation;

        $("date").value = project.date;
        $("name").value = name;

        $("elevStatus").textContent = elevation
            ? "Elevation loaded from forecast."
            : "No elevation raster loaded.";

        history = [];
        future = [];

        selectHour(project.selectedHour);

        return;
    }

    if (
        project.format !== "synopticlab-1" ||
        typeof project.validTime !== "string" ||
        !Number.isFinite(
            Date.parse(project.validTime)
        )
    ) {
        throw new Error(
            "Unsupported forecast format."
        );
    }

    const importedFrame = readFields(project);

    const iso = new Date(
        project.validTime
    ).toISOString();

    const importedDate = iso.slice(0, 10);
    const importedHour = Number(
        iso.slice(11, 13)
    );

    if ($("date").value !== importedDate) {
        frames = Array.from(
            {length: 24},
            blankFrame
        );

        history = [];
        future = [];

    } else {
        history.push(
            snapshot(importedHour)
        );

        if (history.length > 25) {
            history.shift();
        }

        future = [];
    }

    frames[importedHour] = importedFrame;

    $("date").value = importedDate;
    $("name").value = name;

    selectHour(importedHour);
}

$("import").onclick = () => {
    $("file").click();
};

$("file").onchange = async () => {
    try {
        const file = $("file").files[0];

        if (!file) {
            return;
        }

        if (file.size > 16 * 1024 * 1024) {
            throw new Error(
                "Forecast exceeds 16 MiB."
            );
        }

        const project = JSON.parse(
            await file.text()
        );

        installProject(project);

        status(
            "Forecast imported successfully."
        );

    } catch (error) {
        status(error.message);

    } finally {
        $("file").value = "";
    }
};

// ============================================================
// OPTIONAL REMOTE SUBMISSION API
// ============================================================

const STATIC_HOST =
    location.protocol === "file:" ||
    location.hostname.endsWith(".github.io");

async function remoteRequest(url, options) {
    if (STATIC_HOST) {
        throw new Error(
            "Static hosting has no submission server. " +
            "Export your forecast as JSON instead."
        );
    }

    const response = await fetch(
        url,
        options
    );

    let data;

    try {
        data = await response.json();

    } catch {
        throw new Error(
            "Remote submission API unavailable."
        );
    }

    if (!response.ok) {
        throw new Error(
            data.error || "Remote request failed."
        );
    }

    return data;
}

$("save").onclick = async () => {
    $("save").disabled = true;

    try {
        const result = await remoteRequest(
            "/api/projects",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(hourProject())
            }
        );

        $("code").value = result.code;

        status(
            "Submitted for review. Retrieval code: " +
            result.code
        );

    } catch (error) {
        status(error.message);

    } finally {
        $("save").disabled = STATIC_HOST;
    }
};

$("load").onclick = async () => {
    try {
        const code = $("code").value.trim();

        if (!code) {
            throw new Error(
                "Enter a retrieval code."
            );
        }

        const result = await remoteRequest(
            "/api/projects?code=" +
            encodeURIComponent(code)
        );

        installProject(result.project);

        status(
            "Forecast retrieved. Status: " +
            result.status
        );

    } catch (error) {
        status(error.message);
    }
};

// ============================================================
// INITIALISATION
// ============================================================

$("date").value =
    new Date().toISOString().slice(0, 10);

if (STATIC_HOST) {
    $("save").disabled = true;
    $("load").disabled = true;
    $("code").disabled = true;

    $("save").title =
        "Requires a deployed server-side API.";

    status(
        "Static mode. Drawing and local saves are available. " +
        "Initial weather fields are blank."
    );

} else {
    status(
        "Ready. Initial weather fields are blank."
    );
}

updateTimeline();
draw();
