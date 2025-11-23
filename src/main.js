import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'; 
import { Pane } from 'tweakpane'


console.log(OrbitControls)

// initialize the pane

// const pane= new Pane();

const scene = new THREE.Scene()

// add texture loader

const textureLoader = new THREE.TextureLoader()
const cubeTextureLoader = new THREE.CubeTextureLoader()

cubeTextureLoader.setPath('static/textures/cubeMap/')

const sunTexture = textureLoader.load('static/textures/cubeMap/2k_sun.jpg')
const mercuryTexture = textureLoader.load('static/textures/cubeMap/2k_mercury.jpg')
const venusTexture = textureLoader.load('static/textures/cubeMap/2k_venus_surface.jpg')
const earthTexture = textureLoader.load('static/textures/cubeMap/2k_earth_daymap.jpg')
const marsTexture = textureLoader.load('static/textures/cubeMap/2k_mars.jpg')
const moonTexture = textureLoader.load('static/textures/cubeMap/2k_moon.jpg')
// const backgroundTexture = textureLoader.load('static/textures/cubeMap/2k_stars_milky_way.jpg')

// scene.background=backgroundTexture

const backgroundCubemap=cubeTextureLoader.load([
  'px.png',
  'nx.png',
  'py.png',
  'ny.png',
  'pz.png',
  'nz.png'
])

scene.background = backgroundCubemap

const mercuryMaterial = new THREE.MeshStandardMaterial({
  map:mercuryTexture
})

const venusMaterial = new THREE.MeshStandardMaterial({
  map:venusTexture
})

const earthMaterial = new THREE.MeshStandardMaterial({
  map:earthTexture
})

const marsMaterial = new THREE.MeshStandardMaterial({
  map:marsTexture
})

const moonMaterial = new THREE.MeshStandardMaterial({
  map:moonTexture
})



const SphereGeometry = new THREE.SphereGeometry(1,32,32)
const sunMaterial = new THREE.MeshBasicMaterial({
  map:sunTexture
})

const sun = new THREE.Mesh(
  SphereGeometry,
  sunMaterial
)

sun.scale.setScalar(5)
scene.add(sun)


const planets = [
  {
    name: "Mercury",
    radius: 0.5,
    distance: 10,
    speed: 0.01,
    material: mercuryMaterial,
    moons: [],
  },
  {
    name: "Venus",
    radius: 0.8,
    distance: 15,
    speed: 0.007,
    material: venusMaterial,
    moons: [],
  },
  {
    name: "Earth",
    radius: 1,
    distance: 20,
    speed: 0.005,
    material: earthMaterial,
    moons: [
      {
        name: "Moon",
        radius: 0.3,
        distance: 3,
        speed: 0.015,
      },
    ],
  },
  {
    name: "Mars",
    radius: 0.7,
    distance: 25,
    speed: 0.003,
    material: marsMaterial,
    moons: [
      {
        name: "Phobos",
        radius: 0.1,
        distance: 2,
        speed: 0.02,
      },
      {
        name: "Deimos",
        radius: 0.2,
        distance: 3,
        speed: 0.015,
        color: 0xffffff,
      },
    ],
  },
];

const createPlanet =(planet) =>{
  // create mesh and add it to scene
  const planetMesh = new THREE.Mesh(
    SphereGeometry,
    planet.material
  )

  planetMesh.scale.setScalar(planet.radius)
  planetMesh.position.x=planet.distance
  return planetMesh
}

const createMoon =(moon)=>{
  // create mesh and add it to scene
   const moonMesh = new THREE.Mesh(
      SphereGeometry,
      moonMaterial
    )

    moonMesh.scale.setScalar(moon.radius)
    moonMesh.position.x=moon.distance
    return moonMesh

}

const planetMeshes = planets.map((planet)=>{
  const planetMesh = createPlanet(planet)
  // add it to our scene
  scene.add(planetMesh)
  // loop through each moon and create moon
  planet.moons.forEach((moon)=>{
    const moonMesh = createMoon(moon)

    planetMesh.add(moonMesh)
  })

  return planetMesh
  // add moon to planet
})

//  add ambient light as using Mesh StandardMaterial

const ambientLight = new THREE.AmbientLight(
  0xffffff,
  0.1
)

scene.add(ambientLight)
const pointLight = new THREE.PointLight(
  0xffffff,
  900
)
// pointLight.intensity = 90;  

scene.add(pointLight)
// const earthMaterial = new THREE.MeshBasicMaterial({
//   color:'blue'
// })

// const earth = new THREE.Mesh(
//   SphereGeometry,
//   earthMaterial
// )

// earth.position.x=10

// scene.add(earth)

// const moonMaterial = new THREE.MeshBasicMaterial({
//   color:'grey'
// })


// const moon = new THREE.Mesh(
//   SphereGeometry,
//   moonMaterial
// )

// moon.scale.setScalar(0.3)
// moon.position.x=2

// earth.add(moon)

// initialize the loader

// const textureLoader = new THREE.TextureLoader()

// const geometry = new THREE.BoxGeometry(1,1,1)
// const uv2Geometry =  new THREE.BufferAttribute(geometry.attributes.uv.array,2)
// geometry.setAttribute('uv2',uv2Geometry)

// const TorusKnotGeometry = new THREE.TorusKnotGeometry(0.5,0.15,100,16)
// const uv2TorusKnotGeometry = new THREE.BufferAttribute(TorusKnotGeometry.attributes.uv.array,2)
// TorusKnotGeometry.setAttribute('uv2', uv2TorusKnotGeometry)

// const planeGeomtry = new THREE.PlaneGeometry(1,1)
// const uv2PlaneGeometry = new THREE.BufferAttribute(planeGeomtry.attributes.uv.array,2)
// planeGeomtry.setAttribute('uv2', uv2PlaneGeometry)


// const SphereGeometry = new THREE.SphereGeometry(0.5,32,32)
// const uv2SphereGeometry = new THREE.BufferAttribute(SphereGeometry.attributes.uv.array,2)
// SphereGeometry.setAttribute('uv2',uv2SphereGeometry)


// const cylinderGeometry = new THREE.CylinderGeometry(0.5,0.5,1,32)
// const uv2CylinderGeometry = new THREE.BufferAttribute(cylinderGeometry.attributes.uv.array,2)
// cylinderGeometry.setAttribute('uv2', uv2CylinderGeometry)


// const geometry = new THREE.SphereGeometry(1,16,16)

// const geometry = new THREE.TorusKnotGeometry(10,3,100,16
  
// )

// Create Custom Geometry
// triangle vertices

// const vertices = new Float32Array([
//   0,0,0,
//   0,2,0,
//   2,0,0
// ])

// const bufferAttribute = new THREE.BufferAttribute(vertices,3)

// const geometry = new THREE.BufferGeometry()
// geometry.setAttribute('position', bufferAttribute)

// const material = new THREE.MeshBasicMaterial({
//   color:0x00ff00
// }) 

// initialize the texture

// const textureTest = textureLoader.load('/static/textures/whispy-grass-meadow-bl/wispy-grass-meadow_albedo.png')

// const grassAlbedo = textureLoader.load('static/textures/whispy-grass-meadow-bl/wispy-grass-meadow_albedo.png')
// const grassAo= textureLoader.load('static/textures/whispy-grass-meadow-bl/wispy-grass-meadow_ao.png')
// const grassHeight= textureLoader.load('static/textures/whispy-grass-meadow-bl/wispy-grass-meadow_height.png')
// const grassMetallic= textureLoader.load('static/textures/whispy-grass-meadow-bl/wispy-grass-meadow_metallic.png')
// const grassNormal= textureLoader.load('static/textures/whispy-grass-meadow-bl/wispy-grass-meadow_normal-olg.png')
// const grassRoughness= textureLoader.load('static/textures/whispy-grass-meadow-bl/wispy-grass-meadow_roughness.png')

// grassTexture.repeat.set(2,2)

// // grassTexture.wrapS = THREE.MirroredRepeatWrapping
// // grassTexture.wrapT = THREE.MirroredRepeatWrapping
// grassTexture.wrapS = THREE.RepeatWrapping
// grassTexture.wrapT = THREE.RepeatWrapping

// grassTexture.offset.x = 0.5

// initialze the material

// const material = new THREE.MeshStandardMaterial() 
// material.map =grassAlbedo
// material.roughnessMap = grassRoughness
// material.roughness=1

// material.metalnessMap=grassMetallic
// material.metalness=1
// // material.normalMap=grassNormal

// material.displacementMap=grassHeight
// material.displacementScale=0.1

// material.aoMap= grassAo
// material.aoMapIntensity=0.2
// // initialize  group

// const group= new THREE.Group()

// ENVIRONMENT REACTING MATERIALS

// const material = new THREE.MeshLambertMaterial()


// const material = new THREE.MeshPhongMaterial({
//   specular:0xffffff,
//   shininess:50,
//   color:'red'
// })


// const material = new THREE.MeshStandardMaterial({
//   color: 'green',
//   metalness: 0.1,
//   roughness: 0.1,
//   side: THREE.DoubleSide
// });

// const material = new THREE.MeshPhysicalMaterial({
//   color: 'green',
//   metalness: 0.1,
//   roughness: 0.1,
//   reflectivity:0.1,
//   clearcoat:0.9,
//   side: THREE.DoubleSide
// });



// material.color= new THREE.Color(0x00ff00)
// material.transparent=true
// material.opacity=0.5
// material.side=THREE.DoubleSide  //the plane geometry will not disappear on rotation 

// const fog = new THREE.Fog(0xffffff,1,10)
// scene.fog=fog
// scene.background= new THREE.Color('white')

// const cubeMesh= new THREE.Mesh(
//   cubeGeometry,
//   cubeMaterial
// )

// const mesh= new THREE.Mesh(
//   geometry,
//   material
// )

// const mesh2=new THREE.Mesh(TorusKnotGeometry, material)

// mesh2.position.x=1.5

// const plane = new THREE.Mesh(planeGeomtry, material)

// plane.position.x=-1.5
// // plane.rotation.x=-(Math.PI * 0.5)
// // plane.scale.set(100,100)

// const sphere = new THREE.Mesh(SphereGeometry, material)
// sphere.position.y=1.5

// const cylinder = new THREE.Mesh(cylinderGeometry, material)
// cylinder.position.y=-1.5

// // scene.add(mesh)
// // scene.add(mesh2)
// // scene.add(plane)
// group.add(sphere, cylinder, mesh, mesh2, plane)
// // group.add(plane)
// scene.add(group)


// // initialize the light

// const light = new THREE.AmbientLight(0xffffff,0.5)
// scene.add(light)

// const pointLight = new THREE.PointLight(0xffffff,1.2)
// pointLight.intensity = 90;        // very bright for a quick test
// pointLight.position.set(5,5,5);   // move closer to objects

// scene.add(pointLight)


// cubeMesh.position.y=1

// scene.add(cubeMesh)

// cubeMesh.rotation.reorder('YXZ')

// cubeMesh.rotation.y = THREE.MathUtils.degToRad(90)
// cubeMesh.rotation.x = THREE.MathUtils.degToRad(45)


// const tempVector= new THREE.Vector3(0,0,0)

// cubeMesh.position.copy(tempVector)

// cubeMesh.position.y=1
// cubeMesh.position.z=-1

// const axisHelper= new THREE.AxesHelper(2)
// scene.add(axisHelper)
// Initialize the camera

const camera = new THREE.PerspectiveCamera(35,
  window.innerWidth/window.innerHeight,
  0.1,
  400
)




// const aspectRatio = window.innerWidth/ window.innerHeight

// const camera = new THREE.OrthographicCamera(
//   -1*aspectRatio, 
//    1*aspectRatio,
//    1,
//    -1,
//    0.1,
//    200
// )

// console.log(window.innerWidth, window.innerHeight)

camera.position.z = 100
camera.position.y=5
// scene.add(camera)


// Initialize the renderer

const canvas = document.querySelector('canvas.threejs')
// console.log(canvas)

const renderer = new THREE.WebGLRenderer({
  canvas:canvas,
  antialias:true
})
renderer.setSize(window.innerWidth, window.innerHeight)
const maxPixelRatio = Math.min(window.devicePixelRatio,3)
renderer.setPixelRatio(maxPixelRatio)

// initialize the controls

const controls = new OrbitControls(camera, canvas)
controls.enableDamping= true
// controls.autoRotate= true

window.addEventListener('resize', ()=> {
  camera.aspect = window.innerWidth/ window.innerHeight;
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})

// const loop = () =>{
//   console.log('loop')
//   loop()
// }

// loop()

// will crash don't match refresh rate

// const clock = new THREE.Clock()
// let previousTime = 0

// initialize the clock

// const clock = new THREE.Clock()


const renderloop=()=>{
  
  // group.children.forEach((child)=>{
  //   // children.rotation.y+=0.01  //rotate all figures
  //   if(child instanceof THREE.Mesh){
  //     child.rotation.y+=0.01
  //   }
  // })
  // const currentTime = clock.getElapsedTime()
  // const delta = currentTime - previousTime

  // previousTime = currentTime

  // cubeMesh.rotation.y+= THREE.MathUtils.degToRad(1) *delta * 20

  // // cubeMesh.position.x+=1*delta
  // cubeMesh.scale.x =Math.sin(currentTime)+1

  // ADD ANIMATION OF SOLAR SYSTEM

  // const elapsedTime = clock.getElapsedTime()

  // earth.rotation.y+=0.01
  // earth.position.x = Math.sin(elapsedTime) * 10
  // earth.position.z = Math.cos(elapsedTime) * 10
  
  // moon.position.x = Math.sin(elapsedTime) * 2
  // moon.position.z = Math.cos(elapsedTime) * 2

  planetMeshes.forEach((planet, planetIndex)=>{
    planet.rotation.y+=planets[planetIndex].speed
    planet.position.x = Math.sin(planet.rotation.y) * planets[planetIndex].distance
    planet.position.z = Math.cos(planet.rotation.y) * planets[planetIndex].distance
    planet.children.forEach((moon, moonIndex)=>{
      moon.rotation.y+= planets[planetIndex].moons[moonIndex].speed
      moon.position.x = Math.sin(moon.rotation.y) * planets[planetIndex].moons[moonIndex].distance
      moon.position.z = Math.cos(moon.rotation.y) * planets[planetIndex].moons[moonIndex].distance
    })
  })

  controls.update()
  renderer.render(scene,camera) 
  window.requestAnimationFrame(renderloop)
}

renderloop()


// renderer.render(scene,camera)   //rendered 1 time only per frame  so orbit control not workingppl.;/