---
title: "Projects"
seo_description: "Selected open-source systems and research projects by Muxin (Murphy) Tian, including HybridInference, FreeInference, OpenManus-RL, and ChromiumOS farfetchd."
layout: archive
permalink: /projects/
author_profile: true
page_class: "site-page projects-page"
eyebrow: "Build / Open source"
hero_code: "BLD"
github_stars: true
---

{% include base_path %}

<header class="inner-section-heading">
  <div>
    <p>Projects</p>
    <h2>Selected Projects</h2>
  </div>
</header>

<div class="project-container">

<div class="project-entry">
  <div class="project-image">
    <img src="{{ site.baseurl }}/images/logos/freeinference-logo.svg" alt="FreeInference Logo" loading="eager" decoding="async">
  </div>
  <div class="project-content">
    <div class="project-header">
      <h3 class="project-title">HybridInference</h3>
      <div class="project-meta">
        <div class="project-role">Harvard MadSys Lab</div>
      </div>
    </div>
    <div class="project-description">
      An open-source platform for self-hosted LLM serving. It helps small and medium-sized businesses and research labs deploy their own LLM proxy optimized to minimize cost and latency. The platform powers <a href="https://freeinference.org/" target="_blank" rel="noopener noreferrer">FreeInference</a>, a free inference service for open-source, research, and education.
    </div>
  </div>
  <div class="project-stack">
    <section class="project-layer" aria-labelledby="hybrid-layer-platform">
      <h4 class="project-layer__label" id="hybrid-layer-platform"><span>01</span> Platform</h4>
      <div class="project-tiles">
        <div class="project-tile">
          <div class="project-tile__header">
            <h5 class="project-tile__title">hybridInference</h5>
            {% include github-stars.html repo="HarvardMadSys/hybridInference" %}
          </div>
          <p>A Hybrid LLM Inference Gateway for Local GPUs and Cloud APIs</p>
          <div class="project-tile__links">
            <a href="https://github.com/HarvardMadSys/hybridInference" target="_blank" rel="noopener noreferrer" aria-label="hybridInference on GitHub">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://doc.hybridinference.org/" target="_blank" rel="noopener noreferrer" aria-label="hybridInference documentation">Docs <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div class="project-tile">
          <div class="project-tile__header">
            <h5 class="project-tile__title">hybridInference-cloud-agent</h5>
            {% include github-stars.html repo="HarvardMadSys/hybridInference-cloud-agent" %}
          </div>
          <p>Cloud Agent Infrastructure in hybridInference</p>
          <div class="project-tile__links">
            <a href="https://github.com/HarvardMadSys/hybridInference-cloud-agent" target="_blank" rel="noopener noreferrer" aria-label="hybridInference-cloud-agent on GitHub">GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
    <section class="project-layer" aria-labelledby="hybrid-layer-algorithms">
      <h4 class="project-layer__label" id="hybrid-layer-algorithms"><span>02</span> Algorithms</h4>
      <div class="project-tiles">
        <div class="project-tile">
          <div class="project-tile__header">
            <h5 class="project-tile__title">RouteWise</h5>
            {% include github-stars.html repo="HarvardMadSys/RouteWise" %}
          </div>
          <p>Latency–Cost Optimization for Multi-Provider LLM Routing</p>
          <div class="project-tile__links">
            <a href="https://github.com/HarvardMadSys/RouteWise" target="_blank" rel="noopener noreferrer" aria-label="RouteWise on GitHub">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://harvardmadsys.github.io/RouteWise/" target="_blank" rel="noopener noreferrer" aria-label="RouteWise documentation">Docs <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div class="project-tile">
          <div class="project-tile__header">
            <h5 class="project-tile__title">Nimbus</h5>
            {% include github-stars.html repo="HarvardMadSys/Nimbus" %}
          </div>
          <p>Serving LLMs on Local GPUs with SLO-Aware Remote Offloading</p>
          <div class="project-tile__links">
            <a href="https://github.com/HarvardMadSys/Nimbus" target="_blank" rel="noopener noreferrer" aria-label="Nimbus on GitHub">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://harvardmadsys.github.io/Nimbus/" target="_blank" rel="noopener noreferrer" aria-label="Nimbus documentation">Docs <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
    <section class="project-layer" aria-labelledby="hybrid-layer-data">
      <h4 class="project-layer__label" id="hybrid-layer-data"><span>03</span> Data</h4>
      <div class="project-tiles">
        <div class="project-tile">
          <div class="project-tile__header">
            <h5 class="project-tile__title">OpenInfra</h5>
          </div>
          <p>A public dashboard for some of the GPUs and serving engine behind FreeInference</p>
          <div class="project-tile__links">
            <a href="https://openinfra.freeinference.org/" target="_blank" rel="noopener noreferrer" aria-label="OpenInfra live dashboard">Dashboard <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div class="project-tile">
          <div class="project-tile__header">
            <h5 class="project-tile__title">OpenData</h5>
          </div>
          <p>A dataset hub for LLM serving research</p>
          <div class="project-tile__links">
            <a href="https://data.freeinference.org/" target="_blank" rel="noopener noreferrer" aria-label="OpenData dataset hub">Data Hub <span aria-hidden="true">↗</span></a>
            <a href="https://huggingface.co/datasets/harvardMadsys/freeinference_agentic_trace" target="_blank" rel="noopener noreferrer" aria-label="FreeInference Agentic Trace dataset on Hugging Face">Dataset <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
  </div>
</div>

<div class="project-entry">
  <div class="project-image">
    <img src="{{ site.baseurl }}/images/logos/openmanus-logo.jpg" alt="OpenManus-RL Logo" loading="eager" decoding="async">
  </div>
  <div class="project-content">
    <div class="project-header">
      <h3 class="project-title">OpenManus-RL</h3>
      <div class="project-meta">
        {% include github-stars.html repo="OpenManus/OpenManus-RL" %}
      </div>
    </div>
    <div class="project-description">
      An open-source initiative collaboratively led by Ulab-UIUC and MetaGPT, extending the original <a href="https://github.com/FoundationAgents/OpenManus" target="_blank">@OpenManus</a> project. Inspired by successful RL tuning for reasoning LLM such as DeepSeek-R1, we explore new paradigms for RL-based LLM agent tuning, particularly building upon foundations.
    </div>
    <div class="project-links">
      <a href="https://github.com/OpenManus/OpenManus-RL" class="project-btn primary" target="_blank">View on GitHub</a>
    </div>
  </div>
</div>

<div class="project-entry">
  <div class="project-image">
    <img src="{{ site.baseurl }}/assets/images/GSoc-icon.svg" alt="GSoC Logo" loading="eager" decoding="async">
  </div>
  <div class="project-content">
    <div class="project-header">
      <h3 class="project-title">ChromiumOS - farfetchd</h3>
      <div class="project-meta">
        {% include github-stars.html repo="chromium/chromium" %}
      </div>
    </div>
    <div class="project-description">
      Selected as a Google Summer of Code 2025 contributor, this project enhances ChromiumOS's farfetchd service by implementing advanced kernel tracing and replaying capabilities, achieving significant reductions in application cold start latency.
    </div>
    <div class="project-links">
      <a href="https://summerofcode.withgoogle.com/programs/2025/projects/w9IS12mr" class="project-btn primary" target="_blank">View on GSoC</a>
      <a href="https://chromium.googlesource.com/chromiumos/platform2/+/HEAD/farfetchd/" class="project-btn" target="_blank" rel="noopener noreferrer">View Source</a>
    </div>
  </div>
</div>

</div>
