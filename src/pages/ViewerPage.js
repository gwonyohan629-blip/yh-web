import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as THREE from 'three';
export default function ViewerPage() {
    const { t } = useTranslation();
    const containerRef = useRef(null);
    const rendererRef = useRef(null);
    const sceneRef = useRef(null);
    const cameraRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(true);
    useEffect(() => {
        if (!containerRef.current)
            return;
        const width = containerRef.current.clientWidth;
        const height = containerRef.current.clientHeight;
        // Scene
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x1a1a24);
        sceneRef.current = scene;
        // Camera
        const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
        camera.position.set(0, 1.5, 4);
        cameraRef.current = camera;
        // Renderer
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.shadowMap.enabled = true;
        containerRef.current.appendChild(renderer.domElement);
        rendererRef.current = renderer;
        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);
        const dirLight = new THREE.DirectionalLight(0xffffff, 1.0);
        dirLight.position.set(5, 10, 5);
        dirLight.castShadow = true;
        scene.add(dirLight);
        const fillLight = new THREE.DirectionalLight(0x6366f1, 0.3);
        fillLight.position.set(-5, 0, -5);
        scene.add(fillLight);
        // Grid
        const grid = new THREE.GridHelper(10, 20, 0x2a2a3a, 0x2a2a3a);
        scene.add(grid);
        // Placeholder humanoid figure
        const bodyGroup = new THREE.Group();
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0x6366f1, roughness: 0.4, metalness: 0.2 });
        // Torso
        const torso = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.3), bodyMat);
        torso.position.y = 1.2;
        bodyGroup.add(torso);
        // Head
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 16), bodyMat);
        head.position.y = 1.9;
        bodyGroup.add(head);
        // Arms
        const armMat = new THREE.MeshStandardMaterial({ color: 0x818cf8, roughness: 0.4 });
        const armGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.6, 8);
        const leftArm = new THREE.Mesh(armGeo, armMat);
        leftArm.position.set(-0.45, 1.2, 0);
        leftArm.rotation.z = Math.PI / 6;
        bodyGroup.add(leftArm);
        const rightArm = new THREE.Mesh(armGeo, armMat);
        rightArm.position.set(0.45, 1.2, 0);
        rightArm.rotation.z = -Math.PI / 6;
        bodyGroup.add(rightArm);
        // Legs
        const legGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.7, 8);
        const leftLeg = new THREE.Mesh(legGeo, armMat);
        leftLeg.position.set(-0.18, 0.45, 0);
        bodyGroup.add(leftLeg);
        const rightLeg = new THREE.Mesh(legGeo, armMat);
        rightLeg.position.set(0.18, 0.45, 0);
        bodyGroup.add(rightLeg);
        scene.add(bodyGroup);
        // Animation loop
        const clock = new THREE.Clock();
        const animate = () => {
            requestAnimationFrame(animate);
            const elapsed = clock.getElapsedTime();
            if (isPlaying) {
                bodyGroup.position.y = Math.sin(elapsed * 1.5) * 0.05;
                bodyGroup.rotation.y = Math.sin(elapsed * 0.5) * 0.1;
            }
            renderer.render(scene, camera);
        };
        animate();
        // Resize handler
        const handleResize = () => {
            if (!containerRef.current)
                return;
            const w = containerRef.current.clientWidth;
            const h = containerRef.current.clientHeight;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        };
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
            renderer.dispose();
            if (containerRef.current && renderer.domElement.parentNode === containerRef.current) {
                containerRef.current.removeChild(renderer.domElement);
            }
        };
    }, [isPlaying]);
    return (_jsx("div", { className: "min-h-screen bg-dark-bg p-6", children: _jsxs("div", { className: "max-w-6xl mx-auto", children: [_jsx("h1", { className: "text-4xl font-bold text-white mb-6", children: t('viewer.title') }), _jsxs("div", { className: "bg-dark-surface border border-dark-border rounded-2xl overflow-hidden mb-6", children: [_jsx("div", { ref: containerRef, style: { height: '500px' } }), _jsxs("div", { className: "flex items-center justify-between px-6 py-4 border-t border-dark-border", children: [_jsx("div", { className: "flex gap-2", children: _jsx("button", { onClick: () => setIsPlaying(!isPlaying), className: "px-4 py-2 bg-brand/10 hover:bg-brand/20 border border-brand/20 rounded-lg text-brand-light font-medium transition-colors", children: isPlaying ? t('viewer.pause') : t('viewer.play') }) }), _jsx("p", { className: "text-dark-muted text-sm", children: "Drag to orbit \u2022 Scroll to zoom" })] })] })] }) }));
}
