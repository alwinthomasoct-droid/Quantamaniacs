(()=>{
const c=document.getElementById('bg'),x=c.getContext('2d');let W,H;
const R=()=>{W=c.width=innerWidth;H=c.height=innerHeight};R();onresize=R;
const T="01 AB XY {} </> => ## $ % ∑ ∫ λ π fn() if else 0xFF RUN FAST CODE DATA SYNC LOOP".split(" ");
const ctx=x,r=(a,b)=>a+Math.random()*(b-a);
const L=Array.from({length:45},()=>({x:r(0,W),y:r(0,H),s:r(10,28),v:r(3,9),t:T[Math.random()*T.length|0],a:r(.3,1)}));
const D=Array.from({length:70},()=>({x:r(0,W),y:r(0,H),r:r(1,3.5),vx:r(-.3,.3),vy:r(-.4,.4),a:r(.2,.7)}));
function roundRectPath(ctx, x, y, w, h, r) {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + w - r, y);
            ctx.quadraticCurveTo(x + w, y, x + w, y + r);
            ctx.lineTo(x + w, y + h - r);
            ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            ctx.lineTo(x + r, y + h);
            ctx.quadraticCurveTo(x, y + h, x, y + h - r);
            ctx.lineTo(x, y + r);
            ctx.quadraticCurveTo(x, y, x + r, y);
            ctx.closePath();
        }

        function drawPadlock(time) {
            const pulse = 0.85 + Math.sin(time * 2.5) * 0.15;

            ctx.save();

            // Outer Shackle (U-shape)
            ctx.strokeStyle = `rgba(200, 150, 255, ${0.9 * pulse})`;
            ctx.shadowColor = '#b04dff';
            ctx.shadowBlur = 22 * pulse;
            ctx.lineWidth = 4;

            ctx.beginPath();
            ctx.arc(0, -68, 66, Math.PI, 0, false);
            ctx.lineTo(66, -15);
            ctx.moveTo(-66, -68);
            ctx.lineTo(-66, -15);
            ctx.stroke();

            // Inner Shackle
            ctx.beginPath();
            ctx.arc(0, -68, 44, Math.PI, 0, false);
            ctx.lineTo(44, -15);
            ctx.moveTo(-44, -68);
            ctx.lineTo(-44, -15);
            ctx.stroke();

            // Shackle fill tint
            ctx.fillStyle = 'rgba(176, 77, 255, 0.08)';
            ctx.beginPath();
            ctx.arc(0, -68, 66, Math.PI, 0, false);
            ctx.lineTo(66, -15);
            ctx.lineTo(44, -15);
            ctx.lineTo(44, -68);
            ctx.arc(0, -68, 44, 0, Math.PI, true);
            ctx.lineTo(-44, -15);
            ctx.lineTo(-66, -15);
            ctx.closePath();
            ctx.fill();

            // Padlock Body Outer Frame
            ctx.fillStyle = 'rgba(26, 8, 46, 0.72)';
            roundRectPath(ctx, -96, -16, 192, 138, 16);
            ctx.fill();

            ctx.strokeStyle = `rgba(220, 180, 255, ${0.95 * pulse})`;
            ctx.lineWidth = 4;
            ctx.shadowBlur = 28 * pulse;
            roundRectPath(ctx, -96, -16, 192, 138, 16);
            ctx.stroke();

            // Padlock Body Inner Frame
            ctx.strokeStyle = 'rgba(170, 110, 255, 0.65)';
            ctx.lineWidth = 2;
            ctx.shadowBlur = 12;
            roundRectPath(ctx, -84, -5, 168, 116, 10);
            ctx.stroke();

            // Keyhole in center of padlock
            ctx.save();
            ctx.translate(0, 46);
            ctx.fillStyle = '#12051f';
            ctx.strokeStyle = '#e8d0ff';
            ctx.lineWidth = 3.5;
            ctx.shadowColor = '#c070ff';
            ctx.shadowBlur = 20 * pulse;

            ctx.beginPath();
            ctx.arc(0, -10, 15, Math.PI * 0.68, Math.PI * 0.32, false);
            ctx.lineTo(11, 24);
            ctx.lineTo(-11, 24);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();

            ctx.restore();
        }

        const traces = [];
        const pulses = [];

        function buildCircuitTraces() {
            traces.length = 0;
            pulses.length = 0;

            // Helper to add a multi-segment PCB trace
            function addTrace(points, hasNode = true) {
                traces.push({ points, hasNode });
                // Spawn initial pulses on some traces
                if (Math.random() < 0.65) {
                    pulses.push({
                        traceIndex: traces.length - 1,
                        progress: Math.random(),
                        speed: 0.004 + Math.random() * 0.005,
                        length: 0.18 + Math.random() * 0.15
                    });
                }
            }

            // 1. TOP RAYS (radiating upwards from shackle)
            const topCount = 18;
            for (let i = 0; i < topCount; i++) {
                const t = (i / (topCount - 1)) - 0.5; // -0.5 to 0.5
                const startX = t * 140;
                const startY = -115 + Math.abs(t) * 25;
                const bendY = startY - (45 + Math.random() * 55);
                const shiftX = t * (95 + Math.random() * 40);
                const endY = bendY - (65 + Math.random() * 90);

                addTrace([
                    { x: startX, y: startY },
                    { x: startX, y: bendY },
                    { x: startX + shiftX, y: bendY - Math.abs(shiftX) * 0.6 },
                    { x: startX + shiftX, y: endY }
                ], i % 2 === 0);
            }

            // 2. BOTTOM RAYS (radiating downwards from padlock base)
            const botCount = 18;
            for (let i = 0; i < botCount; i++) {
                const t = (i / (botCount - 1)) - 0.5;
                const startX = t * 150;
                const startY = 122;
                const bendY = startY + (45 + Math.random() * 50);
                const shiftX = t * (105 + Math.random() * 45);
                const endY = bendY + (70 + Math.random() * 95);

                addTrace([
                    { x: startX, y: startY },
                    { x: startX, y: bendY },
                    { x: startX + shiftX, y: bendY + Math.abs(shiftX) * 0.6 },
                    { x: startX + shiftX, y: endY }
                ], i % 2 === 1);
            }

            // 3. LEFT RAYS (radiating leftwards from padlock body)
            const leftCount = 14;
            for (let i = 0; i < leftCount; i++) {
                const t = (i / (leftCount - 1)) - 0.5;
                const startX = -96;
                const startY = 12 + t * 190;
                const bendX = startX - (55 + Math.random() * 65);
                const shiftY = t * (70 + Math.random() * 40);
                const endX = bendX - (80 + Math.random() * 110);

                addTrace([
                    { x: startX, y: startY },
                    { x: bendX, y: startY },
                    { x: bendX - Math.abs(shiftY) * 0.6, y: startY + shiftY },
                    { x: endX, y: startY + shiftY }
                ], true);
            }

            // 4. RIGHT RAYS (radiating rightwards from padlock body)
            const rightCount = 14;
            for (let i = 0; i < rightCount; i++) {
                const t = (i / (rightCount - 1)) - 0.5;
                const startX = 96;
                const startY = 12 + t * 190;
                const bendX = startX + (55 + Math.random() * 65);
                const shiftY = t * (70 + Math.random() * 40);
                const endX = bendX + (80 + Math.random() * 110);

                addTrace([
                    { x: startX, y: startY },
                    { x: bendX, y: startY },
                    { x: bendX + Math.abs(shiftY) * 0.6, y: startY + shiftY },
                    { x: endX, y: startY + shiftY }
                ], true);
            }

            // 5. INTERNAL PADLOCK PCB TRACES
            const innerTraces = [
                [{ x: -75, y: -35 }, { x: -45, y: -35 }, { x: -30, y: -20 }, { x: -30, y: 10 }],
                [{ x: -75, y: 5 }, { x: -50, y: 5 }, { x: -38, y: 18 }, { x: -38, y: 65 }],
                [{ x: -75, y: 45 }, { x: -55, y: 45 }, { x: -55, y: 95 }],
                [{ x: -20, y: 55 }, { x: -20, y: 85 }, { x: -10, y: 95 }, { x: -10, y: 112 }],
                [{ x: 75, y: -35 }, { x: 45, y: -35 }, { x: 30, y: -20 }, { x: 30, y: 10 }],
                [{ x: 75, y: 5 }, { x: 50, y: 5 }, { x: 38, y: 18 }, { x: 38, y: 65 }],
                [{ x: 75, y: 45 }, { x: 55, y: 45 }, { x: 55, y: 95 }],
                [{ x: 20, y: 55 }, { x: 20, y: 85 }, { x: 10, y: 95 }, { x: 10, y: 112 }],
                [{ x: -55, y: -50 }, { x: -25, y: -50 }, { x: -15, y: -40 }],
                [{ x: 55, y: -50 }, { x: 25, y: -50 }, { x: 15, y: -40 }]
            ];
            innerTraces.forEach(pts => addTrace(pts, true));
        }

        buildCircuitTraces();

        // Cryptographic mathematical symbols matching RSA / prime numbers in the image
        const cryptoItems = [
            { text: "31337", x: -215, y: -155, size: 22, italic: false, alpha: 0.45, phase: 0.2 },
            { text: "p", x: -285, y: -115, size: 30, italic: true, alpha: 0.42, phase: 1.1 },
            { text: "q", x: -385, y: -70, size: 32, italic: true, alpha: 0.72, phase: 2.0 },
            { text: "q", x: -165, y: -95, size: 32, italic: true, alpha: 0.72, phase: 2.8 },
            { text: "65537", x: -395, y: 25, size: 24, italic: false, alpha: 0.58, phase: 0.6 },
            { text: "φ", x: -375, y: 105, size: 32, italic: true, alpha: 0.62, phase: 1.7 },
            { text: "n", x: -185, y: 155, size: 32, italic: true, alpha: 0.85, phase: 2.4 },
            { text: "mod", x: -285, y: 195, size: 26, italic: false, alpha: 0.58, phase: 3.1 },
            { text: "2", sup: "44497", sub2: "-1", x: -315, y: 255, size: 30, italic: false, alpha: 0.55, phase: 0.9 },

            { text: "65537", x: 245, y: -195, size: 23, italic: false, alpha: 0.50, phase: 1.4 },
            { text: "n", x: 175, y: -165, size: 30, italic: true, alpha: 0.48, phase: 2.2 },
            { text: "φ", x: 125, y: -115, size: 32, italic: true, alpha: 0.78, phase: 0.4 },
            { text: "2", sup: "44497", sub2: "-1", x: 235, y: -125, size: 30, italic: false, alpha: 0.65, phase: 1.9 },
            { text: "d", x: 385, y: -35, size: 32, italic: true, alpha: 0.48, phase: 2.7 },
            { text: "p", x: 355, y: 45, size: 32, italic: true, alpha: 0.50, phase: 3.4 },
            { text: "e", x: 135, y: 155, size: 32, italic: true, alpha: 0.85, phase: 0.8 },
            { text: "65537", x: 235, y: 185, size: 24, italic: false, alpha: 0.52, phase: 1.5 },
            { text: "d", x: 165, y: 235, size: 32, italic: true, alpha: 0.45, phase: 2.9 }
        ];

        // Translucent HUD glass panels behind the numbers
        const hudPanels = [
            { x: -490, y: -40, w: 320, h: 110, speed: 0.15, phase: 0 },
            { x: -410, y: 110, w: 360, h: 120, speed: -0.12, phase: 1.5 },
            { x: 140, y: -175, w: 390, h: 140, speed: 0.14, phase: 0.8 },
            { x: 160, y: 10, w: 340, h: 100, speed: -0.1, phase: 2.2 },
            { x: 110, y: 135, w: 310, h: 125, speed: 0.12, phase: 3.1 }
        ];

        // Subtle floating background particles
        function getPointOnPolyline(points, t) {
            let totalLen = 0;
            const segLens = [];
            for (let i = 0; i < points.length - 1; i++) {
                const d = Math.hypot(points[i + 1].x - points[i].x, points[i + 1].y - points[i].y);
                segLens.push(d);
                totalLen += d;
            }
            let target = t * totalLen;
            for (let i = 0; i < segLens.length; i++) {
                if (target <= segLens[i] || i === segLens.length - 1) {
                    const localT = segLens[i] === 0 ? 0 : target / segLens[i];
                    return {
                        x: points[i].x + (points[i + 1].x - points[i].x) * localT,
                        y: points[i].y + (points[i + 1].y - points[i].y) * localT
                    };
                }
                target -= segLens[i];
            }
            return points[0];
        }

        function drawCircuits(time) {
            ctx.save();

            // Base static glowing traces
            traces.forEach(tr => {
                ctx.strokeStyle = 'rgba(150, 80, 230, 0.34)';
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.moveTo(tr.points[0].x, tr.points[0].y);
                for (let i = 1; i < tr.points.length; i++) {
                    ctx.lineTo(tr.points[i].x, tr.points[i].y);
                }
                ctx.stroke();

                // Terminal circular node ring
                if (tr.hasNode) {
                    const end = tr.points[tr.points.length - 1];
                    ctx.strokeStyle = 'rgba(200, 140, 255, 0.55)';
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.arc(end.x, end.y, 3.2, 0, Math.PI * 2);
                    ctx.stroke();
                }
            });

            // Animated data pulses flowing outward along traces
            pulses.forEach(p => {
                p.progress += p.speed;
                if (p.progress > 1.2) {
                    p.progress = -0.1;
                }

                const tr = traces[p.traceIndex];
                if (!tr) return;

                const headT = Math.min(1, Math.max(0, p.progress));
                const tailT = Math.min(1, Math.max(0, p.progress - p.length));

                if (headT > tailT) {
                    const steps = 10;
                    ctx.strokeStyle = 'rgba(230, 200, 255, 0.85)';
                    ctx.shadowColor = '#b04dff';
                    ctx.shadowBlur = 10;
                    ctx.lineWidth = 2.4;

                    ctx.beginPath();
                    for (let s = 0; s <= steps; s++) {
                        const t = tailT + (headT - tailT) * (s / steps);
                        const pt = getPointOnPolyline(tr.points, t);
                        if (s === 0) ctx.moveTo(pt.x, pt.y);
                        else ctx.lineTo(pt.x, pt.y);
                    }
                    ctx.stroke();

                    // Bright leading spark dot
                    const headPt = getPointOnPolyline(tr.points, headT);
                    ctx.fillStyle = '#ffffff';
                    ctx.beginPath();
                    ctx.arc(headPt.x, headPt.y, 2.2, 0, Math.PI * 2);
                    ctx.fill();
                }
            });

            ctx.restore();
        }

        function f(){
let g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'#000');g.addColorStop(.3,'#1a0a2e');g.addColorStop(.55,'#5a169a');g.addColorStop(1,'#3a1d52');x.fillStyle=g;x.fillRect(0,0,W,H);
D.forEach(d=>{d.x=(d.x+d.vx+W)%W;d.y=(d.y+d.vy+H)%H;x.fillStyle=`rgba(200,150,255,${d.a})`;x.beginPath();x.arc(d.x,d.y,d.r,0,7);x.fill()});
L.forEach(l=>{l.x+=l.v;if(l.x>W+200){l.x=-200;l.y=r(0,H);l.t=T[Math.random()*T.length|0]}
x.font=`bold ${l.s}px monospace`;x.fillStyle=`rgba(230,200,255,${l.a})`;x.shadowColor='#b04dff';x.shadowBlur=12;
x.fillText(l.t,l.x,l.y);x.fillStyle=`rgba(176,77,255,${l.a*.25})`;x.fillRect(l.x-l.v*6,l.y-l.s/3,l.v*6,2)});
x.shadowBlur=0;x.save();x.translate(W/2,H/2);let k=Math.min(W/1280,H/720);x.scale(k,k);drawCircuits(0);x.scale(1.4,1.4);drawPadlock(performance.now()/1000);x.restore();requestAnimationFrame(f)}f()
})();
