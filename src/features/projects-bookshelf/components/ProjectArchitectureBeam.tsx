import React, { useRef } from 'react';
import { AnimatedBeam } from './AnimatedBeam';

interface ProjectArchitectureBeamProps {
  activeIdx: number;
}

interface ArchNode {
  id: string;
  label: string;
  sub: string;
}

interface ArchConfig {
  badge: string;
  title: string;
  inputs: [ArchNode, ArchNode];
  core: ArchNode;
  outputs: [ArchNode, ArchNode];
}

const ARCH_CONFIGS: ArchConfig[] = [
  {
    badge: 'LIVE ARCHITECTURE PIPELINE · 01',
    title: 'Smart City Traffic Management — Data Flow',
    inputs: [
      { id: 'osm', label: 'OSM / OSRM', sub: 'Road Graph & Routes' },
      { id: 'gis', label: 'Leaflet GIS', sub: 'Nagpur Live Map' },
    ],
    core: { id: 'fastapi', label: 'FastAPI Engine', sub: 'Async Inference API' },
    outputs: [
      { id: 'xgboost', label: 'XGBoost 15m', sub: 'Congestion Forecast' },
      { id: 'alerts', label: 'Civic Alerts', sub: 'Dynamic Rerouting' },
    ],
  },
  {
    badge: 'LIVE ARCHITECTURE PIPELINE · 02',
    title: 'Smart IV Drip Monitoring — IoT Telemetry Flow',
    inputs: [
      { id: 'optical', label: 'Optical Sensor', sub: 'Drop Rate Detection' },
      { id: 'esp32', label: 'ESP32 MCU', sub: 'Edge Filtering' },
    ],
    core: { id: 'mqtt', label: 'MQTT Broker', sub: 'Sub-second Pub/Sub' },
    outputs: [
      { id: 'telemetry', label: 'Web Telemetry', sub: 'Live Ward Dashboard' },
      { id: 'clinical', label: 'Clinical Alerts', sub: 'Occlusion & Empty' },
    ],
  },
];

export default function ProjectArchitectureBeam({ activeIdx }: ProjectArchitectureBeamProps) {
  const config = ARCH_CONFIGS[activeIdx] || ARCH_CONFIGS[0];
  const containerRef = useRef<HTMLDivElement>(null);

  const in1Ref = useRef<HTMLDivElement>(null);
  const in2Ref = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const out1Ref = useRef<HTMLDivElement>(null);
  const out2Ref = useRef<HTMLDivElement>(null);

  return (
    <div className="arch-beam-shell">
      <div className="arch-beam-header">
        <span className="arch-beam-badge">{config.badge}</span>
        <h3 className="arch-beam-title">{config.title}</h3>
      </div>

      <div className="arch-beam-canvas" ref={containerRef}>
        <div className="arch-beam-grid">
          <div className="arch-beam-col">
            <div className="arch-beam-node" ref={in1Ref}>
              <span className="arch-beam-node__dot arch-beam-node__dot--sky" aria-hidden="true" />
              <div className="arch-beam-node__text">
                <strong>{config.inputs[0].label}</strong>
                <span>{config.inputs[0].sub}</span>
              </div>
            </div>
            <div className="arch-beam-node" ref={in2Ref}>
              <span className="arch-beam-node__dot arch-beam-node__dot--sky" aria-hidden="true" />
              <div className="arch-beam-node__text">
                <strong>{config.inputs[1].label}</strong>
                <span>{config.inputs[1].sub}</span>
              </div>
            </div>
          </div>

          <div className="arch-beam-col arch-beam-col--center">
            <div className="arch-beam-node arch-beam-node--core" ref={coreRef}>
              <span className="arch-beam-node__dot arch-beam-node__dot--gold" aria-hidden="true" />
              <div className="arch-beam-node__text">
                <strong>{config.core.label}</strong>
                <span>{config.core.sub}</span>
              </div>
            </div>
          </div>

          <div className="arch-beam-col">
            <div className="arch-beam-node" ref={out1Ref}>
              <span className="arch-beam-node__dot arch-beam-node__dot--emerald" aria-hidden="true" />
              <div className="arch-beam-node__text">
                <strong>{config.outputs[0].label}</strong>
                <span>{config.outputs[0].sub}</span>
              </div>
            </div>
            <div className="arch-beam-node" ref={out2Ref}>
              <span className="arch-beam-node__dot arch-beam-node__dot--emerald" aria-hidden="true" />
              <div className="arch-beam-node__text">
                <strong>{config.outputs[1].label}</strong>
                <span>{config.outputs[1].sub}</span>
              </div>
            </div>
          </div>
        </div>

        <AnimatedBeam
          key={`in1-${activeIdx}`}
          containerRef={containerRef}
          fromRef={in1Ref}
          toRef={coreRef}
          curvature={-28}
          duration={2.4}
          gradientStartColor="#38BDF8"
          gradientStopColor="#F5C36C"
        />
        <AnimatedBeam
          key={`in2-${activeIdx}`}
          containerRef={containerRef}
          fromRef={in2Ref}
          toRef={coreRef}
          curvature={28}
          duration={2.8}
          delay={0.4}
          gradientStartColor="#38BDF8"
          gradientStopColor="#F5C36C"
        />
        <AnimatedBeam
          key={`out1-${activeIdx}`}
          containerRef={containerRef}
          fromRef={coreRef}
          toRef={out1Ref}
          curvature={-28}
          duration={2.5}
          delay={0.2}
          gradientStartColor="#F5C36C"
          gradientStopColor="#34D399"
        />
        <AnimatedBeam
          key={`out2-${activeIdx}`}
          containerRef={containerRef}
          fromRef={coreRef}
          toRef={out2Ref}
          curvature={28}
          duration={2.9}
          delay={0.6}
          gradientStartColor="#F5C36C"
          gradientStopColor="#34D399"
        />
      </div>
    </div>
  );
}
