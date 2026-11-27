export interface CoMoleculeCenterOfMassSimulationConfig {
  type: 'co-molecule-center-of-mass';
  massCarbonG?: number;
  massOxygenG?: number;
  bondLengthCmExp?: number; // factor multiplying 10^-8 cm (default 1.2)
}

export interface EarthMoonBarycenterSimulationConfig {
  type: 'earth-moon-barycenter';
  massRatioEarthMoon?: number; // 77
  distanceInEarthRadii?: number; // 60
  earthRadiusKm?: number; // 6370
}

export interface TwoParticlesMutualAttractionCmSimulationConfig {
  type: 'two-particles-mutual-attraction-cm';
  massAKg?: number; // 1
  massBKg?: number; // 2
  initialSeparationM?: number; // 1.2
  forceN?: number; // 0.1
}

export interface ThreeEqualMassesAxisCmSimulationConfig {
  type: 'three-equal-masses-axis-cm';
  positionsM?: [number, number, number]; // [1, 5, 6]
}

export interface FourCornerMassesRectangleCmSimulationConfig {
  type: 'four-corner-masses-rectangle-cm';
  m1Kg?: number; // 1
  m2Kg?: number; // 2
  m3Kg?: number; // 3
  m4Kg?: number; // 4
  heightAM?: number; // 4
  widthBM?: number; // 5
}

export interface ThreeMovingParticles2dCmEnergySimulationConfig {
  type: 'three-moving-particles-2d-cm-energy';
  tEvalS?: number; // 4
}

export interface TwoMassesMasslessBarCmSimulationConfig {
  type: 'two-masses-massless-bar-cm';
  m1Kg?: number; // 12
  m2Kg?: number; // 8
  barLengthM?: number; // 8
  initialPos2M?: number; // 3
  targetCmM?: number; // 3
}

export interface DogBoatWaterCmSimulationConfig {
  type: 'dog-boat-water-cm';
  dogWeightN?: number; // 50
  boatWeightN?: number; // 200
  initialShoreDistM?: number; // 6
  dogWalkM?: number; // 2
}

export interface OrbitalStringTubeAngularMomentumSimulationConfig {
  type: 'orbital-string-tube-angular-momentum';
  massKg?: number; // 0.2
  r1M?: number; // 0.4
  v1Ms?: number; // 2
  r2M?: number; // 0.2
}

export interface EllipticalSatelliteApogeePerigeeSimulationConfig {
  type: 'elliptical-satellite-apogee-perigee';
  earthRadiusKm?: number; // 6380
  perigeeAltKm?: number; // 350
  apogeeAltKm?: number; // 2550
  vMaxKmh?: number; // 29740
}

export interface PersonPostSpiralRopeReleaseSimulationConfig {
  type: 'person-post-spiral-rope-release';
  massKg?: number; // 60
  rInitialM?: number; // 2
  vInitialMs?: number; // 3
  rFinalM?: number; // 1
}

export interface LinearCollisionCmInvarianceSimulationConfig {
  type: 'linear-collision-cm-invariance';
  m1Kg?: number; // 5
  m2Kg?: number; // 10
  initialDistanceM?: number; // 3
}

export interface SpringFrictionPlasticRampSimulationConfig {
  type: 'spring-friction-plastic-ramp';
  m1Kg?: number; // 4
  m2Kg?: number; // 1
  kNm?: number; // 600
  compressionM?: number; // 0.5
  frictionN?: number; // 25
  roughDistM?: number; // 0.75
  v2Ms?: number; // 5
  targetHeightM?: number; // 0.4
}

export interface TwoCartsElasticCollisionImpulseSimulationConfig {
  type: 'two-carts-elastic-collision-impulse';
  mAKg?: number; // 100
  vIAMs?: number; // 10
  mBKg?: number; // 150
  vIBMs?: number; // 0
}

export interface BallWallCollisionImpulseCasesSimulationConfig {
  type: 'ball-wall-collision-impulse-cases';
  massKg?: number; // 0.8
  speedMs?: number; // 10
  angleDeg?: number; // 30
}

export interface CompressedSpringTwoBlocksEnergySimulationConfig {
  type: 'compressed-spring-two-blocks-energy';
  m1Kg?: number; // 0.2
  m2Kg?: number; // 0.5
  kNm?: number; // 700
  compressionM?: number; // 0.1
}

export interface StretchedSpringTwoBlocksOscillationSimulationConfig {
  type: 'stretched-spring-two-blocks-oscillation';
  m1Kg?: number; // 0.1
  m2Kg?: number; // 0.4
  kNm?: number; // 100
  naturalLengthM?: number; // 0.2
  initialLengthM?: number; // 0.4
  evalLengthM?: number; // 0.3
}

export type DinamicaS3SimulationConfig =
  | CoMoleculeCenterOfMassSimulationConfig
  | EarthMoonBarycenterSimulationConfig
  | TwoParticlesMutualAttractionCmSimulationConfig
  | ThreeEqualMassesAxisCmSimulationConfig
  | FourCornerMassesRectangleCmSimulationConfig
  | ThreeMovingParticles2dCmEnergySimulationConfig
  | TwoMassesMasslessBarCmSimulationConfig
  | DogBoatWaterCmSimulationConfig
  | OrbitalStringTubeAngularMomentumSimulationConfig
  | EllipticalSatelliteApogeePerigeeSimulationConfig
  | PersonPostSpiralRopeReleaseSimulationConfig
  | LinearCollisionCmInvarianceSimulationConfig
  | SpringFrictionPlasticRampSimulationConfig
  | TwoCartsElasticCollisionImpulseSimulationConfig
  | BallWallCollisionImpulseCasesSimulationConfig
  | CompressedSpringTwoBlocksEnergySimulationConfig
  | StretchedSpringTwoBlocksOscillationSimulationConfig;
