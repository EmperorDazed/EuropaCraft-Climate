"use strict";

(async function () {

const packed = `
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
XQO1wazNUFugrg3Wvy6evNo=
`;

const bytes = Uint8Array.from(
    atob(packed.replace(/\s/g, "")),
    c => c.charCodeAt(0)
);

const raw = new Uint8Array(
    await new Response(
        new Blob([bytes])
            .stream()
            .pipeThrough(new DecompressionStream("deflate"))
    ).arrayBuffer()
);

if (raw.length !== 90004) {
    throw Error("Embedded geographical data is incomplete.");
}

// ============================================================
// GEOGRAPHICAL DATA
// ============================================================

window.GEO = {
    mask: btoa(
        Array.from(
            raw.subarray(0, 87001),
            c => String.fromCharCode(c)
        ).join("")
    ),

    palette: Array.from(
        {length: 1001},
        (_, i) => Array.from(
            raw.subarray(
                87001 + i * 3,
                87004 + i * 3
            )
        )
    ),

    precip: [
        ["None", [0, 0, 0]],
        ["Rain - light", [69, 162, 216]],
        ["Rain - medium", [60, 122, 158]],
        ["Rain - heavy", [37, 96, 130]],
        ["Sleet - light", [204, 108, 191]],
        ["Sleet - medium", [204, 71, 186]],
        ["Sleet - heavy", [204, 40, 182]],
        ["Snow - light", [158, 158, 158]],
        ["Snow - medium", [196, 196, 196]],
        ["Snow - heavy", [247, 247, 247]],
        ["Thunder", [255, 216, 0]]
    ]
};

const W = 361;
const H = 241;
const N = W * H;
const G = window.GEO;

const $ = id => document.getElementById(id);

const canvas = $("canvas");
const ctx = canvas.getContext("2d");

const raster = document.createElement("canvas");
raster.width = W;
raster.height = H;

const rc = raster.getContext("2d");

// ============================================================
// DATA UTILITIES
// ============================================================

const decode = s => Uint8Array.from(
    atob(s),
    c => c.charCodeAt(0)
);

const encode = a => {
    let s = "";

    for (let i = 0; i < a.length; i += 8192) {
        s += String.fromCharCode(
            ...a.subarray(i, i + 8192)
        );
    }

    return btoa(s);
};

const mask = decode(G.mask);

const clamp = (v, a, b) =>
    Math.max(a, Math.min(b, v));

const status = s => {
    $("status").textContent = s;
};

const hh = h => String(h).padStart(2, "0");

// ============================================================
// WEATHER STATE
// ============================================================

const blank = () => ({
    T: new Int16Array(N),
    P: new Uint8Array(N),
    edited: false
});

let frames = Array.from({length: 24}, blank);

let hour = 0;
let T = frames[0].T;
let P = frames[0].P;

let E = null;

let history = [];
let future = [];

let painting = false;
let last = null;
let hover = null;
let scheduled = false;

// ============================================================
// UNDO AND REDO
// ============================================================

function snapshot(h = hour) {
    const f = frames[h];

    return {
        hour: h,
        T: f.T.slice(),
        P: f.P.slice(),
        edited: f.edited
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

function restore(s) {
    frames[s.hour] = {
        T: s.T,
        P: s.P,
        edited: s.edited
    };

    selectHour(s.hour);
}

$("undo").onclick = () => {
    if (history.length) {
        const s = history.pop();

        future.push(snapshot(s.hour));
        restore(s);
    }
};

$("redo").onclick = () => {
    if (future.length) {
        const s = future.pop();

        history.push(snapshot(s.hour));
        restore(s);
    }
};

// ============================================================
// HOURLY FORECAST TIMELINE
// ============================================================

function updateTimeline() {

    $("hourLabel").textContent =
        hh(hour) + ":00 UTC";

    $("frameStatus").textContent =
        frames.filter(f => f.edited).length +
        "/24 hours edited" +
        (frames[hour].edited ? " | Edited" : " | Blank");

    $("hour").value = hour;

    $("prevHour").disabled = hour === 0;
    $("nextHour").disabled = hour === 23;
    $("copyPrevious").disabled = hour === 0;

    for (let i = 0; i < 24; i++) {

        const b = $("hourmarks").children[i];

        if (b) {
            b.classList.toggle(
                "active",
                i === hour
            );

            b.classList.toggle(
                "edited",
                frames[i].edited
            );

            b.setAttribute(
                "aria-pressed",
                String(i === hour)
            );
        }
    }
}

function selectHour(h) {

    painting = false;
    last = null;

    hour = clamp(
        Math.round(Number(h) || 0),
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

    const b = document.createElement("button");

    b.type = "button";
    b.textContent = hh(h);
    b.title = hh(h) + ":00 UTC";

    b.onclick = () => selectHour(h);

    $("hourmarks").append(b);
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

    if (!hour) {
        return;
    }

    checkpoint();

    T.set(frames[hour - 1].T);
    P.set(frames[hour - 1].P);

    draw();

    status(
        "Copied " + hh(hour - 1) +
        ":00 into " + hh(hour) +
        ":00 UTC."
    );
};

// ============================================================
// COLOUR LEGENDS
// ============================================================

G.precip.forEach(([name, color], i) => {

    const o = document.createElement("option");

    o.value = i;
    o.textContent = name;

    $("precip").append(o);

    if (i) {

        const d = document.createElement("span");
        const b = document.createElement("i");

        b.className = "swatch";
        b.style.background = `rgb(${color})`;

        d.append(b, name);

        $("precipLegend").append(d);
    }
});

$("tempLegend").style.background =
    "linear-gradient(to right," +
    G.palette
        .filter((_, i) => i % 20 === 0)
        .map(c => `rgb(${c})`)
        .join(",") +
    ")";

// ============================================================
// INITIAL FORECAST DATE AND TIME
// ============================================================

$("date").value =
    new Date().toISOString().slice(0, 10);

hour = new Date().getUTCHours();

T = frames[hour].T;
P = frames[hour].P;

updateTimeline();

// ============================================================
// MAP RENDERING
// ============================================================

function draw() {

    scheduled = false;

    const im = rc.createImageData(W, H);
    const a = im.data;

    for (let i = 0; i < N; i++) {

        let col = G.palette[
            clamp(T[i] + 500, 0, 1000)
        ];

        if ($("showElev").checked && E) {

            const e = clamp(E[i] / 3500, 0, 1);

            col = mask[i]
                ? [
                    55 + 190 * e,
                    88 + 150 * e,
                    62 + 150 * e
                ]
                : [31, 66, 96];

        } else if ($("overlay").checked && P[i]) {

            col = G.precip[P[i]][1];
        }

        const f =
            $("ocean").checked &&
            !mask[i] &&
            !($("overlay").checked && P[i])
                ? 0.82
                : 1;

        a[i * 4] = col[0] * f;
        a[i * 4 + 1] = col[1] * f;
        a[i * 4 + 2] = col[2] * f;
        a[i * 4 + 3] = 255;
    }

    rc.putImageData(im, 0, 0);

    ctx.imageSmoothingEnabled = true;

    ctx.drawImage(
        raster,
        0,
        0,
        canvas.width,
        canvas.height
    );

    const px = x =>
        (x + 30) / 90 * canvas.width;

    const py = y =>
        (90 - y) / 60 * canvas.height;

    // Geographical coordinate grid.

    if ($("grid").checked) {

        ctx.strokeStyle = "#d8e4ee45";
        ctx.lineWidth = 1;
        ctx.font = "12px system-ui";
        ctx.fillStyle = "#f2f5f8";

        for (let x = -20; x <= 60; x += 10) {

            const p = px(x);

            ctx.beginPath();
            ctx.moveTo(p, 0);
            ctx.lineTo(p, canvas.height);
            ctx.stroke();

            ctx.fillText(
                x === 0
                    ? "0°"
                    : Math.abs(x) + "°" +
                      (x < 0 ? "W" : "E"),
                p + 3,
                15
            );
        }

        for (let y = 30; y <= 90; y += 10) {

            const p = py(y);

            ctx.beginPath();
            ctx.moveTo(0, p);
            ctx.lineTo(canvas.width, p);
            ctx.stroke();

            ctx.fillText(
                y + "°N",
                4,
                clamp(p - 4, 28, canvas.height - 4)
            );
        }
    }

    // Coastlines derived from the geographical mask.

    if ($("coast").checked) {

        ctx.strokeStyle = "#10212bd9";
        ctx.lineWidth = 1.2;

        ctx.beginPath();

        const sx = canvas.width / W;
        const sy = canvas.height / H;

        for (let y = 0; y < H; y++) {

            for (let x = 0; x < W; x++) {

                const i = y * W + x;

                if (
                    x + 1 < W &&
                    mask[i] !== mask[i + 1]
                ) {
                    ctx.moveTo(
                        (x + 1) * sx,
                        y * sy
                    );

                    ctx.lineTo(
                        (x + 1) * sx,
                        (y + 1) * sy
                    );
                }

                if (
                    y + 1 < H &&
                    mask[i] !== mask[i + W]
                ) {
                    ctx.moveTo(
                        x * sx,
                        (y + 1) * sy
                    );

                    ctx.lineTo(
                        (x + 1) * sx,
                        (y + 1) * sy
                    );
                }
            }
        }

        ctx.stroke();
    }

    // Brush outline.

    if (hover) {

        ctx.strokeStyle = "white";
        ctx.lineWidth = 1.5;

        ctx.beginPath();

        ctx.ellipse(
            hover.x / (W - 1) * canvas.width,
            hover.y / (H - 1) * canvas.height,

            Number($("radius").value) /
                90 * canvas.width,

            Number($("radius").value) /
                60 * canvas.height,

            0,
            0,
            2 * Math.PI
        );

        ctx.stroke();
    }
}

function requestDraw() {

    if (!scheduled) {

        scheduled = true;

        requestAnimationFrame(draw);
    }
}

// ============================================================
// POINTER COORDINATES
// ============================================================

function coord(e) {

    const b = canvas.getBoundingClientRect();

    return {

        x: clamp(
            (e.clientX - b.left) /
            b.width * (W - 1),
            0,
            W - 1
        ),

        y: clamp(
            (e.clientY - b.top) /
            b.height * (H - 1),
            0,
            H - 1
        )
    };
}

// ============================================================
// LAND AND OCEAN MASKING
// ============================================================

function allowed(i) {

    return (
        $("mask").value === "all" ||

        (
            $("mask").value === "land"
                ? mask[i] === 1
                : mask[i] === 0
        )
    );
}

// ============================================================
// TEMPERATURE AND PRECIPITATION PAINTING
// ============================================================

function paintCell(i, w) {

    if (!allowed(i)) {
        return;
    }

    if ($("layer").value === "precip") {

        if (w >= 0.5) {
            P[i] = Number($("precip").value);
        }

        return;
    }

    let v = Number($("temp").value) * 10;

    if (!Number.isFinite(v)) {
        return;
    }

    const m = $("mode").value;

    if (m === "sea") {

        if (!E) {
            return;
        }

        const height = mask[i]
            ? Math.max(0, E[i])
            : 0;

        const lapse = clamp(
            Number($("lapse").value) || 0,
            0,
            15
        );

        v -= height * lapse / 100;
    }

    if (m === "add") {
        v = T[i] + v;
    }

    T[i] = Math.round(
        clamp(
            T[i] + (v - T[i]) * w,
            -500,
            500
        )
    );
}

function brush(p) {

    const r =
        Number($("radius").value) * 4;

    const s =
        Number($("soft").value) / 100;

    for (
        let y = Math.max(0, Math.floor(p.y - r));
        y <= Math.min(H - 1, Math.ceil(p.y + r));
        y++
    ) {

        for (
            let x = Math.max(0, Math.floor(p.x - r));
            x <= Math.min(W - 1, Math.ceil(p.x + r));
            x++
        ) {

            const d = Math.hypot(
                x - p.x,
                y - p.y
            ) / r;

            if (d <= 1) {

                paintCell(
                    y * W + x,

                    s === 0
                        ? 1
                        : clamp((1 - d) / s, 0, 1)
                );
            }
        }
    }
}

// ============================================================
// WEATHER INSPECTION
// ============================================================

function probe(p) {

    const x = Math.round(p.x);
    const y = Math.round(p.y);

    const i = y * W + x;

    $("probe").textContent =
        `${(90 - y / 4).toFixed(2)}°N` +
        ` | ${(-30 + x / 4).toFixed(2)}° longitude` +
        ` | ${(T[i] / 10).toFixed(1)}°C` +
        ` | ${G.precip[P[i]][0]}` +
        ` | ${mask[i] ? "Land" : "Ocean"}` +
        (E ? ` | ${E[i]} m` : "");
}

function checkPaint() {

    if (
        $("layer").value === "temp" &&
        $("mode").value === "sea" &&
        !E
    ) {

        status(
            "Import a numeric elevation grid " +
            "before using sea-level correction."
        );

        return false;
    }

    if ($("showElev").checked) {
        $("showElev").checked = false;
    }

    return true;
}

// ============================================================
// MOUSE AND TOUCH INTERACTION
// ============================================================

canvas.onpointerdown = e => {

    if (e.button !== 0 || !checkPaint()) {
        return;
    }

    canvas.setPointerCapture(e.pointerId);

    checkpoint();

    painting = true;
    last = coord(e);
    hover = last;

    brush(last);
    probe(last);

    requestDraw();
};

canvas.onpointermove = e => {

    const p = coord(e);

    hover = p;

    if (painting && last) {

        const d = Math.hypot(
            p.x - last.x,
            p.y - last.y
        );

        if (d >= 0.5) {

            const n = Math.max(
                1,

                Math.ceil(
                    d / Math.max(
                        0.5,
                        Number($("radius").value) * 1.5
                    )
                )
            );

            for (let j = 1; j <= n; j++) {

                brush({

                    x: last.x +
                        (p.x - last.x) * j / n,

                    y: last.y +
                        (p.y - last.y) * j / n
                });
            }

            last = p;
        }
    }

    probe(p);
    requestDraw();
};

canvas.onpointerup = canvas.onpointercancel = () => {

    painting = false;
    last = null;
};

canvas.onlostpointercapture = () => {

    painting = false;
    last = null;
};

canvas.onpointerleave = () => {

    hover = null;
    requestDraw();
};

// ============================================================
// INTERFACE CONTROLS
// ============================================================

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

$("radius").oninput = () => {

    $("radiusLabel").textContent =
        $("radius").value;

    requestDraw();
};

$("layer").onchange = () => {

    const t = $("layer").value === "temp";

    $("tempTools").hidden = !t;
    $("precipTools").hidden = t;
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

// ============================================================
// FORECAST FILE FORMAT
// ============================================================

function dateValue() {

    const d = $("date").value;

    if (
        !/^\d{4}-\d{2}-\d{2}$/.test(d) ||
        !Number.isFinite(Date.parse(d))
    ) {
        throw Error("Select a valid UTC date.");
    }

    return d;
}

function grid() {

    return {
        bounds: [-30, 30, 60, 90],
        resolution: 0.25,
        width: W,
        height: H
    };
}

function fields(f) {

    const b = new Uint8Array(N * 2);
    const v = new DataView(b.buffer);

    for (let i = 0; i < N; i++) {

        v.setInt16(
            i * 2,
            f.T[i],
            true
        );
    }

    return {
        temperature: encode(b),
        precipitation: encode(f.P)
    };
}

function project() {

    return {

        format: "synopticlab-1",

        name:
            $("name").value.trim() ||
            "Untitled forecast",

        validTime:
            dateValue() +
            "T" + hh(hour) +
            ":00:00Z",

        ...grid(),

        ...fields(frames[hour])
    };
}

function dayProject() {

    return {

        format: "synopticlab-day-1",

        name:
            $("name").value.trim() ||
            "Untitled forecast",

        date: dateValue(),

        ...grid(),

        selectedHour: hour,

        frames: frames.map((f, h) => ({

            hour: h,

            edited: f.edited,

            ...fields(f)
        })),

        ...(E
            ? {elevation: Array.from(E)}
            : {})
    };
}

// ============================================================
// IMPORT VALIDATION
// ============================================================

function validateGrid(p) {

    if (
        !p ||
        p.width !== W ||
        p.height !== H ||
        p.resolution !== 0.25 ||
        JSON.stringify(p.bounds) !==
            "[-30,30,60,90]"
    ) {
        throw Error("Incompatible project grid.");
    }
}

function readFields(p) {

    if (
        typeof p.temperature !== "string" ||
        typeof p.precipitation !== "string" ||
        p.temperature.length !== 232004 ||
        p.precipitation.length !== 116004
    ) {
        throw Error("Invalid field size.");
    }

    const b = decode(p.temperature);
    const r = decode(p.precipitation);

    if (
        b.length !== N * 2 ||
        r.length !== N
    ) {
        throw Error("Invalid field size.");
    }

    const d = new DataView(b.buffer);
    const t = new Int16Array(N);

    for (let i = 0; i < N; i++) {

        t[i] = d.getInt16(
            i * 2,
            true
        );

        if (
            t[i] < -500 ||
            t[i] > 500 ||
            r[i] > 10
        ) {
            throw Error("Invalid field value.");
        }
    }

    return {
        T: t,
        P: r,
        edited: p.edited !== false
    };
}

function readElevation(a) {

    if (
        !Array.isArray(a) ||
        a.length !== N ||

        a.some(
            x =>
                !Number.isFinite(x) ||
                x < -12000 ||
                x > 9000
        )
    ) {
        throw Error("Invalid elevation grid.");
    }

    return Float32Array.from(a);
}

// ============================================================
// FORECAST IMPORT
// ============================================================

function install(p) {

    validateGrid(p);

    const name = typeof p.name === "string"
        ? p.name.slice(0, 80)
        : "Untitled forecast";

    if (p.format === "synopticlab-day-1") {

        if (
            !/^\d{4}-\d{2}-\d{2}$/.test(p.date) ||
            !Number.isFinite(Date.parse(p.date)) ||
            !Array.isArray(p.frames) ||
            p.frames.length !== 24
        ) {
            throw Error("Invalid daily project.");
        }

        const next = p.frames.map((f, h) => {

            if (f.hour !== h) {
                throw Error("Invalid hour order.");
            }

            return readFields(f);
        });

        const elevation =
            p.elevation === undefined
                ? null
                : readElevation(p.elevation);

        frames = next;
        E = elevation;

        $("elevStatus").textContent = E

            ? "Elevation loaded from project - metres."

            : "No numeric elevation loaded. " +
              "Sea-level correction disabled.";

        $("date").value = p.date;
        $("name").value = name;

        history = [];
        future = [];

        selectHour(p.selectedHour);

        return;
    }

    if (
        p.format !== "synopticlab-1" ||
        typeof p.validTime !== "string" ||
        !Number.isFinite(
            Date.parse(p.validTime)
        )
    ) {
        throw Error("Invalid project format.");
    }

    const f = readFields(p);

    const iso =
        new Date(p.validTime).toISOString();

    const h = Number(
        iso.slice(11, 13)
    );

    if ($("date").value !== iso.slice(0, 10)) {

        frames = Array.from(
            {length: 24},
            blank
        );

        history = [];
        future = [];

    } else {

        history.push(snapshot(h));

        if (history.length > 25) {
            history.shift();
        }

        future = [];
    }

    frames[h] = f;

    $("date").value = iso.slice(0, 10);
    $("name").value = name;

    selectHour(h);
}

// ============================================================
// LOCAL FILE EXPORT
// ============================================================

function download(p, filename) {

    const u = URL.createObjectURL(

        new Blob(
            [JSON.stringify(p)],
            {type: "application/json"}
        )
    );

    const a = document.createElement("a");

    a.href = u;
    a.download = filename;

    a.click();

    setTimeout(
        () => URL.revokeObjectURL(u),
        1000
    );
}

$("export").onclick = () => {

    try {

        download(
            dayProject(),
            "weather-" + dateValue() + "-24h.json"
        );

        status("Exported all 24 UTC hours.");

    } catch (e) {

        status(e.message);
    }
};

$("exportHour").onclick = () => {

    try {

        download(
            project(),
            "weather-" + dateValue() +
            "-" + hh(hour) + "00Z.json"
        );

        status("Exported selected hour.");

    } catch (e) {

        status(e.message);
    }
};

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
            throw Error("Project exceeds 16 MiB.");
        }

        install(
            JSON.parse(await file.text())
        );

        status("Project imported.");

    } catch (e) {

        status(e.message);

    } finally {

        $("file").value = "";
    }
};

// ============================================================
// ELEVATION RASTER IMPORT
// ============================================================

$("elevBtn").onclick = () => {
    $("elevFile").click();
};

$("elevFile").onchange = async () => {

    try {

        const p = JSON.parse(
            await $("elevFile").files[0].text()
        );

        validateGrid(p);

        E = readElevation(p.metres);

        $("elevStatus").textContent =
            "Elevation loaded - metres above sea level.";

        draw();

        status(
            "Elevation loaded. Corrections apply " +
            "to new sea-level brush strokes only."
        );

    } catch (e) {

        status(e.message);

    } finally {

        $("elevFile").value = "";
    }
};

// ============================================================
// OPTIONAL REMOTE SUBMISSION API
// ============================================================

async function remote(url, options) {

    if (
        location.protocol === "file:" ||
        location.hostname.endsWith(".github.io")
    ) {
        throw Error(
            "Static hosting has no submission server. " +
            "Export a JSON file instead."
        );
    }

    const res = await fetch(url, options);

    let data;

    try {

        data = await res.json();

    } catch {

        throw Error(
            "Remote API unavailable. " +
            "Deploy the Pages Functions first."
        );
    }

    if (!res.ok) {
        throw Error(data.error || "Request failed.");
    }

    return data;
}

$("save").onclick = async () => {

    const b = $("save");

    b.disabled = true;

    try {

        const d = await remote(
            "/api/projects",

            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(project())
            }
        );

        $("code").value = d.code;

        status(
            "Submitted for review. Keep this " +
            "private retrieval code: " + d.code
        );

    } catch (e) {

        status(e.message);

    } finally {

        b.disabled = false;
    }
};

$("load").onclick = async () => {

    try {

        const d = await remote(
            "/api/projects?code=" +
            encodeURIComponent(
                $("code").value.trim()
            )
        );

        install(d.project);

        status(
            "Project retrieved - " + d.status
        );

    } catch (e) {

        status(e.message);
    }
};

// ============================================================
// START EDITOR
// ============================================================

draw();

if (
    location.protocol === "file:" ||
    location.hostname.endsWith(".github.io")
) {

    $("save").disabled = true;
    $("load").disabled = true;
    $("code").disabled = true;

    $("save").title =
        $("load").title =
            "Requires a deployed submission API.";

    status(
        "Static mode: drawing and local export work. " +
        "Remote submissions need a backend. " +
        "Initial fields are blank, not observed weather."
    );

} else {

    status(
        "Ready. Initial fields are blank, " +
        "not observed weather."
    );
}

})().catch(error => {

    document.getElementById("status").textContent =
        "Initialisation failed: " + error.message;

    console.error(error);
});
