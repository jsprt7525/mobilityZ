// Interfaces

export interface HolisticSettings {
  modelComplexity: 0 | 1 | 2;
  smoothLandmarks: boolean;
  enableSegmentation: boolean;
  refineFaceLandmarks: boolean;
}

export interface CameraSettings {
  armTracker: {
    width: number;
    height: number;
  };
}

export interface DisplaySettings {
  armTracker: {
    // Display toggles
    showPoseLandmarks: boolean;
    showPoseConnections: boolean;
    showElbowAngles: boolean;
    showShoulderAngles: boolean;
    showWristAngles: boolean;
    showAngleTextOverlay: boolean;
    // Colors and sizes for drawing
    poseLineColor: string;
    landmarkDotColor: string;
    landmarkDotRadius: number;
    lineThickness: number;
    // Shoulder angle visualization
    shoulderAngleLineColor: string;
    shoulderAngleArcColor: string;
    shoulderAngleTextColor: string;
    shoulderAngleTextOutlineColor: string;
    // Elbow angle visualization
    elbowAngleLineColor: string;
    elbowAngleArcColor: string;
    elbowAngleTextColor: string;
    elbowAngleTextOutlineColor: string;
    // Wrist angle visualization
    wristAngleLineColor: string;
    wristAngleArcColor: string;
    wristAngleTextColor: string;
    wristAngleTextOutlineColor: string;
    // Drawing parameters
    angleArcLineWidth: number;
    armArcRadiusRatio: number;
    armTextOffsetRatio: number;
    handArcRadiusRatio: number;
    handTextOffsetRatio: number;
    angleTextFontSize: string;
  };
}

export interface Environment {
  production: boolean;
  holisticSettings: HolisticSettings;
  cameraSettings: CameraSettings;
  displaySettings: DisplaySettings;
} 