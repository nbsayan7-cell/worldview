import React, { useRef, useEffect, useState, useCallback } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCw, Maximize2, ZoomIn, ZoomOut, ChevronLeft, Layers, Info, Eye } from 'lucide-react';

// =================== AIRCRAFT PART DATABASE ===================
// Comprehensive educational data for every aircraft part

const PART_DATA = {
    fuselage: {
        name: 'FUSELAGE',
        category: 'Structure',
        description: 'The main body of the aircraft that holds passengers, crew, and cargo. Built from aluminum alloys and composite materials in a semi-monocoque structure.',
        specs: [
            ['Material', 'Al 2024-T3 / CFRP Composite'],
            ['Structure', 'Semi-monocoque with stringers & frames'],
            ['Pressurization', 'Max differential 8.6 PSI'],
            ['Cabin Width', '3.53m (narrow) / 5.86m (wide)'],
            ['Skin Thickness', '1.0 - 2.0 mm'],
            ['Frames Spacing', '508 mm (20 inches)'],
            ['Lightning Strike', 'Copper mesh protection layer'],
            ['Fatigue Life', '90,000 flight cycles'],
        ],
        funFact: 'The fuselage skin flexes up to 2cm during pressurization — like a balloon inflating at 35,000ft!',
    },
    cockpit: {
        name: 'COCKPIT / FLIGHT DECK',
        category: 'Avionics',
        description: 'The nerve center of the aircraft housing the flight crew, primary flight displays, autopilot systems, and all flight controls.',
        specs: [
            ['Windows', '6 panels, bird-strike rated to 4 lbs at 350 kts'],
            ['Displays', '5-6 LCD multifunction displays'],
            ['HUD', 'Head-Up Display (optional)'],
            ['Autopilot', 'Triple-redundant fly-by-wire'],
            ['Flight Controls', 'Control column/sidestick, rudder pedals'],
            ['Navigation', 'Dual FMS, GPS, IRS, VOR/DME'],
            ['Crew', '2 pilots (Captain + First Officer)'],
            ['Visibility', '180° forward, 45° downward'],
        ],
        funFact: 'Modern cockpit windows cost $30,000+ each and can withstand a 4-lb bird impact at 350 knots!',
    },
    wing_left: {
        name: 'LEFT WING',
        category: 'Aerodynamics',
        description: 'The primary lift-generating surface. Houses fuel tanks, contains slats/flaps for low-speed flight, and supports the engines.',
        specs: [
            ['Span', '17.9m (per wing, B737-800)'],
            ['Sweep Angle', '25.02°'],
            ['Airfoil', 'Supercritical profile'],
            ['Fuel Capacity', '~13,000 L per wing'],
            ['Flaps', 'Double-slotted trailing edge'],
            ['Slats', 'Leading edge Krueger flaps'],
            ['Spoilers', '4 flight + 2 ground spoilers'],
            ['Winglet', 'Blended or Split-Tip (reduces drag 3-5%)'],
        ],
        funFact: 'During flight, wing tips flex upward by 2-3 meters! They\'re designed to bend, not break.',
    },
    wing_right: {
        name: 'RIGHT WING',
        category: 'Aerodynamics',
        description: 'Symmetrical to the left wing. Together they generate ~500,000 lbs of lift at cruise. Contains fuel surge tanks and vent systems.',
        specs: [
            ['Dihedral', '6° upward angle'],
            ['Wing Loading', '600-650 kg/m² at MTOW'],
            ['Structure', 'Two-spar design with ribs'],
            ['De-icing', 'Engine bleed air / electric heating'],
            ['Ailerons', 'Outboard primary roll control'],
            ['Flaperon', 'Combined flap/aileron function'],
            ['Fuel Vent', 'NACA duct surge tank'],
            ['Inspection Panels', '48+ removable access panels'],
        ],
        funFact: 'Wings are so strong they\'re tested to 150% of the maximum expected load before certification!',
    },
    engine_left: {
        name: 'LEFT ENGINE (CFM56/LEAP)',
        category: 'Powerplant',
        description: 'High-bypass turbofan engine producing 100-130 kN of thrust. Ingests 1.5 tons of air per second at full power.',
        specs: [
            ['Type', 'High-bypass turbofan'],
            ['Thrust', '121-130 kN (27,000-29,000 lbf)'],
            ['Fan Diameter', '1.73m (68.3 inches)'],
            ['Bypass Ratio', '5.1:1 (CFM56) / 11:1 (LEAP)'],
            ['Compression Ratio', '32.8:1'],
            ['Turbine Inlet Temp', '1,350°C (1st stage)'],
            ['Weight', '2,386 kg (dry)'],
            ['Oil Capacity', '22 quarts'],
            ['Fuel Flow', '~2,400 kg/h at cruise'],
            ['RPM (N1 Fan)', '5,175 RPM max'],
            ['RPM (N2 Core)', '14,460 RPM max'],
            ['Overhaul Interval', '20,000-30,000 cycles'],
        ],
        funFact: 'The inside of a jet engine is hotter than lava! Turbine blades survive 1,350°C using internal cooling channels.',
    },
    engine_right: {
        name: 'RIGHT ENGINE',
        category: 'Powerplant',
        description: 'Identical to left engine. Each engine can power the aircraft independently in emergency situations (ETOPS certified).',
        specs: [
            ['FADEC', 'Full Authority Digital Engine Control'],
            ['Start System', 'Pneumatic (APU or ground cart)'],
            ['Thrust Reverser', 'Cascade type blocker doors'],
            ['Fire Detection', 'Dual-loop pneumatic sensing'],
            ['Fire Suppression', '2 Halon bottles per engine'],
            ['Nacelle', 'Acoustic-lined inlet & exhaust'],
            ['Vibration Monitoring', 'Accelerometers on all bearings'],
            ['Oil System', 'Full-flow with debris monitor'],
        ],
        funFact: 'A single turbofan blade generates more horsepower than a Formula 1 car!',
    },
    tail_vertical: {
        name: 'VERTICAL STABILIZER (FIN)',
        category: 'Control Surface',
        description: 'Provides directional (yaw) stability. Houses the rudder for yaw control and often contains the APU exhaust.',
        specs: [
            ['Height', '11.0m from fuselage crown'],
            ['Sweep', '35°'],
            ['Rudder', 'Hydraulically actuated, 2 panels'],
            ['Rudder Authority', '± 26° max deflection'],
            ['Structure', 'CFRP composite (modern aircraft)'],
            ['VOR Antenna', 'Mounted at tip'],
            ['APU Exhaust', 'Located at base junction'],
            ['Lightning Rod', 'Static discharge wick at tip'],
        ],
        funFact: 'The vertical stabilizer on an A380 is as tall as a 4-story building!',
    },
    tail_horizontal: {
        name: 'HORIZONTAL STABILIZER',
        category: 'Control Surface',
        description: 'Provides longitudinal (pitch) stability. The entire surface is trimmable, and elevators provide pitch control.',
        specs: [
            ['Span', '14.35m'],
            ['Type', 'Trimmable Horizontal Stabilizer (THS)'],
            ['Trim Range', '+3° to -12° (nose up/down)'],
            ['Elevators', 'Dual-panel, hydraulic actuated'],
            ['Elevator Authority', '± 20° deflection'],
            ['Trim Motor', 'Electric with mechanical backup'],
            ['Anti-ice', 'Not required (T-tail aircraft excepted)'],
            ['Structure', 'Aluminum alloy two-spar design'],
        ],
        funFact: 'Trim is adjusted by tilting the entire horizontal stabilizer — it\'s the largest movable surface on the plane!',
    },
    landing_gear_nose: {
        name: 'NOSE LANDING GEAR',
        category: 'Landing Gear',
        description: 'Steerable dual-wheel assembly that supports the nose during ground operations. Retracts forward into the nose wheel bay.',
        specs: [
            ['Wheels', '2 (dual)'],
            ['Tire Size', '27 × 7.75 R15'],
            ['Tire Pressure', '200 PSI'],
            ['Steering Range', '± 78° (tiller), ± 7° (rudder pedals)'],
            ['Shock Absorber', 'Oleo-pneumatic strut'],
            ['Retraction', 'Forward, hydraulic actuated'],
            ['Weight-on-Wheels', 'Squat switch for ground logic'],
            ['Taxi Light', 'LED high-intensity (2x)'],
        ],
        funFact: 'Nose gear tires spin from 0 to 170 mph in 0.1 seconds on landing — pure friction spin-up!',
    },
    landing_gear_main: {
        name: 'MAIN LANDING GEAR',
        category: 'Landing Gear',
        description: 'Primary weight-bearing gear (2 sets, 4 wheels each). Absorbs landing impact forces up to 6G and houses the main brakes.',
        specs: [
            ['Wheels/Side', '2 (4 total on narrow-body)'],
            ['Tire Size', '46 × 16 R20'],
            ['Tire Pressure', '205 PSI'],
            ['Brake Type', 'Carbon disc, multi-stack'],
            ['Brake Temp Limit', '535°C (fuse plug release at 177°C)'],
            ['Anti-skid', 'Digital multi-channel'],
            ['Autobrake', '4 settings + MAX'],
            ['Retraction', 'Inboard, hydraulic actuated'],
            ['Shock Strut', 'Oleo-pneumatic, 400mm stroke'],
            ['Tire Life', '~300 landings'],
        ],
        funFact: 'Aircraft brakes reach 500°C+ during a rejected takeoff — hot enough to glow red for 30 minutes!',
    },
    doors_L1: {
        name: 'FORWARD PASSENGER DOOR (L1)',
        category: 'Doors & Exits',
        description: 'Main boarding door on the left side. Plug-type design that opens inward first, then swings outward. Contains emergency slide/raft.',
        specs: [
            ['Size', '1.07m × 1.83m (42" × 72")'],
            ['Type', 'Plug-type, outward opening'],
            ['Slide', 'Dual-lane evacuation slide/raft'],
            ['Armed/Disarmed', 'Manual girt bar system'],
            ['Pressurization Lock', 'Automatic above 0.5 PSI diff'],
            ['Operation', 'Manual lever, assist mechanism'],
            ['Emergency Open Time', '< 3 seconds'],
            ['Certification', '90-sec full evacuation (FAR 25.803)'],
        ],
        funFact: 'All 180+ passengers must be able to evacuate through half the exits in under 90 seconds!',
    },
    doors_cargo: {
        name: 'FORWARD CARGO DOOR',
        category: 'Doors & Exits',
        description: 'Large hydraulically-operated door for loading Unit Load Devices (ULD containers) and bulk cargo into the forward cargo hold.',
        specs: [
            ['Size', '1.22m × 0.67m'],
            ['Type', 'Outward opening, electric/hydraulic'],
            ['Hold Volume', '27.4 m³ (forward)'],
            ['ULD Capacity', 'LD3-45 containers × 4'],
            ['Lock Indicators', 'Multiple lock/unlock sensors'],
            ['Pressurization', 'Sealed to cabin differential'],
            ['Loading Height', '~1.8m from ground'],
            ['Smoke Detection', 'Dual photoelectric sensors in hold'],
        ],
        funFact: 'The cargo hold is pressurized and temperature-controlled — pets fly in comfort at 15°C!',
    },
    apu: {
        name: 'APU (Auxiliary Power Unit)',
        category: 'Powerplant',
        description: 'Small gas turbine engine in the tail cone that provides electrical power and pneumatic pressure for engine starting and ground operations.',
        specs: [
            ['Type', 'Gas turbine (Honeywell GTCP131-9B)'],
            ['Power Output', '90 kVA electrical + bleed air'],
            ['RPM', '~41,000'],
            ['Fuel Consumption', '~200 kg/h'],
            ['Start Time', '< 60 seconds'],
            ['Altitude Limit', '41,000 ft (electrical only)'],
            ['Fire Protection', 'Single Halon bottle, dual-loop detect'],
            ['Exhaust', 'Bottom of tail cone'],
        ],
        funFact: 'The APU is essentially a miniature jet engine — it produces as much power as 90 home generators!',
    },
    fuel_tank: {
        name: 'CENTER FUEL TANK',
        category: 'Fuel System',
        description: 'Located in the wing-body junction (center wingbox). Combined with wing tanks, total capacity is 26,020L for the 737-800.',
        specs: [
            ['Capacity (Center)', '~5,600 L'],
            ['Capacity (Total)', '26,020 L (6,875 US gal)'],
            ['Fuel Type', 'JET A-1 (Flash point 38°C)'],
            ['Fuel Temp Range', '-47°C to +55°C'],
            ['Boost Pumps', '2 per tank (electric)'],
            ['Vent System', 'NACA duct surge tanks in wingtips'],
            ['Quantity Sensing', 'Capacitance probes'],
            ['Cross-feed', 'Valve for engine feed balancing'],
            ['Fuel Jettison', 'Not installed on B737 (within wing)'],
        ],
        funFact: 'A 737 burns ~2,500 kg/h at cruise — enough fuel to drive a car around the Earth 4 times!',
    },
    radome: {
        name: 'RADOME (NOSE CONE)',
        category: 'Avionics',
        description: 'Fiberglass dome protecting the weather radar antenna. Transparent to radar waves, painted with conductive lightning diverter strips.',
        specs: [
            ['Material', 'Fiberglass / Quartz composite'],
            ['Radar Inside', 'Multiscan weather radar'],
            ['Radar Range', '320 NM (593 km)'],
            ['Lightning', 'Diverter strips painted on surface'],
            ['Pitot Tubes', 'Mounted on fuselage sides behind'],
            ['Static Ports', '2 per side for air data'],
            ['AOA Vanes', '2 angle-of-attack sensors'],
            ['TAT Probe', 'Total Air Temperature sensor'],
        ],
        funFact: 'The radome must be perfectly smooth — even paint thickness variation can distort radar signals!',
    },
    winglet: {
        name: 'WINGLET / SHARKLET',
        category: 'Aerodynamics',
        description: 'Upturned wing tips that reduce induced drag by disrupting wingtip vortices. Saves 3-5% fuel per flight.',
        specs: [
            ['Height', '2.44m (blended winglet)'],
            ['Type', 'Blended / Split-Tip / Scimitar'],
            ['Drag Reduction', '3-5%'],
            ['Fuel Savings', '~100,000 L/year per aircraft'],
            ['Range Extension', '+185 km'],
            ['Material', 'Carbon fiber composite'],
            ['Weight', '~100 kg per winglet'],
            ['Nav Light', 'Red (left) / Green (right) LED'],
        ],
        funFact: 'Winglets save each aircraft over $200,000 in fuel per year — they pay for themselves in months!',
    },
};

// =================== 3D MODEL BUILDER ===================
// Creates procedural aircraft geometry using Three.js primitives

function createAircraftModel(scene, aircraftType) {
    const parts = {};
    const partMeshes = [];
    const COLORS = {
        fuselage: 0xd0d8e0,
        cockpit: 0x1a2744,
        wing: 0xc8d0d8,
        engine: 0x8090a0,
        engineIntake: 0x2a2a2a,
        engineGlow: 0xff6600,
        tail: 0xd0d8e0,
        gear: 0x3a3a3a,
        tire: 0x1a1a1a,
        door: 0x4080b0,
        accent: 0x06edf9,
        winglet: 0xd0d8e0,
        radome: 0xe8e8e8,
    };

    // Scale factor
    const S = 1;

    // --- FUSELAGE ---
    const fuselageGeo = new THREE.CylinderGeometry(1.2, 1.2, 14, 32, 1, false);
    fuselageGeo.rotateZ(Math.PI / 2);
    const fuselageMat = new THREE.MeshPhongMaterial({ color: COLORS.fuselage, shininess: 80, transparent: true, opacity: 0.95 });
    const fuselage = new THREE.Mesh(fuselageGeo, fuselageMat);
    fuselage.userData = { partId: 'fuselage', explodeDir: new THREE.Vector3(0, 0, 0) };
    parts.fuselage = fuselage;
    partMeshes.push(fuselage);

    // Windows (small spheres along fuselage)
    const windowGroup = new THREE.Group();
    for (let i = -5.5; i < 5; i += 0.4) {
        for (const side of [1, -1]) {
            const winGeo = new THREE.PlaneGeometry(0.12, 0.1);
            const winMat = new THREE.MeshPhongMaterial({ color: 0x88ccff, emissive: 0x224466, emissiveIntensity: 0.3, transparent: true, opacity: 0.8 });
            const win = new THREE.Mesh(winGeo, winMat);
            win.position.set(i, side * 0.85, 0.85);
            win.rotation.y = side > 0 ? 0 : Math.PI;
            win.lookAt(i, side * 5, 0.85);
            windowGroup.add(win);
        }
    }
    fuselage.add(windowGroup);

    // Fuselage stripe
    const stripeGeo = new THREE.CylinderGeometry(1.205, 1.205, 14, 32, 1, false, -0.15, 0.3);
    stripeGeo.rotateZ(Math.PI / 2);
    const stripeMat = new THREE.MeshPhongMaterial({ color: COLORS.accent, emissive: COLORS.accent, emissiveIntensity: 0.2, transparent: true, opacity: 0.5 });
    const stripe = new THREE.Mesh(stripeGeo, stripeMat);
    fuselage.add(stripe);

    // --- RADOME (Nose Cone) ---
    const radomeGeo = new THREE.SphereGeometry(1.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    radomeGeo.rotateZ(-Math.PI / 2);
    const radomeMat = new THREE.MeshPhongMaterial({ color: COLORS.radome, shininess: 100 });
    const radome = new THREE.Mesh(radomeGeo, radomeMat);
    radome.position.set(7, 0, 0);
    radome.userData = { partId: 'radome', explodeDir: new THREE.Vector3(3, 0, 0) };
    parts.radome = radome;
    partMeshes.push(radome);

    // --- COCKPIT ---
    const cockpitGeo = new THREE.SphereGeometry(1.15, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2.5);
    cockpitGeo.rotateZ(-Math.PI / 2);
    const cockpitMat = new THREE.MeshPhongMaterial({ color: COLORS.cockpit, shininess: 120, transparent: true, opacity: 0.85, emissive: 0x112244, emissiveIntensity: 0.15 });
    const cockpit = new THREE.Mesh(cockpitGeo, cockpitMat);
    cockpit.position.set(6.5, 0, 0.4);
    cockpit.userData = { partId: 'cockpit', explodeDir: new THREE.Vector3(3, 0, 1.5) };
    parts.cockpit = cockpit;
    partMeshes.push(cockpit);

    // Cockpit windows
    for (let i = 0; i < 4; i++) {
        const cwGeo = new THREE.PlaneGeometry(0.3, 0.2);
        const cwMat = new THREE.MeshPhongMaterial({ color: 0x88ddff, emissive: 0x2266aa, emissiveIntensity: 0.5, transparent: true, opacity: 0.9 });
        const cw = new THREE.Mesh(cwGeo, cwMat);
        const angle = (i - 1.5) * 0.25;
        cw.position.set(6.8 + Math.cos(angle) * 0.3, Math.sin(angle) * 1.0, 0.9);
        cw.lookAt(10, Math.sin(angle) * 3, 2);
        cockpit.add(cw);
    }

    // --- LEFT WING ---
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.lineTo(-2, 6.5);
    wingShape.lineTo(-1, 7);
    wingShape.lineTo(2, 0.5);
    wingShape.lineTo(0, 0);
    const wingExtrudeSettings = { depth: 0.18, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 };
    const wingLGeo = new THREE.ExtrudeGeometry(wingShape, wingExtrudeSettings);
    const wingMat = new THREE.MeshPhongMaterial({ color: COLORS.wing, shininess: 60, transparent: true, opacity: 0.95 });
    const wingL = new THREE.Mesh(wingLGeo, wingMat);
    wingL.position.set(0, 1.2, -0.3);
    wingL.rotation.x = Math.PI / 2;
    wingL.userData = { partId: 'wing_left', explodeDir: new THREE.Vector3(0, -3, -1) };
    parts.wing_left = wingL;
    partMeshes.push(wingL);

    // --- RIGHT WING ---
    const wingRGeo = new THREE.ExtrudeGeometry(wingShape, wingExtrudeSettings);
    const wingR = new THREE.Mesh(wingRGeo, wingMat.clone());
    wingR.position.set(0, -1.2, -0.3);
    wingR.rotation.x = -Math.PI / 2;
    wingR.rotation.z = Math.PI;
    wingR.userData = { partId: 'wing_right', explodeDir: new THREE.Vector3(0, 3, -1) };
    parts.wing_right = wingR;
    partMeshes.push(wingR);

    // --- WINGLETS ---
    const wingletGeo = new THREE.BoxGeometry(0.5, 0.05, 1.2);
    const wingletMat = new THREE.MeshPhongMaterial({ color: COLORS.winglet, shininess: 60 });
    const wingletL = new THREE.Mesh(wingletGeo, wingletMat);
    wingletL.position.set(-1.2, 7.3, -0.1);
    wingletL.rotation.y = 0.15;
    wingL.add(wingletL);

    const wingletR = new THREE.Mesh(wingletGeo, wingletMat.clone());
    wingletR.position.set(-1.2, -7.3, -0.1);
    wingletR.rotation.y = -0.15;
    wingR.add(wingletR);

    // Winglet as separate selectable
    const wingletSelectGeo = new THREE.BoxGeometry(0.6, 0.1, 1.3);
    const wingletSelectMat = new THREE.MeshPhongMaterial({ color: COLORS.winglet, transparent: true, opacity: 0 });
    const wingletSelect = new THREE.Mesh(wingletSelectGeo, wingletSelectMat);
    wingletSelect.position.set(-0.5, 7.4, -0.5);
    wingletSelect.userData = { partId: 'winglet', explodeDir: new THREE.Vector3(-1, -4, 2) };
    parts.winglet = wingletSelect;
    partMeshes.push(wingletSelect);

    // --- LEFT ENGINE ---
    const engineGroup = new THREE.Group();
    // Nacelle
    const nacelleGeo = new THREE.CylinderGeometry(0.55, 0.48, 2.2, 24);
    nacelleGeo.rotateZ(Math.PI / 2);
    const nacelleMat = new THREE.MeshPhongMaterial({ color: COLORS.engine, shininess: 80 });
    const nacelle = new THREE.Mesh(nacelleGeo, nacelleMat);
    engineGroup.add(nacelle);
    // Intake
    const intakeGeo = new THREE.CylinderGeometry(0.54, 0.56, 0.15, 24);
    intakeGeo.rotateZ(Math.PI / 2);
    const intakeMat = new THREE.MeshPhongMaterial({ color: COLORS.engineIntake, shininess: 20 });
    const intake = new THREE.Mesh(intakeGeo, intakeMat);
    intake.position.set(1.1, 0, 0);
    engineGroup.add(intake);
    // Fan blades
    const fanGeo = new THREE.CircleGeometry(0.48, 24);
    const fanMat = new THREE.MeshPhongMaterial({ color: 0x556677, shininess: 100, side: THREE.DoubleSide });
    const fan = new THREE.Mesh(fanGeo, fanMat);
    fan.position.set(1.12, 0, 0);
    fan.rotation.y = Math.PI / 2;
    engineGroup.add(fan);
    // Exhaust glow
    const exGeo = new THREE.CircleGeometry(0.35, 24);
    const exMat = new THREE.MeshPhongMaterial({ color: COLORS.engineGlow, emissive: COLORS.engineGlow, emissiveIntensity: 0.5, transparent: true, opacity: 0.6, side: THREE.DoubleSide });
    const ex = new THREE.Mesh(exGeo, exMat);
    ex.position.set(-1.12, 0, 0);
    ex.rotation.y = Math.PI / 2;
    engineGroup.add(ex);
    // Pylon
    const pylonGeo = new THREE.BoxGeometry(1.0, 0.08, 0.6);
    const pylonMat = new THREE.MeshPhongMaterial({ color: COLORS.engine });
    const pylon = new THREE.Mesh(pylonGeo, pylonMat);
    pylon.position.set(0.2, 0, 0.5);
    engineGroup.add(pylon);
    engineGroup.position.set(1, 3.0, -1.1);
    engineGroup.userData = { partId: 'engine_left', explodeDir: new THREE.Vector3(0, -2, -2) };
    parts.engine_left = engineGroup;
    partMeshes.push(engineGroup);

    // --- RIGHT ENGINE ---
    const engineR = engineGroup.clone();
    engineR.position.set(1, -3.0, -1.1);
    engineR.userData = { partId: 'engine_right', explodeDir: new THREE.Vector3(0, 2, -2) };
    parts.engine_right = engineR;
    partMeshes.push(engineR);

    // --- VERTICAL STABILIZER ---
    const vStabShape = new THREE.Shape();
    vStabShape.moveTo(0, 0);
    vStabShape.lineTo(-1.5, 3.5);
    vStabShape.lineTo(0.5, 3.8);
    vStabShape.lineTo(1.5, 0);
    const vStabGeo = new THREE.ExtrudeGeometry(vStabShape, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02 });
    const vStabMat = new THREE.MeshPhongMaterial({ color: COLORS.tail, shininess: 60 });
    const vStab = new THREE.Mesh(vStabGeo, vStabMat);
    vStab.position.set(-6.5, -0.06, 1.2);
    vStab.userData = { partId: 'tail_vertical', explodeDir: new THREE.Vector3(-2, 0, 3) };
    parts.tail_vertical = vStab;
    partMeshes.push(vStab);

    // Airline logo on fin (colored rectangle)
    const logoGeo = new THREE.PlaneGeometry(1.0, 1.5);
    const logoMat = new THREE.MeshPhongMaterial({ color: COLORS.accent, emissive: COLORS.accent, emissiveIntensity: 0.3, transparent: true, opacity: 0.4 });
    const logo = new THREE.Mesh(logoGeo, logoMat);
    logo.position.set(-6, 0.08, 3.2);
    logo.rotation.y = Math.PI / 2;
    vStab.add(logo);

    // --- HORIZONTAL STABILIZER ---
    const hStabShape = new THREE.Shape();
    hStabShape.moveTo(0, 0);
    hStabShape.lineTo(-0.8, 3);
    hStabShape.lineTo(0.3, 3.2);
    hStabShape.lineTo(1.2, 0.3);
    const hStabGeo = new THREE.ExtrudeGeometry(hStabShape, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02 });
    const hStabMat = new THREE.MeshPhongMaterial({ color: COLORS.tail, shininess: 60 });
    const hStabL = new THREE.Mesh(hStabGeo, hStabMat);
    hStabL.position.set(-6.5, 0.04, 1.0);
    hStabL.rotation.x = Math.PI / 2;
    hStabL.userData = { partId: 'tail_horizontal', explodeDir: new THREE.Vector3(-2, -2, 1) };
    parts.tail_horizontal = hStabL;
    partMeshes.push(hStabL);

    const hStabR = new THREE.Mesh(hStabGeo, hStabMat.clone());
    hStabR.position.set(-6.5, -0.04, 1.0);
    hStabR.rotation.x = -Math.PI / 2;
    hStabR.rotation.z = Math.PI;
    parts.tail_horizontal_r = hStabR;

    // --- NOSE LANDING GEAR ---
    const noseGearGroup = new THREE.Group();
    const strutGeo = new THREE.CylinderGeometry(0.05, 0.05, 1.4, 8);
    const strutMat = new THREE.MeshPhongMaterial({ color: COLORS.gear, shininess: 60 });
    const strut = new THREE.Mesh(strutGeo, strutMat);
    noseGearGroup.add(strut);
    const tireGeo = new THREE.TorusGeometry(0.18, 0.07, 8, 24);
    const tireMat = new THREE.MeshPhongMaterial({ color: COLORS.tire });
    const tireL = new THREE.Mesh(tireGeo, tireMat);
    tireL.position.set(0, 0.12, -0.7);
    tireL.rotation.y = Math.PI / 2;
    noseGearGroup.add(tireL);
    const tireR = new THREE.Mesh(tireGeo, tireMat.clone());
    tireR.position.set(0, -0.12, -0.7);
    tireR.rotation.y = Math.PI / 2;
    noseGearGroup.add(tireR);
    noseGearGroup.position.set(5.5, 0, -1.2);
    noseGearGroup.userData = { partId: 'landing_gear_nose', explodeDir: new THREE.Vector3(2, 0, -2.5) };
    parts.landing_gear_nose = noseGearGroup;
    partMeshes.push(noseGearGroup);

    // --- MAIN LANDING GEAR ---
    const mainGearGroup = new THREE.Group();
    const mainStrutL = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.6, 8), strutMat.clone());
    mainGearGroup.add(mainStrutL);
    for (let i = -1; i <= 1; i += 2) {
        const mt = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.09, 8, 24), tireMat.clone());
        mt.position.set(0, i * 0.2, -0.8);
        mt.rotation.y = Math.PI / 2;
        mainGearGroup.add(mt);
    }
    const mainGearL = mainGearGroup.clone();
    mainGearL.position.set(-0.5, 2.0, -1.2);
    mainGearL.userData = { partId: 'landing_gear_main', explodeDir: new THREE.Vector3(0, -2, -2.5) };
    parts.landing_gear_main = mainGearL;
    partMeshes.push(mainGearL);

    const mainGearR = mainGearGroup.clone();
    mainGearR.position.set(-0.5, -2.0, -1.2);
    parts.landing_gear_main_r = mainGearR;

    // --- DOOR L1 ---
    const doorGeo = new THREE.BoxGeometry(0.6, 0.08, 1.0);
    const doorMat = new THREE.MeshPhongMaterial({ color: COLORS.door, emissive: 0x224455, emissiveIntensity: 0.1, transparent: true, opacity: 0.9 });
    const doorL1 = new THREE.Mesh(doorGeo, doorMat);
    doorL1.position.set(5.0, 1.18, 0.2);
    doorL1.userData = { partId: 'doors_L1', explodeDir: new THREE.Vector3(1, 2, 0) };
    parts.doors_L1 = doorL1;
    partMeshes.push(doorL1);

    // --- CARGO DOOR ---
    const cargoDoorGeo = new THREE.BoxGeometry(0.8, 0.08, 0.5);
    const cargoDoorMat = new THREE.MeshPhongMaterial({ color: 0x6090a0, emissive: 0x113344, emissiveIntensity: 0.1 });
    const cargoDoor = new THREE.Mesh(cargoDoorGeo, cargoDoorMat);
    cargoDoor.position.set(3.5, 1.18, -0.65);
    cargoDoor.userData = { partId: 'doors_cargo', explodeDir: new THREE.Vector3(0.5, 2, -1) };
    parts.doors_cargo = cargoDoor;
    partMeshes.push(cargoDoor);

    // --- APU (tail cone) ---
    const apuGeo = new THREE.ConeGeometry(0.5, 1.5, 16);
    apuGeo.rotateZ(Math.PI / 2);
    const apuMat = new THREE.MeshPhongMaterial({ color: 0xaabbcc, shininess: 40 });
    const apu = new THREE.Mesh(apuGeo, apuMat);
    apu.position.set(-7.8, 0, 0);
    apu.userData = { partId: 'apu', explodeDir: new THREE.Vector3(-3, 0, 0) };
    parts.apu = apu;
    partMeshes.push(apu);

    // --- FUEL TANK (invisible box inside wing center) ---
    const fuelGeo = new THREE.BoxGeometry(3, 2.5, 0.5);
    const fuelMat = new THREE.MeshPhongMaterial({ color: 0xffaa00, transparent: true, opacity: 0.15, emissive: 0xffaa00, emissiveIntensity: 0.1 });
    const fuelTank = new THREE.Mesh(fuelGeo, fuelMat);
    fuelTank.position.set(0, 0, -0.4);
    fuelTank.userData = { partId: 'fuel_tank', explodeDir: new THREE.Vector3(0, 0, -2.5) };
    parts.fuel_tank = fuelTank;
    partMeshes.push(fuelTank);

    // Add all to scene
    const aircraftGroup = new THREE.Group();
    Object.values(parts).forEach(p => aircraftGroup.add(p));
    aircraftGroup.rotation.y = -Math.PI / 6; // Initial angle
    scene.add(aircraftGroup);

    return { parts, partMeshes, aircraftGroup };
}

// =================== MAIN COMPONENT ===================
const Aircraft3DViewer = ({ flight, onBack, accentColor, ld = {} }) => {
    const mountRef = useRef(null);
    const sceneRef = useRef(null);
    const cameraRef = useRef(null);
    const rendererRef = useRef(null);
    const partsRef = useRef(null);
    const meshesRef = useRef(null);
    const groupRef = useRef(null);
    const raycasterRef = useRef(new THREE.Raycaster());
    const mouseRef = useRef(new THREE.Vector2());
    const isDownRef = useRef(false);
    const prevMouseRef = useRef({ x: 0, y: 0 });
    const rotRef = useRef({ x: 0.2, y: -0.5 });
    const zoomRef = useRef(14);
    const animFrameRef = useRef(null);

    const [selectedPart, setSelectedPart] = useState(null);
    const [isExploded, setIsExploded] = useState(false);
    const [explodeProgress, setExplodeProgress] = useState(0);
    const [autoRotate, setAutoRotate] = useState(true);
    const [hoveredPart, setHoveredPart] = useState(null);

    const tc = accentColor || '#00f3ff';

    // Initialize Three.js scene
    useEffect(() => {
        if (!mountRef.current) return;

        const width = mountRef.current.clientWidth;
        const height = mountRef.current.clientHeight;

        // Scene
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x040608);
        scene.fog = new THREE.FogExp2(0x040608, 0.012);
        sceneRef.current = scene;

        // Camera
        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 200);
        camera.position.set(10, 6, 8);
        camera.lookAt(0, 0, 0);
        cameraRef.current = camera;

        // Renderer
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.2;
        mountRef.current.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        // Lights
        const ambientLight = new THREE.AmbientLight(0x445566, 0.6);
        scene.add(ambientLight);
        const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
        dirLight.position.set(10, 15, 10);
        dirLight.castShadow = true;
        scene.add(dirLight);
        const fillLight = new THREE.DirectionalLight(0x4488aa, 0.4);
        fillLight.position.set(-10, 5, -5);
        scene.add(fillLight);
        const rimLight = new THREE.DirectionalLight(0x06edf9, 0.3);
        rimLight.position.set(0, -5, 10);
        scene.add(rimLight);

        // Grid floor
        const gridHelper = new THREE.GridHelper(30, 30, 0x06edf9, 0x0a1520);
        gridHelper.position.y = -2.5;
        gridHelper.material.opacity = 0.15;
        gridHelper.material.transparent = true;
        scene.add(gridHelper);

        // Build aircraft
        const { parts, partMeshes, aircraftGroup } = createAircraftModel(scene, flight?.aircraftType);
        partsRef.current = parts;
        meshesRef.current = partMeshes;
        groupRef.current = aircraftGroup;

        // Store original positions
        partMeshes.forEach(m => {
            m.userData.origPos = m.position.clone();
        });

        // Animation loop
        let time = 0;
        const animate = () => {
            animFrameRef.current = requestAnimationFrame(animate);
            time += 0.01;

            // Auto-rotate
            if (autoRotate && !isDownRef.current) {
                rotRef.current.y += 0.003;
            }

            // Update camera position (orbit)
            const dist = zoomRef.current;
            camera.position.x = Math.sin(rotRef.current.y) * Math.cos(rotRef.current.x) * dist;
            camera.position.z = Math.cos(rotRef.current.y) * Math.cos(rotRef.current.x) * dist;
            camera.position.y = Math.sin(rotRef.current.x) * dist;
            camera.lookAt(0, 0, 0);

            // Engine fan rotation
            if (parts.engine_left?.children) {
                parts.engine_left.children.forEach(c => {
                    if (c.geometry?.type === 'CircleGeometry' && c.material.color.getHex() === 0x556677) {
                        c.rotation.x += 0.15;
                    }
                });
            }

            // Explode animation
            partMeshes.forEach(m => {
                if (m.userData.explodeDir && m.userData.origPos) {
                    const target = m.userData.origPos.clone().add(
                        m.userData.explodeDir.clone().multiplyScalar(explodeProgress * 2.5)
                    );
                    m.position.lerp(target, 0.08);
                }
            });

            // Hover highlight
            partMeshes.forEach(m => {
                if (m.material) {
                    const isHovered = m.userData.partId === hoveredPart;
                    const isSelected = m.userData.partId === selectedPart;
                    if (isSelected) {
                        m.material.emissive = new THREE.Color(0x06edf9);
                        m.material.emissiveIntensity = 0.4 + Math.sin(time * 4) * 0.15;
                    } else if (isHovered) {
                        m.material.emissive = new THREE.Color(0x06edf9);
                        m.material.emissiveIntensity = 0.15;
                    } else {
                        m.material.emissive = m.material.emissive || new THREE.Color(0x000000);
                        m.material.emissiveIntensity = Math.max(0, (m.material.emissiveIntensity || 0) - 0.02);
                    }
                }
                // Also handle groups
                if (m.children) {
                    m.children.forEach(ch => {
                        if (ch.material && ch.material.color) {
                            const isHovered2 = m.userData.partId === hoveredPart;
                            const isSelected2 = m.userData.partId === selectedPart;
                            if (isSelected2 && ch.material.color.getHex() !== 0xff6600) {
                                ch.material.emissive = new THREE.Color(0x06edf9);
                                ch.material.emissiveIntensity = 0.3;
                            } else if (isHovered2 && ch.material.color.getHex() !== 0xff6600) {
                                ch.material.emissive = new THREE.Color(0x06edf9);
                                ch.material.emissiveIntensity = 0.1;
                            }
                        }
                    });
                }
            });

            // --- NATIVE 3D-to-2D PROJECTION FOR JARVIS HUD ---
            if (partsRef.current.wing_left && partsRef.current.engine_left && partsRef.current.fuselage && mountRef.current) {
                const w = mountRef.current.clientWidth;
                const h = mountRef.current.clientHeight;
                const tempV = new THREE.Vector3();

                const project = (mesh, offset = new THREE.Vector3()) => {
                    mesh.getWorldPosition(tempV);
                    tempV.add(offset);
                    tempV.project(camera);
                    // Only show if in front of camera
                    if (tempV.z > 1) return { x: -1000, y: -1000 }; 
                    return {
                        x: (tempV.x * 0.5 + 0.5) * w,
                        y: (tempV.y * -0.5 + 0.5) * h
                    };
                };

                // Approximate center offsets for our procedural model
                const pAero = project(partsRef.current.wing_left, new THREE.Vector3(0, 4, 0));
                const pPower = project(partsRef.current.engine_left, new THREE.Vector3(0, 0, 0));
                const pFuse = project(partsRef.current.fuselage, new THREE.Vector3(5, 0, 0)); // Nose

                const elAero = document.getElementById('holo-aero');
                const elPower = document.getElementById('holo-power');
                const elFuse = document.getElementById('holo-fuse');

                if (elAero) { elAero.style.left = `${pAero.x}px`; elAero.style.top = `${pAero.y}px`; }
                if (elPower) { elPower.style.left = `${pPower.x}px`; elPower.style.top = `${pPower.y}px`; }
                if (elFuse) { elFuse.style.left = `${pFuse.x}px`; elFuse.style.top = `${pFuse.y}px`; }
            }

            renderer.render(scene, camera);
        };
        animate();

        // Resize
        const handleResize = () => {
            if (!mountRef.current) return;
            const w = mountRef.current.clientWidth;
            const h = mountRef.current.clientHeight;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animFrameRef.current);
            renderer.dispose();
            if (mountRef.current && renderer.domElement.parentNode === mountRef.current) {
                mountRef.current.removeChild(renderer.domElement);
            }
        };
    }, []);

    // Update explode
    useEffect(() => {
        setExplodeProgress(isExploded ? 1 : 0);
    }, [isExploded]);

    // Update hover/select effect
    useEffect(() => {}, [hoveredPart, selectedPart]);

    // Mouse/touch handlers
    const getAllMeshes = useCallback((obj) => {
        const meshes = [];
        obj.traverse(child => {
            if (child.isMesh) meshes.push(child);
        });
        return meshes;
    }, []);

    const handlePointerDown = useCallback((e) => {
        isDownRef.current = true;
        const rect = mountRef.current.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        prevMouseRef.current = { x: clientX, y: clientY };
        mouseRef.current.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        mouseRef.current.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    }, []);

    const handlePointerMove = useCallback((e) => {
        const rect = mountRef.current?.getBoundingClientRect();
        if (!rect) return;
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;

        if (isDownRef.current) {
            const dx = clientX - prevMouseRef.current.x;
            const dy = clientY - prevMouseRef.current.y;
            rotRef.current.y += dx * 0.005;
            rotRef.current.x = Math.max(-1.2, Math.min(1.2, rotRef.current.x + dy * 0.005));
            prevMouseRef.current = { x: clientX, y: clientY };
            setAutoRotate(false);
        }

        // Raycast for hover
        const mx = ((clientX - rect.left) / rect.width) * 2 - 1;
        const my = -((clientY - rect.top) / rect.height) * 2 + 1;
        if (cameraRef.current && meshesRef.current) {
            raycasterRef.current.setFromCamera(new THREE.Vector2(mx, my), cameraRef.current);
            const allMeshes = [];
            meshesRef.current.forEach(m => {
                if (m.isMesh) allMeshes.push(m);
                m.traverse(ch => { if (ch.isMesh) allMeshes.push(ch); });
            });
            const hits = raycasterRef.current.intersectObjects(allMeshes, false);
            if (hits.length > 0) {
                let obj = hits[0].object;
                while (obj && !obj.userData?.partId && obj.parent) obj = obj.parent;
                if (obj?.userData?.partId && PART_DATA[obj.userData.partId]) {
                    setHoveredPart(obj.userData.partId);
                    if (mountRef.current) mountRef.current.style.cursor = 'pointer';
                } else {
                    setHoveredPart(null);
                    if (mountRef.current) mountRef.current.style.cursor = 'grab';
                }
            } else {
                setHoveredPart(null);
                if (mountRef.current) mountRef.current.style.cursor = isDownRef.current ? 'grabbing' : 'grab';
            }
        }
    }, []);

    const handlePointerUp = useCallback((e) => {
        if (!isDownRef.current) return;
        isDownRef.current = false;

        const rect = mountRef.current?.getBoundingClientRect();
        if (!rect) return;
        const clientX = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;
        const clientY = e.changedTouches ? e.changedTouches[0].clientY : e.clientY;
        const dx = Math.abs(clientX - (prevMouseRef.current.x || clientX));
        const dy = Math.abs(clientY - (prevMouseRef.current.y || clientY));

        // Only select on click (not drag)
        if (dx < 5 && dy < 5 && cameraRef.current && meshesRef.current) {
            const mx = ((clientX - rect.left) / rect.width) * 2 - 1;
            const my = -((clientY - rect.top) / rect.height) * 2 + 1;
            raycasterRef.current.setFromCamera(new THREE.Vector2(mx, my), cameraRef.current);
            const allMeshes = [];
            meshesRef.current.forEach(m => {
                if (m.isMesh) allMeshes.push(m);
                m.traverse(ch => { if (ch.isMesh) allMeshes.push(ch); });
            });
            const hits = raycasterRef.current.intersectObjects(allMeshes, false);
            if (hits.length > 0) {
                let obj = hits[0].object;
                while (obj && !obj.userData?.partId && obj.parent) obj = obj.parent;
                if (obj?.userData?.partId && PART_DATA[obj.userData.partId]) {
                    setSelectedPart(prev => prev === obj.userData.partId ? null : obj.userData.partId);
                }
            } else {
                setSelectedPart(null);
            }
        }
    }, []);

    const handleWheel = useCallback((e) => {
        e.preventDefault();
        zoomRef.current = Math.max(5, Math.min(30, zoomRef.current + e.deltaY * 0.01));
    }, []);

    const info = selectedPart ? PART_DATA[selectedPart] : null;
    const hoverInfo = hoveredPart ? PART_DATA[hoveredPart] : null;
    const specs = AIRCRAFT_SPECS_DB_EXPORT[flight?.aircraftType] || {};

    return (
        <div className="a3d-container" style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: '#000', borderRadius: '8px', border: `1px solid ${tc}33` }}>
            {/* 3D Canvas */}
            <div className="a3d-canvas-wrap" ref={mountRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                onMouseDown={handlePointerDown} onMouseMove={handlePointerMove} onMouseUp={handlePointerUp}
                onTouchStart={handlePointerDown} onTouchMove={handlePointerMove} onTouchEnd={handlePointerUp}
                onWheel={handleWheel}
            />

            {/* HUD Overlay */}
            <div className="a3d-hud-overlay" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', display: 'flex', flexDirection: 'column', padding: '15px' }}>
                {/* Top Info */}
                <div className="a3d-top-bar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <div className="a3d-model-name" style={{ color: tc, fontWeight: 'bold', fontSize: '1rem', letterSpacing: '2px' }}>
                            {flight?.aircraft || specs?.name || 'AIRCRAFT'} — 3D MODEL
                        </div>
                        <div className="a3d-model-sub" style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '1px' }}>Interactive Study Model • Click Parts for Details</div>
                    </div>
                </div>

                {/* Hover tooltip */}
                <AnimatePresence>
                    {hoverInfo && !selectedPart && (
                        <motion.div className="a3d-hover-tooltip" style={{ position: 'absolute', bottom: '60px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(0,0,0,0.8)', padding: '6px 12px', border: `1px solid ${tc}`, borderRadius: '4px', textAlign: 'center' }}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                            <span style={{ color: tc, display: 'block', fontSize: '0.8rem', fontWeight: 'bold' }}>{hoverInfo.name}</span>
                            <span className="a3d-hover-cat" style={{ fontSize: '0.55rem', color: 'var(--text-dim)' }}>{hoverInfo.category}</span>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Controls */}
                <div className="a3d-controls" style={{ position: 'absolute', bottom: '15px', right: '15px', display: 'flex', gap: '8px', pointerEvents: 'auto' }}>
                    <button className="im-btn" onClick={() => setIsExploded(!isExploded)}
                        style={isExploded ? { borderColor: tc, color: tc, minWidth: '100px' } : { minWidth: '100px' }}>
                        <Layers size={14} style={{ marginRight: '6px' }} /> {isExploded ? 'ASSEMBLE' : 'EXPLODE'}
                    </button>
                    <button className="im-btn" onClick={() => { setAutoRotate(true); rotRef.current = { x: 0.2, y: -0.5 }; zoomRef.current = 14; }}>
                        <RotateCw size={14} /> 
                    </button>
                    <button className="im-btn" onClick={() => zoomRef.current = Math.max(5, zoomRef.current - 2)}>
                        <ZoomIn size={14} />
                    </button>
                    <button className="im-btn" onClick={() => zoomRef.current = Math.min(30, zoomRef.current + 2)}>
                        <ZoomOut size={14} />
                    </button>
                </div>

                {/* Part names floating (when exploded) */}
                {isExploded && !selectedPart && (
                    <div className="a3d-explode-hint" style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.6rem', color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Layers size={12} style={{ color: tc }} />
                        <span>All parts separated — click any part to inspect</span>
                    </div>
                )}
            </div>

            {/* Part Detail Panel */}
            <AnimatePresence>
                {info && (
                    <motion.div className="a3d-detail-panel"
                        initial={{ x: '100%', opacity: 0 }} animate={{ x: 0, opacity: 1 }}
                        exit={{ x: '100%', opacity: 0 }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}>
                        <div className="a3d-dp-header">
                            <div>
                                <div className="a3d-dp-name" style={{ color: tc }}>{info.name}</div>
                                <div className="a3d-dp-category">{info.category}</div>
                            </div>
                            <button className="a3d-dp-close" onClick={() => setSelectedPart(null)}><X size={14} /></button>
                        </div>
                        <div className="a3d-dp-desc">{info.description}</div>
                        <div className="a3d-dp-specs-title"><Info size={10} /> SPECIFICATIONS</div>
                        <div className="a3d-dp-specs">
                            {info.specs.map(([key, val], i) => (
                                <div key={i} className="a3d-dp-spec-row">
                                    <span className="a3d-dp-spec-key">{key}</span>
                                    <span className="a3d-dp-spec-val">{val}</span>
                                </div>
                            ))}
                        </div>
                        {info.funFact && (
                            <div className="a3d-dp-funfact">
                                <Eye size={12} style={{ color: '#ffd700', flexShrink: 0 }} />
                                <span>{info.funFact}</span>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Back button */}
            {onBack && (
                <button className="a3d-back-btn" onClick={onBack}>
                    <ChevronLeft size={14} /> BACK
                </button>
            )}

            {/* True 3D Tracking JARVIS Hologram Overlay (Native Three.js Integration) */}
            <div className="im-jarvis-overlay" style={{ pointerEvents: 'none' }}>
                <div className="im-target-tl" style={{ borderColor: tc }} />
                <div className="im-target-tr" style={{ borderColor: tc }} />
                <div className="im-target-bl" style={{ borderColor: tc }} />
                <div className="im-target-br" style={{ borderColor: tc }} />
                
                <div className="im-center-reticle" style={{ borderColor: tc }}>
                    <div className="reticle-dot" />
                </div>
                
                {/* Tracking scan points that native Three.js loop updates dynamically via IDs */}
                {!isExploded && ['aero', 'power', 'fuse'].map(key => {
                    const title = key === 'aero' ? '[AERODYNAMICS]' : key === 'power' ? '[POWERPLANT]' : '[FUSELAGE]';
                    let val = '';
                    if (key === 'aero') val = `LIFT/DRAG: ${(ld.eng1_vib || 1.2).toFixed(2)}`;
                    if (key === 'power') val = `THRUST: ${(ld.eng1_n1 || 92).toFixed(1)}%`;
                    if (key === 'fuse') val = `PRESS: ${(ld.cabinPressure || 8.0).toFixed(1)} PSI`;
                    const color = key === 'fuse' ? '#39ff14' : tc;

                    return (
                        <div key={key} id={`holo-${key}`} className="im-holo-scan-point" style={{
                            position: 'absolute',
                            left: -1000, top: -1000, // starting offscreen
                            transform: 'translate(-50%, -50%)',
                            pointerEvents: 'none',
                            zIndex: 20
                        }}>
                            <div className="scan-dot" style={{
                                width: '8px', height: '8px', borderRadius: '50%',
                                backgroundColor: color,
                                boxShadow: `0 0 10px ${color}`,
                                animation: 'pulse 2s infinite'
                            }} />
                            <div className="im-holo-label" style={{
                                position: 'absolute',
                                top: '15px', left: '15px',
                                width: 'max-content',
                                borderLeft: `2px solid ${color}`,
                                pointerEvents: 'none'
                            }}>
                                <div className="lbl-title" style={{ color: color }}>{title}</div>
                                <div className="lbl-val">{val}</div>
                            </div>
                        </div>
                    );
                })}

                <div className="im-hex-stream">
                    <motion.div animate={{ y: [0, -50, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}>
                        {Array.from({length: 10}).map((_, i) => <div key={i}>{Math.random().toString(16).substr(2, 8).toUpperCase()}</div>)}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

// Need this for the parent component
const AIRCRAFT_SPECS_DB_EXPORT = {
    'B738': { name: 'Boeing 737-800' },
    'B77W': { name: 'Boeing 777-300ER' },
    'A320': { name: 'Airbus A320' },
    'A359': { name: 'Airbus A350-900' },
    'B789': { name: 'Boeing 787-9 Dreamliner' },
    'A388': { name: 'Airbus A380-800' },
};

export default Aircraft3DViewer;
