---
title: 3D 模型
description: 英雄联盟、云顶之弈、无畏契约、2XKO 和符文大地传说的模型，都是 .glb 文件，并附有一个可以显示任意模型的网页。
order: 7
---

# 3D 模型

我们把五款游戏的模型转成 `.glb` 文件。浏览器、Blender 和游戏引擎都能直接打开：形状、骨骼、贴图和动画都在一个文件里。

| 游戏 | 有哪些模型 | 示例 | 列表 |
| --- | --- | --- | --- |
| [英雄联盟](../league/models.md) | 皮肤、炫彩、野怪、小兵、防御塔、宠物和守卫，`9.7` 起的每个版本都有；[地图](../league/maps.md)从 `16.24` 起 | [`/latest/champion/ahri/model`](https://cdn.communitydragon.org/latest/champion/ahri/model) | [`characters.json`](https://raw.communitydragon.org/latest/cdragon/models/characters.json) |
| [云顶之弈](../games/tft-models.md) | 弈子、野怪、小小英雄和棋盘，`19.2` 起 | [`/tft/latest/champion/ahri/model`](https://cdn.communitydragon.org/tft/latest/champion/ahri/model) | [`models.json`](https://static.communitydragon.org/tft/latest/cdragon/models/models.json) |
| [无畏契约](../games/valorant-models.md) | 武器皮肤、近战武器、挂饰、英雄和[地图](../games/valorant-models.md#地图)，`13.11` 起 | [`/val/latest/agent/jett/model`](https://cdn.communitydragon.org/val/latest/agent/jett/model) | [`models.json`](https://static.communitydragon.org/val/latest/cdragon/models/models.json) |
| [2XKO](../games/2xko-models.md) | 角色、皮肤、战斗中使用的物件和[场景](../games/2xko-models.md#场景)，`1.3.3` 起 | [`/2xko/latest/fighter/ahri/model`](https://cdn.communitydragon.org/2xko/latest/fighter/ahri/model) | [`models.json`](https://static.communitydragon.org/2xko/latest/cdragon/models/models.json) |
| [符文大地传说](../games/runeterra-models.md) | 宠物和牌桌，`7.11.16` 起 | [`/lor/latest/guardian/gloomtooth/model`](https://cdn.communitydragon.org/lor/latest/guardian/gloomtooth/model) | [`models.json`](https://static.communitydragon.org/lor/latest/cdragon/models/models.json) |

第三列是 `https://cdn.communitydragon.org` 上的[短链接](../cdn.md)，打开就是对应的文件。

在 explore 上可以直接查看[英雄联盟](https://explore.communitydragon.cn/lol/latest/?view=skins)、[云顶之弈](https://explore.communitydragon.cn/tft/latest/?view=models)、[无畏契约](https://explore.communitydragon.cn/val/latest/?view=models)、[2XKO](https://explore.communitydragon.cn/2xko/latest/?view=models) 和[符文大地传说](https://explore.communitydragon.cn/lor/latest/?view=models)的模型，喜欢的可以保存下来。

## 模型的图片

需要缩略图、表情包或视频素材时，可以直接让 explore 画出来。转到你想要的角度，选好动画和颜色，隐藏不需要的部件，然后点击**下载**。以下几种都是透明背景：

| | 得到的文件 |
| --- | --- |
| **图片** | 当前画面的 PNG，长边 2048 像素 |
| **动态图片** | 完整播放一遍并无限循环的 WebP，长边 512 像素。Safari 会生成动态 PNG，长边 384 像素。特别长的动画只保留前 16 秒左右，Safari 为 10 秒 |
| **视频用的图片** | 动画的每一帧都是一张 PNG，打包成 zip，文件名写明每秒多少帧。视频软件可以把它们作为图像序列导入 |

光效在深色背景上和游戏里一样，在白色背景上会显得很淡。

## 放到网页上

用 [`<model-viewer>`](https://modelviewer.dev) 显示模型，不需要自己写代码：

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@google/model-viewer/dist/model-viewer.min.js"></script>

<model-viewer
  src="https://cdn.communitydragon.org/latest/champion/ahri/model"
  autoplay camera-controls environment-image="neutral"
  style="width: 400px; height: 500px"></model-viewer>
```

用 `animation-name` 选择动画，用 `variant-name` 选择颜色。每款游戏的页面都写明了有哪些可选。

## 用 three.js 写自己的网页

下面是一个完整的网页，适用于每款游戏的每个模型：

```html
<!doctype html>
<style>body { margin: 0; background: #1b1d22 }</style>
<script type="importmap">
  { "imports": {
    "three": "https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.js",
    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.188.0/examples/jsm/"
  } }
</script>
<script type="module">
  import * as THREE from "three";
  import { OrbitControls } from "three/addons/controls/OrbitControls.js";
  import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
  import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

  const file = "https://cdn.communitydragon.org/latest/champion/ahri/model";

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(innerWidth, innerHeight);
  document.body.append(renderer.domElement);

  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment()).texture;

  const { scene: model, animations } = await new GLTFLoader().loadAsync(file);
  scene.add(model);

  // 模型大小不一：把镜头放到能看到整个模型的位置
  const box = new THREE.Box3().setFromObject(model);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3()).length();
  const camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, size / 100, size * 100);
  camera.position.copy(center).add(new THREE.Vector3(0, 0, size * 1.5));
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(center);

  const mixer = new THREE.AnimationMixer(model);
  if (animations[0]) mixer.clipAction(animations[0]).play();

  let last = performance.now();
  renderer.setAnimationLoop((now) => {
    mixer.update((now - last) / 1000);
    last = now;
    controls.update();
    renderer.render(scene, camera);
  });
</script>
```

## 各游戏的区别

| | 英雄联盟 | 云顶之弈 | 无畏契约 | 2XKO | 符文大地传说 |
| --- | --- | --- | --- | --- | --- |
| 大小 | 一个单位等于游戏里的 100 | 米 | 米 | 米 | 游戏自己的单位：牌桌宽 3.5，宠物高 0.2 到 0.3 |
| 光照 | 需要 | 需要 | 需要，配合环境贴图效果最好 | 已经画在贴图上，场景里的灯光不起作用 | 也画在贴图上 |
| 颜色 | 每个炫彩是单独的模型 | 单独的模型 | 都在一个文件里 | 都在一个文件里 | 单独的模型 |
| 动画 | 一个，加 `?animations=all` 得到全部 | 全部 | 英雄和部分挂饰有动画 | 十二个 | 宠物有全部动画，牌桌没有 |

所有模型都是 Y 轴朝上。一个文件包含多种颜色时，使用的是 `KHR_materials_variants`：three.js 有[切换颜色的示例](https://threejs.org/examples/#webgl_loader_gltf_variants)；在 Blender 里，需要先在 glTF 插件的设置中打开 “Material Variants”。

光效、烟雾和流动的表面在游戏里是由程序画出来的，文件里没有。

## 使用之前

模型的版权属于拳头游戏。拳头的 [Legal Jibber Jabber](https://www.riotgames.com/en/legal) 说明了粉丝项目可以怎样使用它们。
