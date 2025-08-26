import { Environment } from "../models/angles-model";

export const environment: Environment = {
  production: false,
  holisticSettings: {
    modelComplexity: 1,
    smoothLandmarks: true,
    enableSegmentation: false,
    refineFaceLandmarks: false
  },
  cameraSettings: {
    armTracker: {
      width: 100 ,
      height: 100 
    }
  },
  displaySettings: {
    armTracker: {
      showPoseLandmarks: true,
      showPoseConnections: true,
      showElbowAngles: true,
      showShoulderAngles: true,
      showWristAngles: true,
      showAngleTextOverlay: true,
      // Colors and sizes for drawing
      poseLineColor: '#00FF00',
      landmarkDotColor: '#FF0000',
      landmarkDotRadius: 5,
      lineThickness: 2,
      // Shoulder angle visualization
      shoulderAngleLineColor: '#FFFF00',
      shoulderAngleArcColor: '#FFA500',
      shoulderAngleTextColor: '#FFFFFF',
      shoulderAngleTextOutlineColor: '#000000',
      // Elbow angle visualization
      elbowAngleLineColor: '#00FFFF',
      elbowAngleArcColor: '#00BFFF',
      elbowAngleTextColor: '#FFFFFF',
      elbowAngleTextOutlineColor: '#000000',
      // Wrist angle visualization
      wristAngleLineColor: '#FF00FF',
      wristAngleArcColor: '#BA55D3',
      wristAngleTextColor: '#FFFFFF',
      wristAngleTextOutlineColor: '#000000',
      // Drawing parameters
      angleArcLineWidth: 2,
      armArcRadiusRatio: 0.08,
      armTextOffsetRatio: 0.03,
      handArcRadiusRatio: 0.04,
      handTextOffsetRatio: 0.015,
      angleTextFontSize: '20px Arial'
    }
  }
};