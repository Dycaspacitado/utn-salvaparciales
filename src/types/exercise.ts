import { PhysicsColorKey } from '@/constants/physicsColors';
import type { DinamicaS1SimulationConfig } from './dinamica_s1_sims';
import type { DinamicaS2SimulationConfig } from './dinamica_s2_sims';
import type { DinamicaS3SimulationConfig } from './dinamica_s3_sims';
import type { DinamicaS4SimulationConfig } from './dinamica_s4_sims';
import type { CinematicaRigidoS1SimulationConfig } from './cinematica_rigido_s1_sims';
import type { CinematicaRigidoS2SimulationConfig } from './cinematica_rigido_s2_sims';
import type { DinamicaRigidoS1SimulationConfig } from './dinamica_rigido_s1_sims';
import type { DinamicaRigidoS2SimulationConfig } from './dinamica_rigido_s2_sims';
import type { DinamicaRigidoS3SimulationConfig } from './dinamica_rigido_s3_sims';
import type { DinamicaRigidoS4SimulationConfig } from './dinamica_rigido_s4_sims';
import type { MoaSimulationConfig } from './moa_sims';
import type { FluidosSimulationConfig } from './fluidos_sims';
import type { Am1MathLabSimulationConfig } from './am1_sims';

export interface InitialData {
  label: string;
  symbol: string;
  value: string;
  unit: string;
  colorKey: PhysicsColorKey;
  whyThisData: string; // Explicación pedagógica de por qué es este dato y no otro
  mentionInStatement?: string; // Texto exacto o expresión a resaltar en el enunciado
}

export interface GraphCurve {
  id: string;
  name: string;
  color: string;
  fn: (t: number) => number;
  katexFormula?: string;
  dashed?: boolean;
}

export interface GraphKeyPoint {
  t: number;
  val: number;
  label: string;
  color?: string;
  katexCoords?: string;
}

export interface StepGraphConfig {
  title?: string;
  xLabel: string; // e.g. "t (s)"
  yLabel: string; // e.g. "x (m)"
  tMin: number;
  tMax: number;
  yMin: number;
  yMax: number;
  curves: GraphCurve[];
  keyPoints?: GraphKeyPoint[];
}

export interface TheoremHypothesis {
  label: string;
  conditionKatex?: string;
  verified: boolean;
  justification: string;
}

export interface ResolutionStep {
  stepNumber: number;
  title: string;
  explanation: string;
  formulaKatex: string;
  substitutionKatex?: string;
  resultKatex?: string;
  didacticNotes?: string[];
  keyTakeaway?: string;
  graph?: StepGraphConfig;
  theoremName?: string;
  hypotheses?: TheoremHypothesis[];
}

export interface ResolutionSection {
  letter: string; // 'a', 'b', 'c', etc.; '' si la guía no tiene incisos
  title: string;
  questionPrompt?: string; // Lo que pide el enunciado exactamente
  steps: ResolutionStep[];
}

export interface GlossaryItem {
  symbol: string; // KaTeX, e.g. "t_{\\text{sub}}"
  name: string; // e.g. "Tiempo de subida / ascenso"
  description: string; // Explicación de qué es física y conceptualmente
  value: string; // Valor específico en este ejercicio (e.g. "2.16 s" o "21.21 m/s")
  colorKey: PhysicsColorKey;
  status?: 'Dato inicial' | 'Calculado en el ejercicio' | 'Constante física' | 'Propiedad en vértice';
}

export type SimulationType = 'optics-bench' | 'kinematics-trajectory';

export interface OpticsSimulationConfig {
  type: 'optics-bench';
  opticalElementType: 'concave-mirror' | 'convex-mirror' | 'converging-lens' | 'diverging-lens' | 'snell-prism';
  focalLength: number; // en cm (positivo o negativo)
  objectDistance: number; // p en cm
  objectHeight: number; // h en cm
  refractiveIndex1?: number; // n1
  refractiveIndex2?: number; // n2
  incidentAngle?: number; // grados
}

export interface DarkChamberSimulationConfig {
  type: 'dark-chamber';
  treeHeight: number; // h = 1.8 m
  distanceToWall?: number; // d = 12 m
  objectDistance?: number; // d = 12 m
  chamberDepth: number; // d' = 3 m
}

export interface KinematicsSimulationConfig {
  type: 'kinematics-trajectory';
  motionType: 'projectile' | 'parametric' | 'meeting' | 'freefall';
  v0: number;
  angleDeg?: number;
  acceleration?: number;
}

export interface TrainEncounterSimulationConfig {
  type: 'train-encounter';
  stationDistance: number; // d = 1200 m
  train1Acceleration: number; // a1 = 1.5 m/s^2
  train2Velocity: number; // v2 = 25 m/s
}

export interface CarEncounterSimulationConfig {
  type: 'car-encounter';
  distanceKm: number; // 5.4 km
  v1Kmh: number; // 108 km/h
  v2Kmh: number; // 72 km/h
  delaySeconds: number; // 30 s
}

export interface ProjectileWallSimulationConfig {
  type: 'projectile-wall';
  vTop: number; // 30 m/s
  angleDeg: number; // 53°
  wallDistance: number; // 150 m
}

export interface ParametricCurveSimulationConfig {
  type: 'parametric-curve';
  tMax?: number;
}

export interface PoolLightConeSimulationConfig {
  type: 'pool-light-cone';
  depthMeters?: number;
  refractiveIndexWater?: number;
}

export interface PoliceChaseSimulationConfig {
  type: 'police-chase';
  carSpeedKmh?: number;
  policeAccel?: number;
  policeAccelTime?: number;
}

export interface HotAirBalloonSimulationConfig {
  type: 'hot-air-balloon';
  balloonHeightInitial?: number;
  balloonAscentSpeed?: number;
  gravity?: number;
}

export interface RetroReflectorSimulationConfig {
  type: 'retro-reflector';
  initialAngleDeg?: number;
}

export interface MirrorTreePersonSimulationConfig {
  type: 'mirror-tree-person';
  personDistMeters?: number;
  treeDistBehindPerson?: number;
  treeHeightMeters?: number;
}

export interface VectorKinematicsSimulationConfig {
  type: 'vector-kinematics';
  pointAX?: number;
  pointAY?: number;
  pointBX?: number;
  pointBY?: number;
  vA?: { x: number; y: number };
  vB?: { x: number; y: number };
  deltaT?: number;
}

export interface CarBicycleBrakingSimulationConfig {
  type: 'car-bicycle-braking';
  carInitialSpeedKmh?: number;
  bikeInitialSpeedKmh?: number;
  initialSeparationMeters?: number;
  carDecel?: number;
}

export interface TotalReflectionDispersionSimulationConfig {
  type: 'total-reflection-dispersion';
  nRed?: number;
  nViolet?: number;
  initialIncidentAngleDeg?: number;
}

export interface SubmergedCoinMirrorSimulationConfig {
  type: 'submerged-coin-mirror';
  mirrorHeightH?: number;
  waterLevelP?: number;
  waterRefractiveIndex?: number;
}

export interface DeceleratingCarObserverSimulationConfig {
  type: 'decelerating-car-observer';
  initialSpeed?: number;
  deceleration?: number;
  observerPosition?: number;
}

export interface ThinLensMagnifierSimulationConfig {
  type: 'thin-lens-magnifier';
  powerDiopters?: number;
  objectHeightCm?: number;
  objectDistCm?: number;
}

export interface BesselLensPositionsSimulationConfig {
  type: 'bessel-lens-positions';
  screenDistCm?: number;
  focalLengthCm?: number;
  objectHeightCm?: number;
}

export interface WalkerMotionSimulationConfig {
  type: 'walker-motion';
}

export interface ParticleVelocityGraphSimulationConfig {
  type: 'particle-velocity-graph';
  x0?: number;
  v0?: number;
  a?: number;
}

export interface InclinedPlaneBallSimulationConfig {
  type: 'inclined-plane-ball';
  x0?: number;
  v0?: number;
  a?: number;
}

export interface DivergingLensAntSimulationConfig {
  type: 'diverging-lens-ant';
  objectDistCm?: number;
  focalLengthCm?: number;
  powerDiopters?: number;
}

export interface TwoCarsVelocityGraphSimulationConfig {
  type: 'two-cars-velocity-graph';
  initialSeparation?: number;
  a1?: number;
  v02?: number;
  a2?: number;
}

export interface StoneWellAcousticSimulationConfig {
  type: 'stone-well-acoustic';
  totalTime?: number;
  soundSpeed?: number;
  gravity?: number;
}

export interface RocketAscentSimulationConfig {
  type: 'rocket-ascent';
  burnTime?: number;
  burnAcceleration?: number;
  gravity?: number;
}

export interface BuildingDoormanDropSimulationConfig {
  type: 'building-doorman-drop';
  doorHeight?: number; // 2 m
  floorHeight?: number; // 3 m
  doorPassTime?: number; // 0.15 s
  gravity?: number; // 10 m/s^2
}

export interface TwoStonesVerticalEncounterSimulationConfig {
  type: 'two-stones-vertical-encounter';
  v0A?: number; // 30 m/s
  heightB?: number; // 60 m
  delayB?: number; // 2 s
  gravity?: number; // 10 m/s^2
}

export interface DoubleLensBenchSimulationConfig {
  type: 'double-lens-bench';
  focalLength1?: number; // 12 cm
  focalLength2?: number; // 8 cm
  lensSeparation?: number; // 40 cm
  objectDistance?: number; // 20 cm
  objectHeight?: number; // 2 cm
}

export interface ObliqueProjectilePlatformSimulationConfig {
  type: 'oblique-projectile-platform';
  platformHeight?: number; // 15 m
  v0?: number; // 27.2 m/s
  angleDeg?: number; // 54°
  gravity?: number; // 10 m/s^2
}

export interface SlideProjectorSimulationConfig {
  type: 'slide-projector';
  focalLengthCm?: number; // 9.6 cm
  magnification?: number; // 24
  slideHeightMm?: number; // 24 mm
}

export interface HorizontalThrowBuildingSimulationConfig {
  type: 'horizontal-throw-building';
  buildingHeight?: number; // 20 m
  targetDistance?: number; // 6 m
  gravity?: number; // 10 m/s^2
}

export interface DiamondLightSpeedSimulationConfig {
  type: 'diamond-light-speed';
  refractiveIndex?: number; // n = 2.42
  cVacuum?: number; // 3e8 m/s
  speedInMedium?: number; // 1.24e8 m/s
}

export interface PrismRefractionSimulationConfig {
  type: 'prism-refraction';
  prismAngleDeg?: number; // 25°
  refractiveIndex?: number; // 1.5
  incidentAngleDeg?: number; // 0°
  emergentAngleDeg?: number; // 39.34° (39° 20')
  deviationAngleDeg?: number; // 14.34° (14° 20')
}

export interface DualArrowsComplementarySimulationConfig {
  type: 'dual-arrows-complementary';
  v0?: number; // 50 m/s
  alphaDeg?: number; // 37°
  betaDeg?: number; // 53°
  range?: number; // 240 m
  h1Max?: number; // 45 m
  h2Max?: number; // 80 m
  tFlight1?: number; // 6 s
  tFlight2?: number; // 8 s
  gravity?: number; // 10 m/s^2
}

export interface BomberCliffTargetSimulationConfig {
  type: 'bomber-cliff-target';
  planeAltitude?: number; // 2000 m
  planeSpeedKmh?: number; // 648 km/h -> 180 m/s
  cliffHeight?: number; // 40.2 m
  cliffPassTime?: number; // 20.0 s
  impactTime?: number; // 20.2 s
  targetDistance?: number; // 36 m desde acantilado, 3636 m total
  gravity?: number; // 10 m/s^2
}

export interface HunterTargetDropSimulationConfig {
  type: 'hunter-target-drop';
  treeDistance?: number; // d = 40 m
  branchHeight?: number; // h = 30 m
  v0Bullet?: number; // 50 m/s
  gravity?: number; // 10 m/s^2
}

export interface IntrinsicAccelerationVectorsSimulationConfig {
  type: 'intrinsic-acceleration-vectors';
  curveRadius?: number;
  initialSpeed?: number;
}

export interface CurvatureRadiusTrajectorySimulationConfig {
  type: 'curvature-radius-trajectory';
  v0?: number; // 60 m/s
  angleDeg?: number; // 53°
  gravity?: number; // 10 m/s^2
}

export interface CircularMotionTrajectorySimulationConfig {
  type: 'circular-motion-trajectory';
  radius?: number; // 3 m
  sweepAngleDeg?: number; // 30°
  sweepTime?: number; // 0.5 s
}

export interface ClockHandsEncounterSimulationConfig {
  type: 'clock-hands-encounter';
  initialHour?: number; // 12
}

export interface BeltPulleyTransmissionSimulationConfig {
  type: 'belt-pulley-transmission';
  r1Cm?: number; // 10 cm
  r2Cm?: number; // 2 cm
  rpm1?: number; // 60 rpm
}

export interface GearRackMechanismSimulationConfig {
  type: 'gear-rack-mechanism';
  r1Cm?: number; // 3 cm
  r2Cm?: number; // 15 cm
  rps1?: number; // 50 rps
}

export interface RelativeMotionTrainCarSimulationConfig {
  type: 'relative-motion-train-car';
  vTrainKmh?: number; // 50 km/h
  vPersonRelTrainKmh?: number; // -5 km/h
  vCarKmh?: number; // -90 km/h
}

export interface BoatRiverCrossingSimulationConfig {
  type: 'boat-river-crossing';
  riverWidthM?: number; // 54 m
  vBoatMs?: number; // 1.8 m/s
  driftDistanceM?: number; // 15 m
}

export interface AirplaneCrosswindSimulationConfig {
  type: 'airplane-crosswind';
  distanceEastKm?: number; // 780 km
  targetTimeHours?: number; // 3 h
  windSpeedKmh?: number; // 60 km/h del NW
}

export interface RainTrainRelativeAngleSimulationConfig {
  type: 'rain-train-relative-angle';
  trainSpeedKmh?: number; // 50 km/h
  rainAngleDeg?: number; // 40°
}

export interface EarthMoonMassWeightSimulationConfig {
  type: 'earth-moon-mass-weight';
  forceN?: number; // 1800 N
  distanceM?: number; // 50 m
  timeS?: number; // 20 s
  gravityEarth?: number; // 10 m/s^2
  gravityMoon?: number; // 1.667 m/s^2
}

export interface GravityPlanetPatternKgSimulationConfig {
  type: 'gravity-planet-pattern-kg';
  gravityEarth?: number; // 10 m/s^2
  gravityPlanetFactor?: number; // 6
}

export interface DynamicBrakingSimulationConfig {
  type: 'dynamic-braking';
  massKg?: number; // 50 kg
  v0Ms?: number; // 20 m/s
  forceBrakingN?: number; // 10 N
}

export interface PiecewiseForceMotionSimulationConfig {
  type: 'piecewise-force-motion';
  massKg?: number; // 5 kg
  t1?: number; // 10 s
  v1Ms?: number; // 0.1 m/s (10 cm/s)
  t2?: number; // 20 s
}

export interface ActionReactionFBDSimulationConfig {
  type: 'action-reaction-fbd';
  massA?: number; // kg
  massB?: number; // kg
  defaultCase?: 'a' | 'b' | 'c' | 'd';
}

export interface ManWheelbarrowSimulationConfig {
  type: 'man-wheelbarrow';
  manMass?: number;
  cartMass?: number;
  forcePush?: number;
  frictionGround?: boolean;
}

export interface MarsMassDynamometerSimulationConfig {
  type: 'mars-mass-dynamometer';
  massKg?: number;
  planet?: 'earth' | 'mars' | 'moon';
}

export interface HotAirBalloonBallastSimulationConfig {
  type: 'hot-air-balloon-ballast';
  totalWeightN?: number;
  acceleration?: number;
}

export interface InclinedPullTakeoffSimulationConfig {
  type: 'inclined-pull-takeoff';
  weightN?: number;
  forcePullN?: number;
  angleDeg?: number;
}

export interface InclinedPlaneObliqueForceSimulationConfig {
  type: 'inclined-plane-oblique-force';
  weightN?: number;
  inclineDeg?: number;
  forceN?: number;
  v0?: number;
}

export interface DoubleCaseInclineForceSimulationConfig {
  type: 'double-case-incline-force';
  massKg?: number;
  angleDeg?: number;
  forceN?: number;
  activeCase?: 'I' | 'II';
}

export interface VectorForce2DSimulationConfig {
  type: 'vector-force-2d';
  massKg?: number;
  fx?: number;
  fy?: number;
  durationS?: number;
}

export interface CornerAtwoodMachineSimulationConfig {
  type: 'corner-atwood-machine';
  m1Kg?: number;
  m2Kg?: number;
  g?: number;
}

export interface LinkedSystemsComparisonSimulationConfig {
  type: 'linked-systems-comparison';
  p1N?: number;
  p2N?: number;
  fN?: number;
  activeCase?: 'a' | 'b' | 'c';
}

export interface CartBarSystemSimulationConfig {
  type: 'cart-bar-system';
  cartMassKg?: number;
  barMassKg?: number;
  forceN?: number;
}

export interface InvertedMotionAtwoodSimulationConfig {
  type: 'inverted-motion-atwood';
  m1Kg?: number; // 60 kg
  m2Kg?: number; // 40 kg
  v0Ms?: number; // 1 m/s hacia la izquierda
  g?: number; // 10 m/s^2
}

export interface ElevatorDynamometerSimulationConfig {
  type: 'elevator-dynamometer';
  weightN?: number; // 20 N (m = 2 kg)
  activeState?: 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g';
}

export interface SerialHangingMassesSimulationConfig {
  type: 'serial-hanging-masses';
  m1Kg?: number; // 0.1 kg (100 g)
  m2Kg?: number; // 0.2 kg (200 g)
  activeState?: 'a' | 'b' | 'c' | 'd';
}

export interface ContactBlocksPushSimulationConfig {
  type: 'contact-blocks-push';
  m1Kg?: number; // 2 kg
  m2Kg?: number; // 3 kg
  forceN?: number; // 20 N
  activeCase?: 'a' | 'b';
}

export interface InclinePulleyLinkedSimulationConfig {
  type: 'incline-pulley-linked';
  m1Kg?: number; // 40 kg
  m2Kg?: number; // 10 kg
  angleDeg?: number; // 37 deg
  g?: number; // 10 m/s^2
}

export interface ClassicAtwoodMachineSimulationConfig {
  type: 'classic-atwood-machine';
  maKg?: number; // 4 kg
  mbKg?: number; // 12 kg
  g?: number; // 10 m/s^2
}

export interface IncrementalLoadAtwoodSimulationConfig {
  type: 'incremental-load-atwood';
  baseMKg?: number; // 1 kg
  addedMKg?: number; // 0.22 kg
  distanceM?: number; // 2 m
  timeS?: number; // 2 s
}

export interface DoubleTableChasmSystemSimulationConfig {
  type: 'double-table-chasm-system';
  m1Kg?: number; // 5 kg
  m2Kg?: number; // 15 kg
  m3Kg?: number; // 30 kg
  g?: number; // 10 m/s^2
}

export interface MovablePulleyLiftSimulationConfig {
  type: 'movable-pulley-lift';
  m1Kg?: number; // 40 kg
  m2Kg?: number; // 24 kg
  forceN?: number;
  presetCase?: 'a' | 'b' | 'c' | 'd' | 'e';
}

export interface TripleHangingBodiesSystemSimulationConfig {
  type: 'triple-hanging-bodies-system';
  m1Kg?: number; // 3 kg
  m2Kg?: number; // 1 kg
  m3Kg?: number; // 6 kg
  g?: number; // 10 m/s^2
}

export interface LeverBalanceAtwoodSimulationConfig {
  type: 'lever-balance-atwood';
  m1Kg?: number; // ej: 3 kg
  m2Kg?: number; // ej: 1 kg
  g?: number; // 10 m/s^2
}

export interface CartReversalKinematicsSimulationConfig {
  type: 'cart-reversal-kinematics';
  cartMassKg?: number; // 0.6 kg (600 g)
  hangMassKg?: number; // 0.4 kg (400 g)
  v0Ms?: number; // 8 m/s hacia la izquierda
  timeS?: number; // 5 s
}

export interface MovablePulleyMechanicalAdvantageSimulationConfig {
  type: 'movable-pulley-mechanical-advantage';
  weightMN?: number; // 200 N (M = 20 kg)
  weightSmallN?: number; // 50 N (m = 5 kg)
  g?: number; // 10 m/s^2
}

export interface HookeSpringCompressionSimulationConfig {
  type: 'hooke-spring-compression';
  springKNCm?: number; // 20 N/cm
  forceN?: number; // 100 N
}

export interface SpringCombinationSystemsSimulationConfig {
  type: 'spring-combination-systems';
  k1?: number;
  k2?: number;
  activeConfig?: 'a' | 'b' | 'c';
}

export interface MarbleTableFourSpringsSimulationConfig {
  type: 'marble-table-four-springs';
  slabMassKg?: number; // 50 kg
  numSprings?: number; // 4
  springK?: number; // 10000 N/m
  freeLengthCm?: number; // 5 cm
}

export interface AcrobatTightropeSpringSimulationConfig {
  type: 'acrobat-tightrope-spring';
  spanLengthM?: number; // 8 m
  acrobatWeightN?: number; // 600 N
  sagM?: number; // 3 m
}

export interface VerticalHangingSpringMassSimulationConfig {
  type: 'vertical-hanging-spring-mass';
  springK?: number; // 25 N/m
  hangingMassKg?: number; // 0.3 kg (300 g)
  targetStretchCm?: number; // 20 cm
}

export interface OpposedSpringsEquilibriumSimulationConfig {
  type: 'opposed-springs-equilibrium';
  wallDistCm?: number; // 70 cm
  l1Cm?: number; // 20 cm
  k1NCm?: number; // 50 N/cm
  l2Cm?: number; // 30 cm
  k2NCm?: number; // 30 N/cm
}

export interface SpringInitialAccelerationSimulationConfig {
  type: 'spring-initial-acceleration';
  massKg?: number; // 12 kg
  accelMs2?: number; // 8 m/s^2
  springKNm?: number; // 480 N/m
}

export interface CoupledCartsSpringSimulationConfig {
  type: 'coupled-carts-spring';
  maKg?: number; // 4 kg
  mbKg?: number; // 6 kg
  k?: number; // 120 N/m
  l0M?: number; // 0.5 m
  forceN?: number; // 50 N
}

export interface VerticalSpringReleaseSimulationConfig {
  type: 'vertical-spring-release';
  weightN?: number; // 12 N (m = 1.2 kg)
  l0M?: number; // 0.4 m
  lEquilM?: number; // 0.7 m
  k?: number; // 40 N/m
}

export interface HorizontalBlockFrictionSimulationConfig {
  type: 'horizontal-block-friction';
  massKg?: number; // 40 kg
  accelMs2?: number; // 1 m/s^2
  frictionN?: number; // 10 N
}

export interface AquariumMagneticCleanerSimulationConfig {
  type: 'aquarium-magnetic-cleaner';
  massG?: number; // 100 g (0.1 kg)
  muE?: number; // 0.4
  muC?: number; // 0.3
  forceN?: number; // selectable: 2.5 N, 1 N, 5 N
}

export interface StaticKineticFrictionThresholdSimulationConfig {
  type: 'static-kinetic-friction-threshold';
  fBreakN?: number; // 10 N
  fMruN?: number; // 8 N
  muC?: number; // 0.2
}

export interface ThreeBlocksLinkedComparisonSimulationConfig {
  type: 'three-blocks-linked-comparison';
  m1G?: number; // 800 g
  m2G?: number; // 200 g
  m3G?: number; // 200 g
  activeFigure?: 'I' | 'II';
}

export interface InclineDescentFrictionSimulationConfig {
  type: 'incline-descent-friction';
  massKg?: number; // 2 kg
  angleDeg?: number; // 37 deg
  timeS?: number; // 4 s
  distanceM?: number; // 12 m
}

export interface DownwardPullFrictionSimulationConfig {
  type: 'downward-pull-friction';
  massKg?: number; // 4 kg
  forceN?: number; // 50 N
  angleDeg?: number; // 37 deg hacia abajo
  timeS?: number; // 1 s
  distanceM?: number; // 4.75 m
}

export interface DownwardAnglePushSimulationConfig {
  type: 'downward-angle-push';
  massKg?: number; // 4 kg
  vertAngleDeg?: number; // 30 deg con la vertical
  frictionN?: number; // 20 N
  accelMs2?: number; // 0.5 m/s^2
  activeMode?: 'accelerated' | 'mru';
}

export interface InclineUpwardLaunchFrictionSimulationConfig {
  type: 'incline-upward-launch-friction';
  massKg?: number; // 2 kg
  angleDeg?: number; // 30 deg
  v0Ms?: number; // 22 m/s
  muC?: number; // 0.3
  phase?: 'subida' | 'bajada';
}

export interface InclineForceBrakingDescentSimulationConfig {
  type: 'incline-force-braking-descent';
  forceN?: number; // 40 N
  angleDeg?: number; // 37 deg
  distFreeM?: number; // 8 m
  timeFreeS?: number; // 2 s
  activeCase?: 'with-force' | 'without-force';
}

export interface InclinePulleyHangingTwoBlocksSimulationConfig {
  type: 'incline-pulley-hanging-two-blocks';
  m1Kg?: number; // 5 kg
  m2Kg?: number; // 10 kg
  angleDeg?: number; // 37 deg
  heightM?: number; // 8 m
  timeS?: number; // 2 s
}

export interface TwoTableBlocksStringFrictionSimulationConfig {
  type: 'two-table-blocks-string-friction';
  m1Kg?: number; // 5 kg
  m2Kg?: number; // 8 kg
  fr1N?: number; // 20 N
  fr2N?: number; // 30 N
  accelMs2?: number; // 1 m/s^2
}

export interface InvertedKinematicsStaticLockSimulationConfig {
  type: 'inverted-kinematics-static-lock';
  m1Kg?: number; // 60 kg
  m2Kg?: number; // 40 kg
  v0Ms?: number; // 2 m/s hacia la izquierda
  muC?: number; // 0.2
  muE?: number; // 0.7
}

export interface BasketPullFrictionAnglesSimulationConfig {
  type: 'basket-pull-friction-angles';
  massKg?: number; // 18 kg
  forceN?: number; // 100 N
  angleDeg?: number; // 37 deg
  accelMs2?: number; // 2.5 m/s^2
}

export interface InclineTwoBoxesFrictionCasesSimulationConfig {
  type: 'incline-two-boxes-friction-cases';
  m1Kg?: number; // 4 kg
  m2Kg?: number; // 2 kg
  muE?: number; // 0.3
  muC?: number; // 0.2
  angleDeg?: number; // 37 deg
  activeCase?: 'a' | 'b' | 'c' | 'd';
}

export interface InclineTwoCartsStringCutSimulationConfig {
  type: 'incline-two-carts-string-cut';
  m1Kg?: number; // 6 kg
  m2Kg?: number; // 14 kg
  muC?: number; // 0.5
  angleDeg?: number; // 37 deg
  f1N?: number; // 10 N
  f2N?: number; // 80 N
  stage?: 'rest' | 'pulled' | 'cut';
}

export interface InclineDoubleBlocksFrictionRegimesSimulationConfig {
  type: 'incline-double-blocks-friction-regimes';
  m1Kg?: number; // 40 kg
  m2Kg?: number; // 10 kg
  angleDeg?: number; // 37 deg
  regime?: 'I' | 'II';
}

export interface InclineContactBlocksAscentSimulationConfig {
  type: 'incline-contact-blocks-ascent';
  maKg?: number; // 2 kg
  mbKg?: number; // 3 kg
  angleDeg?: number; // 30 deg
  forceN?: number; // 47 N
  muA?: number; // 0.3
  muB?: number; // 0.2
}

export interface StackedBlocksPulleyFrictionSimulationConfig {
  type: 'stacked-blocks-pulley-friction';
  maKg?: number; // 4 kg
  mbKg?: number; // 8 kg
  muC?: number; // 0.25
  setupCase?: 'a' | 'b' | 'c';
}

export interface NestedBoxInclineDecelerationSimulationConfig {
  type: 'nested-box-incline-deceleration';
  outerMassKg?: number; // 20 kg
  innerMassKg?: number; // 10 kg
  angleDeg?: number; // 37 deg
  v0Ms?: number; // 5 m/s
}

export interface VerticalBucketWaterSpinSimulationConfig {
  type: 'vertical-bucket-water-spin';
  radiusM?: number; // 1 m
  speedV?: number; // 3.16 m/s
}

export interface TurntableCoinFrictionThresholdSimulationConfig {
  type: 'turntable-coin-friction-threshold';
  rpm?: number; // 33.33 rpm
  radiusCm?: number; // 9.2 cm
}

export interface RotatingRodCylinderThresholdSimulationConfig {
  type: 'rotating-rod-cylinder-threshold';
  rpm?: number; // 60 rpm
  taN?: number; // 50 N
  tbN?: number; // 95 N
}

export interface LinkedMassesHorizontalCircularSimulationConfig {
  type: 'linked-masses-horizontal-circular';
  m1Kg?: number; // 0.1 kg
  m2Kg?: number; // 0.2 kg
  omega?: number; // 2 rad/s
  l1Cm?: number; // 10 cm
  l2Cm?: number; // 60 cm
}

export interface BankedCurveHighwaySimulationConfig {
  type: 'banked-curve-highway';
  radiusM?: number; // 310 m
  speedV?: number; // 25 m/s
  gravity?: number; // 10 m/s^2
}

export interface ConicalPendulumMotionSimulationConfig {
  type: 'conical-pendulum-motion';
  lengthM?: number; // 2 m
  angleDeg?: number; // 30 deg
  massKg?: number; // 0.4 kg
}

export interface ConicalPendulumPeriodSimulationConfig {
  type: 'conical-pendulum-period';
  lengthM?: number; // 1 m
  angleDeg?: number; // 30 deg
}

export interface EarthGravitationalMassSimulationConfig {
  type: 'earth-gravitational-mass';
  earthRadiusKm?: number; // 6400 km
  gravity?: number; // 10 m/s^2
}

export interface SatelliteOrbitGravitySimulationConfig {
  type: 'satellite-orbit-gravity';
  altitudeKm?: number; // 600 km
  earthRadiusKm?: number; // 6400 km
}

export interface KeplerThirdLawOrbitSimulationConfig {
  type: 'kepler-third-law-orbit';
  radiusAU?: number;
}

export interface GeostationarySatelliteOrbitSimulationConfig {
  type: 'geostationary-satellite-orbit';
  altitudeKm?: number;
}

export interface LowEarthOrbitVelocitySimulationConfig {
  type: 'low-earth-orbit-velocity';
  altitudeKm?: number; // 630 km
}

export interface TwoBodiesZeroGravityPointSimulationConfig {
  type: 'two-bodies-zero-gravity-point';
  m1Kg?: number; // 90 kg
  m2Kg?: number; // 40 kg
  distM?: number; // 12 m
}

export interface SolarMassEarthOrbitSimulationConfig {
  type: 'solar-mass-earth-orbit';
  orbitRadiusKm?: number; // 1.5e8 km
}

export interface ExoplanetOrbitKeplerSimulationConfig {
  type: 'exoplanet-orbit-kepler';
  periodYears?: number;
}

export interface FourMassesGravitationalGridSimulationConfig {
  type: 'four-masses-gravitational-grid';
  targetMass?: 'm1' | 'm4';
}

export interface EarthMoonLagrangeZeroGravitySimulationConfig {
  type: 'earth-moon-lagrange-zero-gravity';
  distanceKm?: number;
}

export interface PlanetaryGravityRadiusComparisonSimulationConfig {
  type: 'planetary-gravity-radius-comparison';
  massRatio?: number;
}

export interface ParachuteTerminalVelocityViscositySimulationConfig {
  type: 'parachute-terminal-velocity-viscosity';
  weightN?: number; // 700 N
  terminalSpeedMs?: number; // 7 m/s
}

export interface StokesFallingSphereViscositySimulationConfig {
  type: 'stokes-falling-sphere-viscosity';
  sphereRadiusMm?: number;
  rhoSphere?: number;
  rhoLiquid?: number;
  vTerminal?: number;
}

export interface ImpulseAverageForceCasesSimulationConfig {
  type: 'impulse-average-force-cases';
  activeCase?: 'a' | 'b' | 'c';
  timeDurationS?: number;
}

export interface VelocityGraphImpulseForceSimulationConfig {
  type: 'velocity-graph-impulse-force';
  massKg?: number;
  vMax?: number;
}

export interface TimeVaryingForceImpulseSimulationConfig {
  type: 'time-varying-force-impulse';
  massKg?: number;
  t1?: number;
  t2?: number;
}

export type SimulationConfig =
  | OpticsSimulationConfig
  | KinematicsSimulationConfig
  | DarkChamberSimulationConfig
  | TrainEncounterSimulationConfig
  | CarEncounterSimulationConfig
  | ProjectileWallSimulationConfig
  | ParametricCurveSimulationConfig
  | PoolLightConeSimulationConfig
  | PoliceChaseSimulationConfig
  | HotAirBalloonSimulationConfig
  | RetroReflectorSimulationConfig
  | MirrorTreePersonSimulationConfig
  | VectorKinematicsSimulationConfig
  | CarBicycleBrakingSimulationConfig
  | TotalReflectionDispersionSimulationConfig
  | SubmergedCoinMirrorSimulationConfig
  | DeceleratingCarObserverSimulationConfig
  | ThinLensMagnifierSimulationConfig
  | BesselLensPositionsSimulationConfig
  | WalkerMotionSimulationConfig
  | ParticleVelocityGraphSimulationConfig
  | InclinedPlaneBallSimulationConfig
  | DivergingLensAntSimulationConfig
  | TwoCarsVelocityGraphSimulationConfig
  | StoneWellAcousticSimulationConfig
  | RocketAscentSimulationConfig
  | BuildingDoormanDropSimulationConfig
  | TwoStonesVerticalEncounterSimulationConfig
  | DoubleLensBenchSimulationConfig
  | ObliqueProjectilePlatformSimulationConfig
  | SlideProjectorSimulationConfig
  | HorizontalThrowBuildingSimulationConfig
  | DiamondLightSpeedSimulationConfig
  | PrismRefractionSimulationConfig
  | DualArrowsComplementarySimulationConfig
  | BomberCliffTargetSimulationConfig
  | HunterTargetDropSimulationConfig
  | IntrinsicAccelerationVectorsSimulationConfig
  | CurvatureRadiusTrajectorySimulationConfig
  | CircularMotionTrajectorySimulationConfig
  | ClockHandsEncounterSimulationConfig
  | BeltPulleyTransmissionSimulationConfig
  | GearRackMechanismSimulationConfig
  | RelativeMotionTrainCarSimulationConfig
  | BoatRiverCrossingSimulationConfig
  | AirplaneCrosswindSimulationConfig
  | RainTrainRelativeAngleSimulationConfig
  | EarthMoonMassWeightSimulationConfig
  | GravityPlanetPatternKgSimulationConfig
  | DynamicBrakingSimulationConfig
  | PiecewiseForceMotionSimulationConfig
  | ActionReactionFBDSimulationConfig
  | ManWheelbarrowSimulationConfig
  | MarsMassDynamometerSimulationConfig
  | HotAirBalloonBallastSimulationConfig
  | InclinedPullTakeoffSimulationConfig
  | InclinedPlaneObliqueForceSimulationConfig
  | DoubleCaseInclineForceSimulationConfig
  | VectorForce2DSimulationConfig
  | CornerAtwoodMachineSimulationConfig
  | LinkedSystemsComparisonSimulationConfig
  | CartBarSystemSimulationConfig
  | InvertedMotionAtwoodSimulationConfig
  | ElevatorDynamometerSimulationConfig
  | SerialHangingMassesSimulationConfig
  | ContactBlocksPushSimulationConfig
  | InclinePulleyLinkedSimulationConfig
  | ClassicAtwoodMachineSimulationConfig
  | IncrementalLoadAtwoodSimulationConfig
  | DoubleTableChasmSystemSimulationConfig
  | MovablePulleyLiftSimulationConfig
  | TripleHangingBodiesSystemSimulationConfig
  | LeverBalanceAtwoodSimulationConfig
  | CartReversalKinematicsSimulationConfig
  | MovablePulleyMechanicalAdvantageSimulationConfig
  | HookeSpringCompressionSimulationConfig
  | SpringCombinationSystemsSimulationConfig
  | MarbleTableFourSpringsSimulationConfig
  | AcrobatTightropeSpringSimulationConfig
  | VerticalHangingSpringMassSimulationConfig
  | OpposedSpringsEquilibriumSimulationConfig
  | SpringInitialAccelerationSimulationConfig
  | CoupledCartsSpringSimulationConfig
  | VerticalSpringReleaseSimulationConfig
  | HorizontalBlockFrictionSimulationConfig
  | AquariumMagneticCleanerSimulationConfig
  | StaticKineticFrictionThresholdSimulationConfig
  | ThreeBlocksLinkedComparisonSimulationConfig
  | InclineDescentFrictionSimulationConfig
  | DownwardPullFrictionSimulationConfig
  | DownwardAnglePushSimulationConfig
  | InclineUpwardLaunchFrictionSimulationConfig
  | InclineForceBrakingDescentSimulationConfig
  | InclinePulleyHangingTwoBlocksSimulationConfig
  | TwoTableBlocksStringFrictionSimulationConfig
  | InvertedKinematicsStaticLockSimulationConfig
  | BasketPullFrictionAnglesSimulationConfig
  | InclineTwoBoxesFrictionCasesSimulationConfig
  | InclineTwoCartsStringCutSimulationConfig
  | InclineDoubleBlocksFrictionRegimesSimulationConfig
  | InclineContactBlocksAscentSimulationConfig
  | StackedBlocksPulleyFrictionSimulationConfig
  | NestedBoxInclineDecelerationSimulationConfig
  | VerticalBucketWaterSpinSimulationConfig
  | TurntableCoinFrictionThresholdSimulationConfig
  | RotatingRodCylinderThresholdSimulationConfig
  | LinkedMassesHorizontalCircularSimulationConfig
  | BankedCurveHighwaySimulationConfig
  | ConicalPendulumMotionSimulationConfig
  | ConicalPendulumPeriodSimulationConfig
  | EarthGravitationalMassSimulationConfig
  | SatelliteOrbitGravitySimulationConfig
  | KeplerThirdLawOrbitSimulationConfig
  | GeostationarySatelliteOrbitSimulationConfig
  | LowEarthOrbitVelocitySimulationConfig
  | TwoBodiesZeroGravityPointSimulationConfig
  | SolarMassEarthOrbitSimulationConfig
  | ExoplanetOrbitKeplerSimulationConfig
  | FourMassesGravitationalGridSimulationConfig
  | EarthMoonLagrangeZeroGravitySimulationConfig
  | PlanetaryGravityRadiusComparisonSimulationConfig
  | ParachuteTerminalVelocityViscositySimulationConfig
  | StokesFallingSphereViscositySimulationConfig
  | ImpulseAverageForceCasesSimulationConfig
  | VelocityGraphImpulseForceSimulationConfig
  | TimeVaryingForceImpulseSimulationConfig
  | DinamicaS1SimulationConfig
  | DinamicaS2SimulationConfig
  | DinamicaS3SimulationConfig
  | DinamicaS4SimulationConfig
  | CinematicaRigidoS1SimulationConfig
  | CinematicaRigidoS2SimulationConfig
  | DinamicaRigidoS1SimulationConfig
  | DinamicaRigidoS2SimulationConfig
  | DinamicaRigidoS3SimulationConfig
  | DinamicaRigidoS4SimulationConfig
  | MoaSimulationConfig
  | FluidosSimulationConfig
  | Am1MathLabSimulationConfig;

export interface ExamTrap {
  title: string;
  explanation: string;
  mistakeType: string;
}

export interface CatedraAdvice {
  professor: string;
  text: string;
  role?: string;
}

export interface ReferenceFormula {
  formula: string;
  title: string;
  canonPage?: string;
  canonDoc?: string;
}

export interface QADiscussionAnswer {
  author: string;
  role: string;
  isTeacher: boolean;
  text: string;
  votes: number;
  timeAgo?: string;
}

export interface QADiscussionItem {
  id: string;
  author: string;
  university: string;
  timeAgo: string;
  question: string;
  votes: number;
  answers: QADiscussionAnswer[];
}

export interface ExerciseStrategy {
  phenomenon: string;
  referenceSystem: string;
  roadmap: string;
}

export type Am1ColorKey = 'blue' | 'purple' | 'teal' | 'red' | 'amber' | 'emerald';

export interface LinearColorLegendItem {
  color: Am1ColorKey;
  label: string;
}

export type LinearBlock =
  | { kind: 'prose'; text: string }
  | { kind: 'math'; katex: string }
  | { kind: 'planList'; intro?: string; items: string[] }
  | { kind: 'subhead'; title: string }
  | { kind: 'bullets'; items: string[] }
  | { kind: 'callout'; title?: string; text?: string; items?: string[]; katex?: string }
  | { kind: 'hypotheses'; theoremName: string; items: TheoremHypothesis[] }
  | { kind: 'verdictPill'; color: Am1ColorKey; text: string };

export interface LinearStep {
  stepNumber: number; // 0 para "Paso 0 · La función y el plan", luego 1, 2, 3...
  title: string;
  blocks: LinearBlock[];
}

export interface LinearFinalAnswerLine {
  color?: Am1ColorKey;
  text: string;
}

export interface LinearFinalAnswer {
  title?: string;
  lines: LinearFinalAnswerLine[];
}

export interface LinearInciso {
  letter: string;
  title: string;
  statementPrompt?: string;
  colorLegend: LinearColorLegendItem[];
  steps: LinearStep[];
  finalAnswer: LinearFinalAnswer;
}

export interface LinearResolution {
  subtitle?: string;
  overviewLegend?: LinearColorLegendItem[];
  incisos: LinearInciso[];
  globalFinalAnswer?: LinearFinalAnswer;
}

export interface Exercise {
  id: string; // "optica-01"
  unitId: string; // "optica"
  subjectId?: 'fisica1' | 'am1';
  number: number; // 1
  title: string;
  shortTitle?: string;
  shortSummary?: string;
  sourcePdf: string; // "0-OPTICA_GEOMETRICA.pdf"
  officialExerciseRef: string; // "Problema 1 (Guía 0)"
  difficulty: 'Básico' | 'Intermedio' | 'Avanzado' | 'Típico de Parcial';
  tags: string[];
  statement: string; // Enunciado con KaTeX
  initialData: InitialData[];
  simulation: SimulationConfig;
  sections: ResolutionSection[];
  steps?: ResolutionStep[];
  linearResolution?: LinearResolution;
  glossary?: GlossaryItem[];
  strategy?: ExerciseStrategy;
  finalAnswer: {
    text: string;
    katex: string;
  };
  // Campos enriquecidos Figma & Cátedra UTN
  cátedra?: string;
  catedra?: string;
  examFrequency?: string; // ej: "85% Alta", "90% Muy Alta", "60% Media"
  validatedBy?: string; // ej: "Cátedra Física I UTN FRBA"
  cátedraAdvice?: CatedraAdvice;
  catedraAdvice?: CatedraAdvice;
  referenceFormula?: ReferenceFormula;
  examTraps?: ExamTrap[];
  qaDiscussion?: QADiscussionItem[];
}

export interface UnitInfo {
  id: string;
  subjectId?: 'fisica1' | 'am1';
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  pdfFilename: string;
  color: string;
  iconName: string;
  exerciseCount: number;
  topics: string[];
}
