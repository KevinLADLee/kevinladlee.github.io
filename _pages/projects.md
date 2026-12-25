---
layout: page
title: Robot Infra
permalink: /projects/
description: I build hardware and open-source software to test navigation algorithms in simulation and on real robots.
nav: true
nav_order: 3
video_previews: true
---

{% include robot_platforms.liquid %}

<section class="infra-section" id="field-trials" aria-labelledby="trials-heading">
  <div class="section-heading">
    <h2 id="trials-heading">Field trials</h2>
    <a href="#software">Open-source tools <i class="ti ti-arrow-down" aria-hidden="true"></i></a>
  </div>
  <div class="robot-grid">
    <figure>
      <video data-preview controls muted loop playsinline preload="none" poster="{{ '/assets/img/robot-infra/go2-court.webp' | relative_url }}"
        src="{{ '/assets/img/robot-infra/go2-court.mp4' | relative_url }}" aria-label="A Unitree Go2 walking across campus to a basketball court, with its camera view and map"></video>
      <figcaption>
        <h3>Aerial-to-ground navigation</h3>
        <p>The Unitree Go2 uses georeferenced UAV imagery to localize a target beyond its sensing range, then plans a route to the retrieved coordinates.</p>
        <div class="trial-links">
          <a href="{{ '/publications/#memory%20in%20the%20sky' | relative_url }}">Memory in the Sky</a>
          <a href="https://github.com/SIAT-INVS/OpenMAMS"><i class="ti ti-brand-github" aria-hidden="true"></i> OpenMAMS</a>
        </div>
      </figcaption>
    </figure>
    <figure>
      <video data-preview controls muted loop playsinline preload="none" poster="{{ '/assets/img/publication_preview/direct.webp' | relative_url }}"
        src="{{ '/assets/img/publication_preview/direct.mp4' | relative_url }}" aria-label="A small wheeled robot nudging a box aside and passing through a curtain"></video>
      <figcaption>
        <h3>Contact-tolerant motion planning</h3>
        <p>DCT uses a vision-language model to distinguish movable obstacles from rigid structures. The planner retains these classifications across LiDAR scans.</p>
        <div class="trial-links">
          <a href="{{ '/publications/#direct%20contact' | relative_url }}">DCT paper</a>
          <a href="https://github.com/ChrisLeeUM/DCT"><i class="ti ti-brand-github" aria-hidden="true"></i> DCT code</a>
        </div>
      </figcaption>
    </figure>
  </div>
</section>

<section class="infra-section" id="software" aria-labelledby="software-heading">
  <div class="section-heading">
    <h2 id="software-heading">Open-source tools</h2>
  </div>
  <div class="project-list">
    {% assign projects = site.projects | sort: 'importance' %}
    {% for project in projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
</section>
