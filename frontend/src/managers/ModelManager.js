import * as THREE from 'three';

class ModelManager {
    constructor() {
        this.cache = new Map();
        this.loader = new THREE.Object3D(); // Mock loader for now, will replace with GLTFLoader
    }

    /**
     * Get or create a 3D model representation for a specific aircraft type
     * @param {string} type - Aircraft category (e.g., 'JUMBO', 'PRIVATE', 'MILITARY')
     * @returns {THREE.Group}
     */
    getAircraftModel(type = 'DEFAULT') {
        const group = new THREE.Group();
        
        // Tactical Arrow/Delta shape
        const shape = new THREE.Shape();
        shape.moveTo(0, 1.5);
        shape.lineTo(1, -1);
        shape.lineTo(0, -0.5);
        shape.lineTo(-1, -1);
        shape.closePath();

        const extrudeSettings = { depth: 0.2, bevelEnabled: false };
        const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
        const material = new THREE.MeshBasicMaterial({ 
            color: type === 'SELECTED' ? 0x39ff14 : 0x05f405,
            transparent: true,
            opacity: 0.8
        });

        const icon = new THREE.Mesh(geometry, material);
        icon.scale.set(1.5, 1.5, 1.5);
        icon.rotation.x = Math.PI / 2; // Flat on the globe
        group.add(icon);

        // Glow effect for selected
        if (type === 'SELECTED') {
            const glowGeom = new THREE.CircleGeometry(2.5, 32);
            const glowMat = new THREE.MeshBasicMaterial({
                color: 0x39ff14,
                transparent: true,
                opacity: 0.2,
                side: THREE.DoubleSide
            });
            const glow = new THREE.Mesh(glowGeom, glowMat);
            glow.rotation.x = Math.PI / 2;
            group.add(glow);
        }

        return group;
    }

    createPathLine(points, color = 0x00ff41) {
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const material = new THREE.LineBasicMaterial({ 
            color,
            transparent: true,
            opacity: 0.5,
            blending: THREE.AdditiveBlending
        });
        return new THREE.Line(geometry, material);
    }

    createArcPath(start, end, color = 0x39ff14) {
        const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
        const distance = start.distanceTo(end);
        mid.normalize().multiplyScalar(100 + distance * 0.2); // Elevate midpoint for arc

        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
        const points = curve.getPoints(50);
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const material = new THREE.LineDashedMaterial({
            color,
            dashSize: 2,
            gapSize: 1,
            transparent: true,
            opacity: 0.8
        });
        const line = new THREE.Line(geometry, material);
        line.computeLineDistances();
        return line;
    }
}

export default new ModelManager();
