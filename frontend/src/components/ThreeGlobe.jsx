import React, { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import useStore from '../store/useStore';
import { getSunPosition } from '../utils/solar';

const latLonToVector3 = (lat, lon, radius) => {
    const phi = (90 - lat) * (Math.PI / 180), theta = (lon + 180) * (Math.PI / 180);
    return new THREE.Vector3(-radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta));
};

const ThreeGlobe = () => {
    const mountRef = useRef(null);
    const sceneRef = useRef(null);
    const cameraRef = useRef(null);
    const rendererRef = useRef(null);
    const markerGroupRef = useRef(null);

    const { planes = [], selectedAsset, setSelectedAsset } = useStore();

    useEffect(() => {
        if (!mountRef.current) return;
        const width = mountRef.current.clientWidth, height = mountRef.current.clientHeight;
        
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x020205);
        sceneRef.current = scene;

        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
        camera.position.z = 15;
        cameraRef.current = camera;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(window.devicePixelRatio);
        mountRef.current.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        const markerGroup = new THREE.Group(); scene.add(markerGroup); markerGroupRef.current = markerGroup;

        // 🔵 GUARANTEED VISIBLE EARTH
        // Using MeshBasicMaterial - NO LIGHTS REQUIRED.
        const earthGeo = new THREE.SphereGeometry(5, 64, 64);
        const earthMat = new THREE.MeshBasicMaterial({ 
            color: 0x224488, // Deep blue base
            transparent: false 
        });
        const earth = new THREE.Mesh(earthGeo, earthMat);
        scene.add(earth);

        // Texture Loader
        const tex = new THREE.TextureLoader();
        tex.setCrossOrigin('anonymous');
        
        // Load textures into the BASIC material
        tex.load('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg', (map) => {
            earth.material.map = map;
            earth.material.color.set(0xffffff); // Reset color to let map show
            earth.material.needsUpdate = true;
            console.log('Texture applied to Basic Material');
        }, null, (err) => {
            console.error('Texture Load Error:', err);
        });

        // Simple Atmosphere (Additive)
        const atmos = new THREE.Mesh(new THREE.SphereGeometry(5.2, 64, 64), new THREE.MeshBasicMaterial({
            color: 0x00f3ff, transparent: true, opacity: 0.15, side: THREE.BackSide, blending: THREE.AdditiveBlending
        }));
        scene.add(atmos);

        // Standard Three.js Lighting (for other objects)
        scene.add(new THREE.AmbientLight(0xffffff, 0.5));
        const sun = new THREE.DirectionalLight(0xffffff, 1.0);
        sun.position.set(5, 5, 10);
        scene.add(sun);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;

        const onMouseUp = (e) => {
            const rect = renderer.domElement.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(x,y), camera);
            const hits = rc.intersectObjects(markerGroup.children, true);
            if (hits.length > 0) {
                const o = hits[0].object;
                if (o.userData?.asset) setSelectedAsset(o.userData.asset);
            }
        };
        renderer.domElement.addEventListener('mouseup', onMouseUp);

        window.addEventListener('resize', () => {
            const w = mountRef.current.clientWidth, h = mountRef.current.clientHeight;
            camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
        });

        let frame;
        const animate = () => {
            frame = requestAnimationFrame(animate);
            controls.update();
            renderer.render(scene, camera);
        };
        animate();

        return () => { cancelAnimationFrame(frame); renderer.dispose(); };
    }, []);

    useEffect(() => {
        if (!markerGroupRef.current) return;
        const mg = markerGroupRef.current; mg.clear();

        planes.forEach(p => {
            if (!p.latitude || !p.longitude) return;
            const pos = latLonToVector3(p.latitude, p.longitude, 5.05);
            const isSel = selectedAsset?.id === p.id;
            
            // Bright red for visibility testing
            const plane = new THREE.Mesh(
                new THREE.SphereGeometry(0.15, 8, 8), 
                new THREE.MeshBasicMaterial({ color: isSel ? 0xffffff : 0xff3c00 })
            );
            plane.position.copy(pos);
            plane.userData = { asset: p };
            mg.add(plane);
        });

    }, [planes, selectedAsset]);

    return (
        <div ref={mountRef} className="globe-unbreakable-v2" style={{ 
            width: '100vw', height: '100vh', position: 'absolute', top: 0, left: 0, zIndex: 1, pointerEvents: 'auto'
        }} />
    );
};

export default ThreeGlobe;
