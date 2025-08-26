import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AngleService {
  /**
   * Calculates all relevant body, hand, and finger angles from MediaPipe results.
   * Returns an object with all computed angles for arms, legs, neck, wrists, and fingers.
   * @param results MediaPipe holistic results object containing pose and hand landmarks
   */
  calculateAllAngles(results: any): any {
    const landmarks = results.poseLandmarks!;
    const angles: any = {};

    // Right Arm Angles (shoulder to wrist only)
    // Shoulder: Hip-Shoulder-Elbow
    let rightShoulderUp = landmarks[12] ? { ...landmarks[12], y: landmarks[12].y - 0.03 } : null;
    const rightLowerAngle = (landmarks[24] && rightShoulderUp && landmarks[14]) ? this.calculateAngle(landmarks[24], rightShoulderUp, landmarks[14]) : 0;
    const rightUnderArmAngle = (landmarks[14] && rightShoulderUp && landmarks[24]) ? this.calculateAngle(landmarks[14], rightShoulderUp, landmarks[24]) : 0;
    angles.rightShoulderAngle = rightLowerAngle;
    angles.rightShoulderUnderArmAngle = rightUnderArmAngle;
    let rightUpperAngle = (rightUnderArmAngle - rightLowerAngle + 360) % 360;
    angles.rightShoulderUpperAngle = rightUpperAngle;
    // Elbow: Shoulder-Elbow-Wrist
    angles.rightElbowAngle = (landmarks[12] && landmarks[14] && landmarks[16]) ? this.calculateAngle(landmarks[12], landmarks[14], landmarks[16]) : 0;

    // Left Arm Angles (shoulder to wrist only)
    // Move the left shoulder joint up for angle tracking
    let leftShoulderUp = landmarks[11] ? { ...landmarks[11], y: landmarks[11].y - 0.03 } : null;
    const leftLowerAngle = (landmarks[23] && leftShoulderUp && landmarks[13]) ? this.calculateAngle(landmarks[23], leftShoulderUp, landmarks[13]) : 0;
    const leftUnderArmAngle = (landmarks[13] && leftShoulderUp && landmarks[23]) ? this.calculateAngle(landmarks[13], leftShoulderUp, landmarks[23]) : 0;
    angles.leftShoulderAngle = leftLowerAngle;
    angles.leftShoulderUnderArmAngle = leftUnderArmAngle;
    let leftUpperAngle = (leftUnderArmAngle - leftLowerAngle + 360) % 360;
    angles.leftShoulderUpperAngle = leftUpperAngle;
    angles.leftElbowAngle = (landmarks[11] && landmarks[13] && landmarks[15]) ? this.calculateAngle(landmarks[11], landmarks[13], landmarks[15]) : 0;
    // Remove wrist angle from arm tracking - wrist is now part of hand tracking

    // Left Leg Angles
    // Hip: Shoulder-Hip-Knee
    const leftShoulder = landmarks[11];
    const leftHip = landmarks[23];
    const leftKnee = landmarks[25];
    const leftAnkle = landmarks[27];
    const leftFootIndex = landmarks[31];
    angles.leftHipAngle = (leftShoulder && leftHip && leftKnee) ? this.calculateAngle(leftShoulder, leftHip, leftKnee) : 0;
    // Knee: Hip-Knee-Ankle
    angles.leftKneeAngle = (leftHip && leftKnee && leftAnkle) ? this.calculateAngle(leftHip, leftKnee, leftAnkle) : 0;
    // Ankle: Knee-Ankle-FootIndex
    angles.leftAnkleAngle = (leftKnee && leftAnkle && leftFootIndex) ? this.calculateAngle(leftKnee, leftAnkle, leftFootIndex) : 0;

    // Right Leg Angles
    const rightShoulder = landmarks[12];
    const rightHip = landmarks[24];
    const rightKnee = landmarks[26];
    const rightAnkle = landmarks[28];
    const rightFootIndex = landmarks[32];
    angles.rightHipAngle = (rightShoulder && rightHip && rightKnee) ? this.calculateAngle(rightShoulder, rightHip, rightKnee) : 0;
    angles.rightKneeAngle = (rightHip && rightKnee && rightAnkle) ? this.calculateAngle(rightHip, rightKnee, rightAnkle) : 0;
    angles.rightAnkleAngle = (rightKnee && rightAnkle && rightFootIndex) ? this.calculateAngle(rightKnee, rightAnkle, rightFootIndex) : 0;

    // --- FINGER ANGLES (if hand landmarks present) ---
    // Now using wrist (landmark 0) as base point for finger calculations
    if (results.leftHandLandmarks) {
      const lh = results.leftHandLandmarks;
      const wrist = lh[0]; // Wrist is landmark 0 in hand landmarks
      // Thumb: Wrist(0)-MCP(2)-IP(3), MCP(2)-IP(3)-TIP(4)
      angles.leftThumbMCP = this.calculateAngle(wrist, lh[2], lh[3]);
      angles.leftThumbIP = this.calculateAngle(lh[2], lh[3], lh[4]);
      // Index: Wrist(0)-MCP(5)-PIP(6), MCP(5)-PIP(6)-DIP(7), PIP(6)-DIP(7)-TIP(8)
      angles.leftIndexMCP = this.calculateAngle(wrist, lh[5], lh[6]);
      angles.leftIndexPIP = this.calculateAngle(lh[5], lh[6], lh[7]);
      angles.leftIndexDIP = this.calculateAngle(lh[6], lh[7], lh[8]);
      // Middle: Wrist(0)-MCP(9)-PIP(10), MCP(9)-PIP(10)-DIP(11), PIP(10)-DIP(11)-TIP(12)
      angles.leftMiddleMCP = this.calculateAngle(wrist, lh[9], lh[10]);
      angles.leftMiddlePIP = this.calculateAngle(lh[9], lh[10], lh[11]);
      angles.leftMiddleDIP = this.calculateAngle(lh[10], lh[11], lh[12]);
      // Ring: Wrist(0)-MCP(13)-PIP(14), MCP(13)-PIP(14)-DIP(15), PIP(14)-DIP(15)-TIP(16)
      angles.leftRingMCP = this.calculateAngle(wrist, lh[13], lh[14]);
      angles.leftRingPIP = this.calculateAngle(lh[13], lh[14], lh[15]);
      angles.leftRingDIP = this.calculateAngle(lh[14], lh[15], lh[16]);
      // Pinky: Wrist(0)-MCP(17)-PIP(18), MCP(17)-PIP(18)-DIP(19), PIP(18)-DIP(19)-TIP(20)
      angles.leftPinkyMCP = this.calculateAngle(wrist, lh[17], lh[18]);
      angles.leftPinkyPIP = this.calculateAngle(lh[17], lh[18], lh[19]);
      angles.leftPinkyDIP = this.calculateAngle(lh[18], lh[19], lh[20]);

      // Finger-to-finger angles (between adjacent fingertips)
      angles.leftFingerToFingerAngles = [
        this.calculateAngle(lh[4], lh[8], lh[12]), // Thumb-Index-Middle
        this.calculateAngle(lh[8], lh[12], lh[16]), // Index-Middle-Ring
        this.calculateAngle(lh[12], lh[16], lh[20]) // Middle-Ring-Pinky
      ];
    }
    if (results.rightHandLandmarks) {
      const rh = results.rightHandLandmarks;
      const wrist = rh[0]; // Wrist is landmark 0 in hand landmarks
      // Thumb: Wrist(0)-MCP(2)-IP(3), MCP(2)-IP(3)-TIP(4)
      angles.rightThumbMCP = this.calculateAngle(wrist, rh[2], rh[3]);
      angles.rightThumbIP = this.calculateAngle(rh[2], rh[3], rh[4]);
      // Index: Wrist(0)-MCP(5)-PIP(6), MCP(5)-PIP(6)-DIP(7), PIP(6)-DIP(7)-TIP(8)
      angles.rightIndexMCP = this.calculateAngle(wrist, rh[5], rh[6]);
      angles.rightIndexPIP = this.calculateAngle(rh[5], rh[6], rh[7]);
      angles.rightIndexDIP = this.calculateAngle(rh[6], rh[7], rh[8]);
      // Middle: Wrist(0)-MCP(9)-PIP(10), MCP(9)-PIP(10)-DIP(11), PIP(10)-DIP(11)-TIP(12)
      angles.rightMiddleMCP = this.calculateAngle(wrist, rh[9], rh[10]);
      angles.rightMiddlePIP = this.calculateAngle(rh[9], rh[10], rh[11]);
      angles.rightMiddleDIP = this.calculateAngle(rh[10], rh[11], rh[12]);
      // Ring: Wrist(0)-MCP(13)-PIP(14), MCP(13)-PIP(14)-DIP(15), PIP(14)-DIP(15)-TIP(16)
      angles.rightRingMCP = this.calculateAngle(wrist, rh[13], rh[14]);
      angles.rightRingPIP = this.calculateAngle(rh[13], rh[14], rh[15]);
      angles.rightRingDIP = this.calculateAngle(rh[14], rh[15], rh[16]);
      // Pinky: Wrist(0)-MCP(17)-PIP(18), MCP(17)-PIP(18)-DIP(19), PIP(18)-DIP(19)-TIP(20)
      angles.rightPinkyMCP = this.calculateAngle(wrist, rh[17], rh[18]);
      angles.rightPinkyPIP = this.calculateAngle(rh[17], rh[18], rh[19]);
      angles.rightPinkyDIP = this.calculateAngle(rh[18], rh[19], rh[20]);

      // Finger-to-finger angles (between adjacent fingertips)
      // Thumb tip: 4, Index tip: 8, Middle tip: 12, Ring tip: 16, Pinky tip: 20
      angles.rightFingerToFingerAngles = [
        this.calculateAngle(rh[4], rh[8], rh[12]), // Thumb-Index-Middle
        this.calculateAngle(rh[8], rh[12], rh[16]), // Index-Middle-Ring
        this.calculateAngle(rh[12], rh[16], rh[20]) // Middle-Ring-Pinky
      ];
    }

    // Wrist angles (relative to horizontal)
    // For left hand
    if (results.leftHandLandmarks && landmarks[13] && landmarks[15]) {
      const lh = results.leftHandLandmarks;
      const elbow = landmarks[13]; // left elbow
      const wrist = landmarks[15]; // left wrist
      const pinkyTip = lh[20]; // left pinky tip
      angles.leftWristAngle = this.calculateAngle(elbow, wrist, pinkyTip);
    }
    // For right hand
    if (results.rightHandLandmarks && landmarks[14] && landmarks[16]) {
      const rh = results.rightHandLandmarks;
      const elbow = landmarks[14]; // right elbow
      const wrist = landmarks[16]; // right wrist
      const pinkyTip = rh[20]; // right pinky tip
      angles.rightWristAngle = this.calculateAngle(elbow, wrist, pinkyTip);
    }

    // --- NECK ANGLES ---
    // Neck midpoint between left (11) and right (12) shoulders
    const leftShoulderPt = landmarks[11];
    const rightShoulderPt = landmarks[12];
    // Head base as midpoint between left ear (7) and right ear (8)
    const leftEar = landmarks[7];
    const rightEar = landmarks[8];
    let neckMid = null;
    let headBase = null;
    if (leftShoulderPt && rightShoulderPt) {
      neckMid = {
        x: (leftShoulderPt.x + rightShoulderPt.x) / 2,
        y: (leftShoulderPt.y + rightShoulderPt.y) / 2,
        z: (leftShoulderPt.z + rightShoulderPt.z) / 2
      };
    }
    if (leftEar && rightEar) {
      headBase = {
        x: (leftEar.x + rightEar.x) / 2,
        y: (leftEar.y + rightEar.y) / 2,
        z: (leftEar.z + rightEar.z) / 2
      };
    }
    // Left neck angle: left shoulder - neck - head base
    angles.leftNeckAngle = (leftShoulderPt && neckMid && headBase) ? this.calculateAngle(leftShoulderPt, neckMid, headBase) : 0;
    // Right neck angle: right shoulder - neck - head base
    angles.rightNeckAngle = (rightShoulderPt && neckMid && headBase) ? this.calculateAngle(rightShoulderPt, neckMid, headBase) : 0;

    // "Back-neck" angle, as shown in the user's image
    if (neckMid && headBase) {
      const verticalUp = { x: neckMid.x, y: neckMid.y - 1, z: neckMid.z };
      angles.backNeckAngle = this.calculateAngle(verticalUp, neckMid, headBase);
    } else {
      angles.backNeckAngle = 0;
    }

    // --- PALM SPREAD ANGLES (angles at midpoint between adjacent finger bases) ---
    if (results.leftHandLandmarks) {
      const lh = results.leftHandLandmarks;
      // Thumb-Index (midpoint of 1 and 5)
      const midThumbIndex = { x: (lh[1].x + lh[5].x) / 2, y: (lh[1].y + lh[5].y) / 2 };
      // Index-Middle (midpoint of 5 and 9)
      const midIndexMiddle = { x: (lh[5].x + lh[9].x) / 2, y: (lh[5].y + lh[9].y) / 2 };
      // Middle-Ring (midpoint of 9 and 13)
      const midMiddleRing = { x: (lh[9].x + lh[13].x) / 2, y: (lh[9].y + lh[13].y) / 2 };
      // Ring-Pinky (midpoint of 13 and 17)
      const midRingPinky = { x: (lh[13].x + lh[17].x) / 2, y: (lh[13].y + lh[17].y) / 2 };
      angles.leftPalmSpreadAngles = [
        this.calculateAngle(lh[4], midThumbIndex, lh[8]),
        this.calculateAngle(lh[8], midIndexMiddle, lh[12]),
        this.calculateAngle(lh[12], midMiddleRing, lh[16]),
        this.calculateAngle(lh[16], midRingPinky, lh[20])
      ];
      angles.leftPalmSpreadPoints = [midThumbIndex, midIndexMiddle, midMiddleRing, midRingPinky];
    }
    if (results.rightHandLandmarks) {
      const rh = results.rightHandLandmarks;
      const midThumbIndex = { x: (rh[1].x + rh[5].x) / 2, y: (rh[1].y + rh[5].y) / 2 };
      const midIndexMiddle = { x: (rh[5].x + rh[9].x) / 2, y: (rh[5].y + rh[9].y) / 2 };
      const midMiddleRing = { x: (rh[9].x + rh[13].x) / 2, y: (rh[9].y + rh[13].y) / 2 };
      const midRingPinky = { x: (rh[13].x + rh[17].x) / 2, y: (rh[13].y + rh[17].y) / 2 };
      angles.rightPalmSpreadAngles = [
        this.calculateAngle(rh[4], midThumbIndex, rh[8]),
        this.calculateAngle(rh[8], midIndexMiddle, rh[12]),
        this.calculateAngle(rh[12], midMiddleRing, rh[16]),
        this.calculateAngle(rh[16], midRingPinky, rh[20])
      ];
      angles.rightPalmSpreadPoints = [midThumbIndex, midIndexMiddle, midMiddleRing, midRingPinky];
    }

    // Calculate chest as midpoint between shoulders
    const chest = (landmarks[11] && landmarks[12]) ? {
      x: (landmarks[11].x + landmarks[12].x) / 2,
      y: (landmarks[11].y + landmarks[12].y) / 2,
      z: (landmarks[11].z + landmarks[12].z) / 2,
    } : null;
    // Mirror angles (hip-shoulder-chest)
    const rightMirrorAngle = (landmarks[24] && landmarks[12] && chest) ? this.calculateAngle(landmarks[24], landmarks[12], chest) : 0;
    const leftMirrorAngle = (landmarks[23] && landmarks[11] && chest) ? this.calculateAngle(landmarks[23], landmarks[11], chest) : 0;
    angles.rightShoulderMirrorAngle = rightMirrorAngle;
    angles.leftShoulderMirrorAngle = leftMirrorAngle;
    // Upper angle: 360 - (under arm + mirror)
    angles.rightShoulderUpperAngle = 360 - (rightUnderArmAngle + rightMirrorAngle);
    angles.leftShoulderUpperAngle = 360 - (leftUnderArmAngle + leftMirrorAngle);

    return angles;
  }

  /**
   * Calculates the angle (in degrees) at p2 (the joint/vertex) between p1 and p3.
   * A straight limb (p1-p2-p3 colinear) returns 180°. An L-shape returns 90°.
   * Uses only x and y coordinates for 2D angle calculation on canvas.
   * @param p1 First point (start of limb)
   * @param p2 Joint/vertex point (angle is measured here)
   * @param p3 Third point (end of limb)
   * @returns Angle in degrees
   */
  calculateAngle(
    p1: { x: number; y: number; z?: number },
    p2: { x: number; y: number; z?: number },
    p3: { x: number; y: number; z?: number }
  ): number {
    // Vector from p2 to p1 (2D only - x and y coordinates)
    const v1 = {
      x: p1.x - p2.x,
      y: p1.y - p2.y
    };
    // Vector from p2 to p3 (2D only - x and y coordinates)
    const v2 = {
      x: p3.x - p2.x,
      y: p3.y - p2.y
    };
    const dot = v1.x * v2.x + v1.y * v2.y;
    const mag1 = Math.sqrt(v1.x * v1.x + v1.y * v1.y);
    const mag2 = Math.sqrt(v2.x * v2.x + v2.y * v2.y);
    if (mag1 === 0 || mag2 === 0) return 0;
    let cosAngle = dot / (mag1 * mag2);
    cosAngle = Math.max(-1, Math.min(1, cosAngle));
    const angleRad = Math.acos(cosAngle);
    const angleDeg = angleRad * (180 / Math.PI);
    return isNaN(angleDeg) ? 0 : angleDeg;
  }
} 