export interface BulletBlockPassFrictionSimulationConfig {
  type: 'bullet-block-pass-friction';
  bulletMassKg?: number; // 0.005 kg (5 g)
  blockMassKg?: number; // 1 kg
  bulletV0Ms?: number; // 500 m/s
  blockV0Ms?: number; // -10 m/s
  bulletVfMs?: number; // 100 m/s
  muK?: number; // 0.2
}

export interface PerpendicularPlasticCollision2DSimulationConfig {
  type: 'perpendicular-plastic-collision-2d';
  massAKg?: number; // 2 kg
  massBKg?: number; // 18 kg
  vAMs?: number; // 12 m/s (+x)
  targetX?: number; // 8 m
  targetY?: number; // -6 m
}

export interface BulletEmbedBlockBrakingSimulationConfig {
  type: 'bullet-embed-block-braking';
  blockMassKg?: number; // 498 kg
  bulletMassKg?: number; // 2 kg
  blockV0Ms?: number; // 2 m/s
  bulletV0Ms?: number; // -98 m/s
  muK?: number; // 0.2
}

export interface BallisticPendulumLoopSimulationConfig {
  type: 'ballistic-pendulum-loop';
  blockMassKg?: number; // 1 kg
  bulletMassKg?: number; // 0.02 kg (20 g)
  cordLengthM?: number; // 1 m
  maxAngleDeg?: number; // 30 deg
  loopBulletMassKg?: number; // 0.0925 kg (92.5 g)
}

export interface SpheresWallRaceCollisionSimulationConfig {
  type: 'spheres-wall-race-collision';
  m1Kg?: number; // 0.4 kg (400 g)
  m2Kg?: number; // 0.2 kg (200 g)
  v10Ms?: number; // 5 m/s
  wallDistanceM?: number; // 20 m
  tWallS?: number; // 5 s
}

export interface CartVerticalDropRoughStopSimulationConfig {
  type: 'cart-vertical-drop-rough-stop';
  cartMassKg?: number; // 50 kg
  v0Ms?: number; // 80 m/s
  vAfterMs?: number; // 40 m/s
  stopDistanceM?: number; // 100 m
}

export interface CollinearExplosionTwoFragmentsSimulationConfig {
  type: 'collinear-explosion-two-fragments';
  totalMassKg?: number; // 10 kg
  v0Ms?: number; // 1 m/s
  deltaEcJ?: number; // 20 J
}

export interface InclineElasticCollisionFrictionSimulationConfig {
  type: 'incline-elastic-collision-friction';
  m1Kg?: number; // 2 kg
  m2Kg?: number; // 3 kg
  angleDeg?: number; // 37 deg
  v10Ms?: number; // 5 m/s
  smoothDistM?: number; // 0.75 m
  roughDistM?: number; // 0.50 m
}

export interface CarTruckIntersectionCollisionSimulationConfig {
  type: 'car-truck-intersection-collision';
  carMassKg?: number; // 2000 kg
  truckMassKg?: number; // 5000 kg
  carSpeedKmh?: number; // 70 km/h (E)
  truckSpeedKmh?: number; // 21 km/h (N)
}

export interface TwoCartsCollisionModesSimulationConfig {
  type: 'two-carts-collision-modes';
  m1Kg?: number; // 5 kg
  m2Kg?: number; // 20 kg
  v10Ms?: number; // 20 m/s
  v20Ms?: number; // -10 m/s
}

export interface ElasticRecoilQuarterSpeedSimulationConfig {
  type: 'elastic-recoil-quarter-speed';
  m1G?: number; // 5 g
  v10Ms?: number; // referencia v1^0
  recoilRatio?: number; // 0.25
}

export interface ProjectileApexExplosionEnergySimulationConfig {
  type: 'projectile-apex-explosion-energy';
  totalMassKg?: number; // 1 kg
  v0Ms?: number; // 50 m/s
  angleDeg?: number; // 53 deg
  deltaEcExplosionJ?: number; // 450 J
}

export interface BouncingRubberBallRadiusSimulationConfig {
  type: 'bouncing-rubber-ball-radius';
  diameterCm?: number; // 10 cm
  initialHeightM?: number; // 1 m
  firstBounceHeightM?: number; // 0.5 m
}

export interface ProjectileApexSplitRangeSimulationConfig {
  type: 'projectile-apex-split-range';
  v0Ms?: number; // 360 m/s
  angleDeg?: number; // 45 deg
  gravity?: number; // 10 m/s^2
}

export interface BulletTwoCubesLimitsSimulationConfig {
  type: 'bullet-two-cubes-limits';
  cubeMassKg?: number; // M
  bulletMassKg?: number; // m
  cubeEdgeM?: number; // l
  resistiveForceN?: number; // F
}

export interface ThreeFragmentExplosion2DSimulationConfig {
  type: 'three-fragment-explosion-2d';
  totalMassKg?: number; // 6 kg
  m1Kg?: number; // 2 kg
  v1Ms?: number; // 25 m/s
  m2Kg?: number; // 3 kg
  v2Ms?: number; // 15 m/s
}

export type DinamicaS4SimulationConfig =
  | BulletBlockPassFrictionSimulationConfig
  | PerpendicularPlasticCollision2DSimulationConfig
  | BulletEmbedBlockBrakingSimulationConfig
  | BallisticPendulumLoopSimulationConfig
  | SpheresWallRaceCollisionSimulationConfig
  | CartVerticalDropRoughStopSimulationConfig
  | CollinearExplosionTwoFragmentsSimulationConfig
  | InclineElasticCollisionFrictionSimulationConfig
  | CarTruckIntersectionCollisionSimulationConfig
  | TwoCartsCollisionModesSimulationConfig
  | ElasticRecoilQuarterSpeedSimulationConfig
  | ProjectileApexExplosionEnergySimulationConfig
  | BouncingRubberBallRadiusSimulationConfig
  | ProjectileApexSplitRangeSimulationConfig
  | BulletTwoCubesLimitsSimulationConfig
  | ThreeFragmentExplosion2DSimulationConfig;
