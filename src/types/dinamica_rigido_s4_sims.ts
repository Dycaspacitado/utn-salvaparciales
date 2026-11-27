export interface CylinderInclineTangentRopeSimulationConfig {
  type: 'cylinder-incline-tangent-rope';
  massKg: number; // 10 kg (simbólico M)
  radiusM: number; // 0.3 m (simbólico r)
  angleDeg: number; // 37°
}

export interface InclinePulleySpringBlockSimulationConfig {
  type: 'incline-pulley-spring-block';
  blockMassKg: number; // m1 = 1 kg
  pulleyMassKg: number; // M = 2 kg
  angleDeg: number; // 37°
  springK: number; // 16 N/m
  displacementM: number; // 0.5 m
}

export interface DiscTangentialImpulseSimulationConfig {
  type: 'disc-tangential-impulse';
  radiusM: number; // 0.2 m
  omega0RadS: number; // 20 s^-1 horario
  omegaFRadS: number; // 100 s^-1 horario
  forceN: number; // 30 N
  durationS: number; // 1 s
}

export interface RotatingPlatformArmsInSimulationConfig {
  type: 'rotating-platform-arms-in';
  initialRpm: number; // 1 rpm
  initialInertiaKgM2: number; // 6 kg m^2
  finalInertiaKgM2: number; // 4 kg m^2
}

export interface CoaxialDiscsCouplingSimulationConfig {
  type: 'coaxial-discs-coupling';
  r1M: number; // 0.5 m
  m1Kg: number; // 10 kg
  rpm1: number; // 300 rpm
  r2M: number; // 0.3 m
  m2Kg: number; // 8 kg
}

export interface HoopBulletTangentImpactSimulationConfig {
  type: 'hoop-bullet-tangent-impact';
  massKg: number; // m = 2 kg (simbólico m)
  radiusM: number; // R = 0.5 m (simbólico R)
  bulletSpeedMs: number; // v = 12 m/s (simbólico v)
}

export interface SpinningDiscFloorRollingSimulationConfig {
  type: 'spinning-disc-floor-rolling';
  radiusM: number; // 0.5 m
  massKg: number; // 5 kg
  omega0RadS: number; // 6 s^-1
  muK: number; // 0.2
}

export interface AngularMomentumParticleDiscSimulationConfig {
  type: 'angular-momentum-particle-disc';
  particleMassKg: number; // 0.2 kg
  particleSpeedMs: number; // 4 m/s
  distACm: number; // 6 cm
  distBCm: number; // 8 cm
  discMassKg: number; // 2 kg
  discRadiusM: number; // 0.2 m
  discFreqRps: number; // 50 rps
  brakeTimeS: number; // 10 s
}

export interface SphereLoopTrackRollingSimulationConfig {
  type: 'sphere-loop-track-rolling';
  loopRadiusM: number; // R = 1.2 m (simbólico R)
  sphereRadiusM: number; // r = 0.2 m (simbólico r)
}

export interface SteppedPulleyEnergyStopSimulationConfig {
  type: 'stepped-pulley-energy-stop';
  m1Kg: number; // 1 kg
  m2Kg: number; // 20 kg
  muK: number; // 0.1
  m3Kg: number; // 60 kg
  r3M: number; // 0.4 m
  m4Kg: number; // 30 kg
  r4M: number; // 0.2 m
  omega0RadS: number; // 3 s^-1
}

export interface ManWalkingTurntableRimSimulationConfig {
  type: 'man-walking-turntable-rim';
  radiusM: number; // 2 m
  platformInertiaKgM2: number; // 280 kg m^2
  manMassKg: number; // 70 kg
  manGroundSpeedMs: number; // 1 m/s
}

export interface DiscRodElasticCollisionSimulationConfig {
  type: 'disc-rod-elastic-collision';
  rodMassKg: number; // M = 1 kg
  rodLengthM: number; // L = 1 m
  impactOffsetM: number; // d = 0.2 m
  discSpeedMs: number; // v = 20 m/s
  discMassKg: number; // m = 1 kg (para inciso d)
}

export interface ParticleFixedDiscImpactSimulationConfig {
  type: 'particle-fixed-disc-impact';
  discRadiusM: number; // 0.2 m
  discMassKg: number; // 1.4 kg
  particleMassKg: number; // 0.1 kg
  particleSpeedMs: number; // 40 m/s
}

export interface ManWalkingInwardDiscSimulationConfig {
  type: 'man-walking-inward-disc';
  discRadiusM: number; // 6 m
  discMassKg: number; // 200 kg
  manMassKg: number; // 100 kg
  initialTangentialSpeedMs: number; // 0.2 m/s
  walkInwardDistM: number; // 3 m
}

export interface GyroscopePrecessionDiscSimulationConfig {
  type: 'gyroscope-precession-disc';
  discMassKg: number; // 0.1 kg
  discRadiusM: number; // 0.05 m
  pivotDistM: number; // R = 0.1 m
  spinOmegaRadS: number; // 100 s^-1
  gravityMs2: number; // 9.8 m/s^2 explícito en P62
}

export type DinamicaRigidoS4SimulationConfig =
  | CylinderInclineTangentRopeSimulationConfig
  | InclinePulleySpringBlockSimulationConfig
  | DiscTangentialImpulseSimulationConfig
  | RotatingPlatformArmsInSimulationConfig
  | CoaxialDiscsCouplingSimulationConfig
  | HoopBulletTangentImpactSimulationConfig
  | SpinningDiscFloorRollingSimulationConfig
  | AngularMomentumParticleDiscSimulationConfig
  | SphereLoopTrackRollingSimulationConfig
  | SteppedPulleyEnergyStopSimulationConfig
  | ManWalkingTurntableRimSimulationConfig
  | DiscRodElasticCollisionSimulationConfig
  | ParticleFixedDiscImpactSimulationConfig
  | ManWalkingInwardDiscSimulationConfig
  | GyroscopePrecessionDiscSimulationConfig;
