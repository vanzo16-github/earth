import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import vertex from './shader/vertex.glsl';
import fragment from './shader/fragment.glsl';


// Инициализация шаблона
const init = () => {
    const sizes = {
        width: window.innerWidth,
        height: window.innerHeight,
    };

    const scene = new THREE.Scene();
    const canvas = document.querySelector('.canvas');
    const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 1000);
    camera.position.z = 50;

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;

    // const atmosphereParameters = {};
    // atmosphereParameters.Day = "#00aaff";
    // atmosphereParameters.Night = "#ff6600";

    const renderer = new THREE.WebGLRenderer({ canvas });
    renderer.setSize(sizes.width, sizes.height);
    renderer.render(scene, camera);

    // Texture
    const textureLoader = new THREE.TextureLoader();
    const textureDay = textureLoader.load('./textures/daymap.jpg');
    textureDay.colorSpace = THREE.SRGBColorSpace;
    const textureNight = textureLoader.load('./textures/nightmap.jpg');
    textureNight.colorSpace = THREE.SRGBColorSpace;
    const textureClouds = textureLoader.load('./textures/clouds.jpg');

    // Sphere
    const geometry = new THREE.SphereGeometry(20, 32, 16);
    const material = new THREE.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        uniforms: {
            uTextureDay: new THREE.Uniform(textureDay),
            uTextureNight: new THREE.Uniform(textureNight),
            uTextureClouds: new THREE.Uniform(textureClouds),
            uSunDirection: { value: new THREE.Vector3(-1.0, 0.0, 0.0) },
            // uAtmosphereDay: new THREE.Uniform(new THREE.Color(atmosphereParameters.Day)),
            // uAtmosphereNight: new THREE.Uniform(new THREE.Color(atmosphereParameters.Night)),
        }
    })
    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);

    // Animation
    function animate() {
        requestAnimationFrame(animate);
        sphere.rotation.y += 0.001;
        renderer.render(scene, camera);
    };
    animate();


    // Базовые обпаботчики событий длы поддержки ресайза
    window.addEventListener('resize', () => {
        // Обновляем размеры
        sizes.width = window.innerWidth;
        sizes.height = window.innerHeight;

        // Обновляем соотношение сторон камеры
        camera.aspect = sizes.width / sizes.height;
        camera.updateProjectionMatrix();

        // Обновляем renderer
        renderer.setSize(sizes.width, sizes.height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.render(scene, camera);
    });

    // Сделать во весь экран по двойному клику мыши
    window.addEventListener('dblclick', () => {
        if (!document.fullscreenElement) {
            canvas.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    });
};

init();