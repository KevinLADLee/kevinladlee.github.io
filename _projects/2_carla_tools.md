---
layout: page
title: CARLA Dataset Tools
description: Tools to record synchronized sensor data and label autonomous driving datasets in CARLA.
img: /assets/img/publication_preview/federated.webp
image_alt: Simulated street scenes in CARLA
importance: 2
category: Autonomous Driving
github: KevinLADLee/carla_dataset_tools
video_previews: true
---

I built [carla_dataset_tools](https://github.com/KevinLADLee/carla_dataset_tools) to collect camera images, LiDAR scans and vehicle poses at the same instant in CARLA. Synchronizing those measurements lets us match a point in a scan to the image captured from a moving vehicle.

## How we used it

My collaborators and I used these tools to build the data recorder for [CarlaFLCAV](https://siat-invs.github.io/CarlaFLCAV/#carla). We collected observations from vehicles and roadside sensors to study how they can train perception models together.

<video data-preview controls muted loop playsinline preload="none" class="w-100 h-auto rounded" width="1088" height="612" aria-label="Three simulated drones recording synchronized views of traffic in CARLA"
  poster="{{ '/assets/img/robot-infra/carla-uav.webp' | relative_url }}" src="{{ '/assets/img/robot-infra/carla-uav.mp4' | relative_url }}"></video>

We later used the tools for [OpenMAMS](https://github.com/SIAT-INVS/OpenMAMS). In the recording above, three simulated drones look at the same city from different viewpoints. Each panorama is paired with a perspective view and a description of what the drone saw.

## Related work

- [Federated Deep Learning Meets Autonomous Vehicle Perception]({{ '/publications/#federated%20deep' | relative_url }})
- [Memory in the Sky]({{ '/publications/#memory%20in%20the%20sky' | relative_url }})
- [CARLA_INVS on GitHub](https://github.com/zijianzhang/CARLA_INVS)
