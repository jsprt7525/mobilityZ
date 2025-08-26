import { ElementRef, Injectable } from '@angular/core';
import {
  Holistic,
  Results,
  VERSION
} from "@mediapipe/holistic";
import { AngleService } from './angleService';
import { FilterSettings } from '../../../models/video-filter.model';
@Injectable({
  providedIn: 'root'
})

export class ComputerVisionService {
  holistic!: Holistic;
  userMessage!: string;
  showMessage!: boolean;
  isErrorMessage!: boolean;

  videoElem!: HTMLVideoElement;
  canvasElem!: HTMLCanvasElement;
  ctxCanvas!: CanvasRenderingContext2D;
  filterSettings!: FilterSettings;
  public cpCoordinates: any;

  showLowerShoulderArc = true; // Default to true, can be toggled by user
  showUpperShoulderArc = true; // Default to true, can be toggled by user
  showMirrorAngles = true; // Default to true, can be toggled by user

  constructor(private angleService: AngleService) {
    this.filterSettings = filterSettings;
  }

  initiateComputerVisionFunction(canvas: ElementRef<HTMLCanvasElement>, ctxCanvas: CanvasRenderingContext2D, remoteVideo: HTMLVideoElement) {
    const config = {
      locateFile: (file: any) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/holistic@` +
          `${VERSION}/${file}`;
      }
    };

    this.videoElem = remoteVideo;
    this.canvasElem = canvas.nativeElement;
    this.ctxCanvas = ctxCanvas;

    this.holistic = new Holistic(config);
    this.holistic.setOptions({
      modelComplexity: 1,
      smoothLandmarks: option.smoothLandmarks,
      enableSegmentation: option.enableSegmentation,
      refineFaceLandmarks: option.refineFaceLandmarks,
    });

    this.holistic.onResults(this.processResults.bind(this));

    // Start processing frames in a loop
    const processFrame = async () => {
      if (!this.videoElem || this.videoElem.readyState < this.videoElem.HAVE_CURRENT_DATA) {
        requestAnimationFrame(processFrame);
        return;
      }
      await this.holistic.send({ image: this.videoElem });
      requestAnimationFrame(processFrame);
    };
    processFrame();
  }
  
  onStopComputerVision() {
      this.holistic.close();
  }

// New file code

  processResults(results: Results): void {
    this.cpCoordinates = results
    const video = this.videoElem;
    const canvas = this.canvasElem;
    const ctx = this.ctxCanvas;
    if (!ctx || !video || !canvas) return;
    if (video.videoWidth === 0 || video.videoHeight === 0 || video.readyState < video.HAVE_CURRENT_DATA) {
      console.warn('Video element not fully ready (dimensions or data), skipping canvas drawing.');
      this.clearAngles();
      return;
    }
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    if (results.poseLandmarks) {
      const calculatedAngles = this.angleService.calculateAllAngles(results);
      angles.leftShoulderAngle = calculatedAngles.leftShoulderAngle;
      angles.rightShoulderAngle = calculatedAngles.rightShoulderAngle;
      angles.leftShoulderUpperAngle = calculatedAngles.leftShoulderUpperAngle ?? 0;
      angles.rightShoulderUpperAngle = calculatedAngles.rightShoulderUpperAngle ?? 0;
      angles.leftShoulderUnderArmAngle = calculatedAngles.leftShoulderUnderArmAngle ?? 0;
      angles.rightShoulderUnderArmAngle = calculatedAngles.rightShoulderUnderArmAngle ?? 0;
      angles.leftElbowAngle = calculatedAngles.leftElbowAngle;
      angles.rightElbowAngle = calculatedAngles.rightElbowAngle;
      angles.leftHipAngle = calculatedAngles.leftHipAngle;
      angles.rightHipAngle = calculatedAngles.rightHipAngle;
      angles.leftKneeAngle = calculatedAngles.leftKneeAngle;
      angles.rightKneeAngle = calculatedAngles.rightKneeAngle;
      angles.leftAnkleAngle = calculatedAngles.leftAnkleAngle;
      angles.rightAnkleAngle = calculatedAngles.rightAnkleAngle;
      // Neck angles
      angles.leftNeckAngle = calculatedAngles.leftNeckAngle ?? 0;
      angles.rightNeckAngle = calculatedAngles.rightNeckAngle ?? 0;
      angles.leftWristAngle = calculatedAngles.leftWristAngle ?? 0;
      angles.rightWristAngle = calculatedAngles.rightWristAngle ?? 0;
      angles.backNeckAngle = calculatedAngles.backNeckAngle ?? 0;
      // Finger angles
      angles.leftThumbMCP = calculatedAngles.leftThumbMCP ?? 0;
      angles.leftThumbIP = calculatedAngles.leftThumbIP ?? 0;
      angles.leftIndexMCP = calculatedAngles.leftIndexMCP ?? 0;
      angles.leftIndexPIP = calculatedAngles.leftIndexPIP ?? 0;
      angles.leftIndexDIP = calculatedAngles.leftIndexDIP ?? 0;
      angles.leftMiddleMCP = calculatedAngles.leftMiddleMCP ?? 0;
      angles.leftMiddlePIP = calculatedAngles.leftMiddlePIP ?? 0;
      angles.leftMiddleDIP = calculatedAngles.leftMiddleDIP ?? 0;
      angles.leftRingMCP = calculatedAngles.leftRingMCP ?? 0;
      angles.leftRingPIP = calculatedAngles.leftRingPIP ?? 0;
      angles.leftRingDIP = calculatedAngles.leftRingDIP ?? 0;
      angles.leftPinkyMCP = calculatedAngles.leftPinkyMCP ?? 0;
      angles.leftPinkyPIP = calculatedAngles.leftPinkyPIP ?? 0;
      angles.leftPinkyDIP = calculatedAngles.leftPinkyDIP ?? 0;
      angles.rightThumbMCP = calculatedAngles.rightThumbMCP ?? 0;
      angles.rightThumbIP = calculatedAngles.rightThumbIP ?? 0;
      angles.rightIndexMCP = calculatedAngles.rightIndexMCP ?? 0;
      angles.rightIndexPIP = calculatedAngles.rightIndexPIP ?? 0;
      angles.rightIndexDIP = calculatedAngles.rightIndexDIP ?? 0;
      angles.rightMiddleMCP = calculatedAngles.rightMiddleMCP ?? 0;
      angles.rightMiddlePIP = calculatedAngles.rightMiddlePIP ?? 0;
      angles.rightMiddleDIP = calculatedAngles.rightMiddleDIP ?? 0;
      angles.rightRingMCP = calculatedAngles.rightRingMCP ?? 0;
      angles.rightRingPIP = calculatedAngles.rightRingPIP ?? 0;
      angles.rightRingDIP = calculatedAngles.rightRingDIP ?? 0;
      angles.rightPinkyMCP = calculatedAngles.rightPinkyMCP ?? 0;
      angles.rightPinkyPIP = calculatedAngles.rightPinkyPIP ?? 0;
      angles.rightPinkyDIP = calculatedAngles.rightPinkyDIP ?? 0;
      angles.leftShoulderMirrorAngle = calculatedAngles.leftShoulderMirrorAngle ?? 0;
      angles.rightShoulderMirrorAngle = calculatedAngles.rightShoulderMirrorAngle ?? 0;
      angles.leftPalmSpreadAngles = calculatedAngles.leftPalmSpreadAngles || [];
      angles.rightPalmSpreadAngles = calculatedAngles.rightPalmSpreadAngles || [];
      angles.leftPalmSpreadPoints = calculatedAngles.leftPalmSpreadPoints || [];
      angles.rightPalmSpreadPoints = calculatedAngles.rightPalmSpreadPoints || [];
      detected.leftArm = !!(results.poseLandmarks[11] && results.poseLandmarks[13]);
      detected.rightArm = !!(results.poseLandmarks[12] && results.poseLandmarks[14]);
      detected.leftLeg = !!(results.poseLandmarks[23] && results.poseLandmarks[25] && results.poseLandmarks[27]);
      detected.rightLeg = !!(results.poseLandmarks[24] && results.poseLandmarks[26] && results.poseLandmarks[28]);
      // Draw pose connections first
      if (this.filterSettings.showPoseConnections) {
        this.drawAllPoseConnections(results, ctx, canvas);
      }
      // Draw angle arcs and text
      this.drawAnglesOnCanvas(results, ctx, canvas);
      // Draw landmarks last so they appear on top
      if (this.filterSettings.showPoseLandmarks) {
        this.drawAllPoseLandmarks(results, ctx, canvas);
      }
    } else {
      this.clearAngles();
      detected.leftArm = false;
      detected.rightArm = false;
      detected.leftLeg = false;
      detected.rightLeg = false;
    }
    // TODO: Draw face landmarks if enabled
    // if (this.filterSettings.showFaceMesh && results.faceLandmarks) {
    //   this.drawFaceLandmarks(results, ctx, canvas);
    // }
    if (this.filterSettings.showLeftHand && results.leftHandLandmarks) {
      this.drawHandLandmarks(results.leftHandLandmarks, ctx, canvas, '#00E6FF');
    }
    if (this.filterSettings.showRightHand && results.rightHandLandmarks) {
      this.drawHandLandmarks(results.rightHandLandmarks, ctx, canvas, '#00E6FF');
    }
  }

  private clearAngles(): void {
    angles.leftShoulderAngle = 0;
    angles.rightShoulderAngle = 0;
    angles.leftShoulderUpperAngle = 0;
    angles.rightShoulderUpperAngle = 0;
    angles.leftShoulderUnderArmAngle = 0;
    angles.rightShoulderUnderArmAngle = 0;
    angles.leftElbowAngle = 0;
    angles.rightElbowAngle = 0;
    angles.leftHipAngle = 0;
    angles.rightHipAngle = 0;
    angles.leftKneeAngle = 0;
    angles.rightKneeAngle = 0;
    angles.leftAnkleAngle = 0;
    angles.rightAnkleAngle = 0;
    angles.leftNeckAngle = 0;
    angles.rightNeckAngle = 0;
    angles.leftWristAngle = 0;
    angles.rightWristAngle = 0;
    angles.backNeckAngle = 0;
  }

  drawAnglesOnCanvas(results: Results, ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement): void {
    const landmarks = results.poseLandmarks!;
    const toCanvasCoords = (p: any) => ({
      x: p.x * canvas.width,
      y: p.y * canvas.height,
      z: p.z
    });
    const angleArcColor = '#00E6FF';
    // Draw both the lower and upper shoulder arcs
    if (this.filterSettings.showShoulderAngles && this.showLowerShoulderArc) {
      if (landmarks[24] && landmarks[12] && landmarks[14]) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(landmarks[24]), toCanvasCoords(landmarks[12]), toCanvasCoords(landmarks[14]), angles.rightShoulderAngle, 'Lower Arm Shoulder', angleArcColor, false);
      if (landmarks[23] && landmarks[11] && landmarks[13]) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(landmarks[23]), toCanvasCoords(landmarks[11]), toCanvasCoords(landmarks[13]), angles.leftShoulderAngle, 'Lower Arm Shoulder', angleArcColor, false);
    }
    // Draw under-arm (inner) shoulder angles - always show when shoulder angles are enabled
    if (this.filterSettings.showShoulderAngles && this.showLowerShoulderArc) {
      if (landmarks[14] && landmarks[12] && landmarks[24]) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(landmarks[14]), toCanvasCoords(landmarks[12]), toCanvasCoords(landmarks[24]), angles.rightShoulderUnderArmAngle, 'R Under Arm', angleArcColor, false);
      if (landmarks[13] && landmarks[11] && landmarks[23]) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(landmarks[13]), toCanvasCoords(landmarks[11]), toCanvasCoords(landmarks[23]), angles.leftShoulderUnderArmAngle, 'L Under Arm', angleArcColor, false);
    }
    // Draw upper shoulder arcs and values only if showUpperShoulderArc is true
    if (this.filterSettings.showShoulderAngles && this.showUpperShoulderArc) {
      if (landmarks[11] && landmarks[12] && landmarks[14]) {
        this.drawAngleArcAndText(
          ctx, canvas,
         toCanvasCoords(landmarks[14]), //start angle
          toCanvasCoords(landmarks[12]),  //middle angle
          toCanvasCoords(landmarks[11]),  //end angle
          angles.rightShoulderUpperAngle,
          'R Shoulder Upper',
          angleArcColor,
          true
        );
      }
      if (landmarks[12] && landmarks[11] && landmarks[13]) {
        this.drawAngleArcAndText(
          ctx, canvas,
          toCanvasCoords(landmarks[12]),
          toCanvasCoords(landmarks[11]),
          toCanvasCoords(landmarks[13]),
          angles.leftShoulderUpperAngle,
          'L Shoulder Upper',
          angleArcColor,
          true
        );
      }
    }
    if (this.filterSettings.showElbowAngles) {
      if (landmarks[12] && landmarks[14] && landmarks[16]) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(landmarks[12]), toCanvasCoords(landmarks[14]), toCanvasCoords(landmarks[16]), angles.rightElbowAngle, 'R Elbow', angleArcColor, false);
      if (landmarks[11] && landmarks[13] && landmarks[15]) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(landmarks[11]), toCanvasCoords(landmarks[13]), toCanvasCoords(landmarks[15]), angles.leftElbowAngle, 'L Elbow', angleArcColor, false);
    }
    if (this.filterSettings.showHipAngles) {
      if (landmarks[12] && landmarks[24] && landmarks[26]) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(landmarks[12]), toCanvasCoords(landmarks[24]), toCanvasCoords(landmarks[26]), angles.rightHipAngle, 'R Hip', angleArcColor, false);
      if (landmarks[11] && landmarks[23] && landmarks[25]) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(landmarks[11]), toCanvasCoords(landmarks[23]), toCanvasCoords(landmarks[25]), angles.leftHipAngle, 'L Hip', angleArcColor, false);
    }
    if (this.filterSettings.showKneeAngles) {
      if (landmarks[24] && landmarks[26] && landmarks[28]) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(landmarks[24]), toCanvasCoords(landmarks[26]), toCanvasCoords(landmarks[28]), angles.rightKneeAngle, 'R Knee', angleArcColor, false);
      if (landmarks[23] && landmarks[25] && landmarks[27]) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(landmarks[23]), toCanvasCoords(landmarks[25]), toCanvasCoords(landmarks[27]), angles.leftKneeAngle, 'L Knee', angleArcColor, false);
    }
    if (this.filterSettings.showAnkleAngles) {
      if (landmarks[26] && landmarks[28] && landmarks[32]) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(landmarks[26]), toCanvasCoords(landmarks[28]), toCanvasCoords(landmarks[32]), angles.rightAnkleAngle, 'R Ankle', angleArcColor, false);
      if (landmarks[25] && landmarks[27] && landmarks[31]) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(landmarks[25]), toCanvasCoords(landmarks[27]), toCanvasCoords(landmarks[31]), angles.leftAnkleAngle, 'L Ankle', angleArcColor, false);
    }

    // NECK ANGLES WITH CHIN LANDMARK SUPPORT
    const faceLandmarks = results.faceLandmarks;
    if(faceLandmarks && faceLandmarks[152]) {
      const chin = faceLandmarks[152];
      if (this.filterSettings.showNeckAngles) {
        // Draw a connector line from neck midpoint to chin
        if (landmarks[11] && landmarks[12]) {
          const neckMid = {
            x: (landmarks[11].x + landmarks[12].x) / 2,
            y: (landmarks[11].y + landmarks[12].y) / 2
          };
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(neckMid.x * canvas.width, neckMid.y * canvas.height);
          ctx.lineTo(chin.x * canvas.width, chin.y * canvas.height);
          ctx.strokeStyle = angleArcColor;
          ctx.lineWidth = 2;
          ctx.stroke();
          // Draw a joint (circle) at the chin endpoint
          ctx.beginPath();
          ctx.arc(chin.x * canvas.width, chin.y * canvas.height, 6, 0, 2 * Math.PI);
          ctx.fillStyle = angleArcColor;
          ctx.fill();
          ctx.restore();
        }
      }
      if (this.filterSettings.showBackNeckAngle && results.poseLandmarks) {
        const landmarks = results.poseLandmarks;
        const leftShoulder = landmarks[11];
        const rightShoulder = landmarks[12];
        if (leftShoulder && rightShoulder) {
          const neckMid = {
            x: (leftShoulder.x + rightShoulder.x) / 2,
            y: (leftShoulder.y + rightShoulder.y) / 2,
            z: (leftShoulder.z + rightShoulder.z) / 2
          };
          // Reduce the vertical line for back-neck angle
          const verticalUp = { x: neckMid.x, y: neckMid.y - 0.15, z: neckMid.z };
          this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(verticalUp), toCanvasCoords(neckMid), toCanvasCoords(chin), angles.backNeckAngle, 'Back-Neck', angleArcColor, false, undefined);
        }
      }
    } else if (this.filterSettings.showBackNeckAngle && results.poseLandmarks) {
      // If no chin landmark, just draw the back-neck angle using shoulders
        const landmarks = results.poseLandmarks;
        const leftShoulder = landmarks[11];
        const rightShoulder = landmarks[12];
        const leftEar = landmarks[7];
        const rightEar = landmarks[8];
        if (leftShoulder && rightShoulder && leftEar && rightEar) {
          const neckMid = {
            x: (leftShoulder.x + rightShoulder.x) / 2,
            y: (leftShoulder.y + rightShoulder.y) / 2,
            z: (leftShoulder.z + rightShoulder.z) / 2
          };
          const headBase = {
            x: (leftEar.x + rightEar.x) / 2,
            y: (leftEar.y + rightEar.y) / 2,
            z: (leftEar.z + rightEar.z) / 2
          };
          const verticalUp = { x: neckMid.x, y: neckMid.y - 1, z: neckMid.z };
          this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(verticalUp), toCanvasCoords(neckMid), toCanvasCoords(headBase), angles.backNeckAngle, 'Back-Neck', angleArcColor, false, undefined);
        }
    }

    if (this.filterSettings.showWristAngles && results.poseLandmarks && results.rightHandLandmarks) {
      const elbow = results.poseLandmarks[14]; // right elbow
      const wrist = results.poseLandmarks[16]; // right wrist
      const hand = results.rightHandLandmarks[20]; // right pinky tip
      if (elbow && wrist && hand) {
        const toCanvas = (p: any) => ({ x: p.x * canvas.width, y: p.y * canvas.height });
        this.drawAngleArcAndText(
          ctx, canvas,
          toCanvas(elbow), toCanvas(wrist), toCanvas(hand),
          angles.rightWristAngle, 'R Wrist',
          angleArcColor,
          false
        );
      }
    }
    if (this.filterSettings.showWristAngles && results.poseLandmarks && results.leftHandLandmarks) {
      const elbow = results.poseLandmarks[13]; // left elbow
      const wrist = results.poseLandmarks[15]; // left wrist
      const hand = results.leftHandLandmarks[20]; // left pinky tip
      if (elbow && wrist && hand) {
        const toCanvas = (p: any) => ({ x: p.x * canvas.width, y: p.y * canvas.height });
        this.drawAngleArcAndText(
          ctx, canvas,
          toCanvas(elbow), toCanvas(wrist), toCanvas(hand),
          angles.leftWristAngle, 'L Wrist',
          angleArcColor,
          false
        );
      }
    }
    // Draw palm spread angles (at wrist between finger tips) if enabled
    if (this.filterSettings.showPalmSpreadAngles) {
      // Left hand
      if (results.leftHandLandmarks && results.leftHandLandmarks.length >= 21 && angles.leftPalmSpreadAngles.length === 4 && angles.leftPalmSpreadPoints.length === 4) {
        const lh = results.leftHandLandmarks;
        const pts = angles.leftPalmSpreadPoints;
        if (this.filterSettings.showPalmSpreadThumbIndex) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[4]), toCanvasCoords(pts[0]), toCanvasCoords(lh[8]), angles.leftPalmSpreadAngles[0], 'L Thumb-Index Palm', angleArcColor, false);
        if (this.filterSettings.showPalmSpreadIndexMiddle) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[8]), toCanvasCoords(pts[1]), toCanvasCoords(lh[12]), angles.leftPalmSpreadAngles[1], 'L Index-Middle Palm', angleArcColor, false);
        if (this.filterSettings.showPalmSpreadMiddleRing) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[12]), toCanvasCoords(pts[2]), toCanvasCoords(lh[16]), angles.leftPalmSpreadAngles[2], 'L Middle-Ring Palm', angleArcColor, false);
        if (this.filterSettings.showPalmSpreadRingPinky) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[16]), toCanvasCoords(pts[3]), toCanvasCoords(lh[20]), angles.leftPalmSpreadAngles[3], 'L Ring-Pinky Palm', angleArcColor, false);
      }
      // Right hand
      if (results.rightHandLandmarks && results.rightHandLandmarks.length >= 21 && angles.rightPalmSpreadAngles.length === 4 && angles.rightPalmSpreadPoints.length === 4) {
        const rh = results.rightHandLandmarks;
        const pts = angles.rightPalmSpreadPoints;
        if (this.filterSettings.showPalmSpreadThumbIndex) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[4]), toCanvasCoords(pts[0]), toCanvasCoords(rh[8]), angles.rightPalmSpreadAngles[0], 'R Thumb-Index Palm', angleArcColor, false);
        if (this.filterSettings.showPalmSpreadIndexMiddle) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[8]), toCanvasCoords(pts[1]), toCanvasCoords(rh[12]), angles.rightPalmSpreadAngles[1], 'R Index-Middle Palm', angleArcColor, false);
        if (this.filterSettings.showPalmSpreadMiddleRing) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[12]), toCanvasCoords(pts[2]), toCanvasCoords(rh[16]), angles.rightPalmSpreadAngles[2], 'R Middle-Ring Palm', angleArcColor, false);
        if (this.filterSettings.showPalmSpreadRingPinky) this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[16]), toCanvasCoords(pts[3]), toCanvasCoords(rh[20]), angles.rightPalmSpreadAngles[3], 'R Ring-Pinky Palm', angleArcColor, false);
      }
    }

    // Draw finger joint angles for each finger if enabled
    if (results.leftHandLandmarks && results.leftHandLandmarks.length >= 21) {
      const lh = results.leftHandLandmarks;
      // Thumb
      if (this.filterSettings.showFingerAngles && this.filterSettings.showThumbAngles && this.filterSettings.showLeftThumbMCP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[0]), toCanvasCoords(lh[2]), toCanvasCoords(lh[3]), angles.leftThumbMCP, 'L Thumb MCP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showThumbAngles && this.filterSettings.showLeftThumbIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[2]), toCanvasCoords(lh[3]), toCanvasCoords(lh[4]), angles.leftThumbIP, 'L Thumb IP', angleArcColor, false);
      }
      // Index
      if (this.filterSettings.showFingerAngles && this.filterSettings.showIndexAngles && this.filterSettings.showLeftIndexMCP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[0]), toCanvasCoords(lh[5]), toCanvasCoords(lh[6]), angles.leftIndexMCP, 'L Index MCP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showIndexAngles && this.filterSettings.showLeftIndexPIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[5]), toCanvasCoords(lh[6]), toCanvasCoords(lh[7]), angles.leftIndexPIP, 'L Index PIP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showIndexAngles && this.filterSettings.showLeftIndexDIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[6]), toCanvasCoords(lh[7]), toCanvasCoords(lh[8]), angles.leftIndexDIP, 'L Index DIP', angleArcColor, false);
      }
      // Middle
      if (this.filterSettings.showFingerAngles && this.filterSettings.showMiddleAngles && this.filterSettings.showLeftMiddleMCP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[0]), toCanvasCoords(lh[9]), toCanvasCoords(lh[10]), angles.leftMiddleMCP, 'L Middle MCP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showMiddleAngles && this.filterSettings.showLeftMiddlePIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[9]), toCanvasCoords(lh[10]), toCanvasCoords(lh[11]), angles.leftMiddlePIP, 'L Middle PIP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showMiddleAngles && this.filterSettings.showLeftMiddleDIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[10]), toCanvasCoords(lh[11]), toCanvasCoords(lh[12]), angles.leftMiddleDIP, 'L Middle DIP', angleArcColor, false);
      }
      // Ring
      if (this.filterSettings.showFingerAngles && this.filterSettings.showRingAngles && this.filterSettings.showLeftRingMCP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[0]), toCanvasCoords(lh[13]), toCanvasCoords(lh[14]), angles.leftRingMCP, 'L Ring MCP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showRingAngles && this.filterSettings.showLeftRingPIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[13]), toCanvasCoords(lh[14]), toCanvasCoords(lh[15]), angles.leftRingPIP, 'L Ring PIP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showRingAngles && this.filterSettings.showLeftRingDIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[14]), toCanvasCoords(lh[15]), toCanvasCoords(lh[16]), angles.leftRingDIP, 'L Ring DIP', angleArcColor, false);
      }
      // Pinky
      if (this.filterSettings.showFingerAngles && this.filterSettings.showPinkyAngles && this.filterSettings.showLeftPinkyMCP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[0]), toCanvasCoords(lh[17]), toCanvasCoords(lh[18]), angles.leftPinkyMCP, 'L Pinky MCP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showPinkyAngles && this.filterSettings.showLeftPinkyPIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[17]), toCanvasCoords(lh[18]), toCanvasCoords(lh[19]), angles.leftPinkyPIP, 'L Pinky PIP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showPinkyAngles && this.filterSettings.showLeftPinkyDIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(lh[18]), toCanvasCoords(lh[19]), toCanvasCoords(lh[20]), angles.leftPinkyDIP, 'L Pinky DIP', angleArcColor, false);
      }
    }
    if (results.rightHandLandmarks && results.rightHandLandmarks.length >= 21) {
      const rh = results.rightHandLandmarks;
      // Thumb
      if (this.filterSettings.showFingerAngles && this.filterSettings.showThumbAngles && this.filterSettings.showRightThumbMCP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[0]), toCanvasCoords(rh[2]), toCanvasCoords(rh[3]), angles.rightThumbMCP, 'R Thumb MCP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showThumbAngles && this.filterSettings.showRightThumbIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[2]), toCanvasCoords(rh[3]), toCanvasCoords(rh[4]), angles.rightThumbIP, 'R Thumb IP', angleArcColor, false);
      }
      // Index
      if (this.filterSettings.showFingerAngles && this.filterSettings.showIndexAngles && this.filterSettings.showRightIndexMCP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[0]), toCanvasCoords(rh[5]), toCanvasCoords(rh[6]), angles.rightIndexMCP, 'R Index MCP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showIndexAngles && this.filterSettings.showRightIndexPIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[5]), toCanvasCoords(rh[6]), toCanvasCoords(rh[7]), angles.rightIndexPIP, 'R Index PIP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showIndexAngles && this.filterSettings.showRightIndexDIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[6]), toCanvasCoords(rh[7]), toCanvasCoords(rh[8]), angles.rightIndexDIP, 'R Index DIP', angleArcColor, false);
      }
      // Middle
      if (this.filterSettings.showFingerAngles && this.filterSettings.showMiddleAngles && this.filterSettings.showRightMiddleMCP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[0]), toCanvasCoords(rh[9]), toCanvasCoords(rh[10]), angles.rightMiddleMCP, 'R Middle MCP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showMiddleAngles && this.filterSettings.showRightMiddlePIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[9]), toCanvasCoords(rh[10]), toCanvasCoords(rh[11]), angles.rightMiddlePIP, 'R Middle PIP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showMiddleAngles && this.filterSettings.showRightMiddleDIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[10]), toCanvasCoords(rh[11]), toCanvasCoords(rh[12]), angles.rightMiddleDIP, 'R Middle DIP', angleArcColor, false);
      }
      // Ring
      if (this.filterSettings.showFingerAngles && this.filterSettings.showRingAngles && this.filterSettings.showRightRingMCP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[0]), toCanvasCoords(rh[13]), toCanvasCoords(rh[14]), angles.rightRingMCP, 'R Ring MCP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showRingAngles && this.filterSettings.showRightRingPIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[13]), toCanvasCoords(rh[14]), toCanvasCoords(rh[15]), angles.rightRingPIP, 'R Ring PIP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showRingAngles && this.filterSettings.showRightRingDIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[14]), toCanvasCoords(rh[15]), toCanvasCoords(rh[16]), angles.rightRingDIP, 'R Ring DIP', angleArcColor, false);
      }
      // Pinky
      if (this.filterSettings.showFingerAngles && this.filterSettings.showPinkyAngles && this.filterSettings.showRightPinkyMCP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[0]), toCanvasCoords(rh[17]), toCanvasCoords(rh[18]), angles.rightPinkyMCP, 'R Pinky MCP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showPinkyAngles && this.filterSettings.showRightPinkyPIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[17]), toCanvasCoords(rh[18]), toCanvasCoords(rh[19]), angles.rightPinkyPIP, 'R Pinky PIP', angleArcColor, false);
      }
      if (this.filterSettings.showFingerAngles && this.filterSettings.showPinkyAngles && this.filterSettings.showRightPinkyDIP) {
        this.drawAngleArcAndText(ctx, canvas, toCanvasCoords(rh[18]), toCanvasCoords(rh[19]), toCanvasCoords(rh[20]), angles.rightPinkyDIP, 'R Pinky DIP', angleArcColor, false);
      }
    }

    // Draw mirror angles (hip-shoulder-chest) for both shoulders
    if (this.filterSettings.showShoulderAngles && this.showMirrorAngles) {
      // Calculate chest midpoint
      if (landmarks[11] && landmarks[12]) {
        const chest = {
          x: (landmarks[11].x + landmarks[12].x) / 2,
          y: (landmarks[11].y + landmarks[12].y) / 2,
          z: (landmarks[11].z + landmarks[12].z) / 2,
        };
        // Left shoulder mirror angle
        if (landmarks[23] && landmarks[11]) {
          this.drawAngleArcAndText(
            ctx, canvas,
            toCanvasCoords(landmarks[23]),
            toCanvasCoords(landmarks[11]),
            toCanvasCoords(chest),
            angles.leftShoulderMirrorAngle,
            'L Shoulder Mirror',
            '#00E6FF',
            false
          );
        }
        // Right shoulder mirror angle
        if (landmarks[24] && landmarks[12]) {
          this.drawAngleArcAndText(
            ctx, canvas,
            toCanvasCoords(landmarks[24]),
            toCanvasCoords(landmarks[12]),
            toCanvasCoords(chest),
            angles.rightShoulderMirrorAngle,
            'R Shoulder Mirror',
            '#00E6FF',
            false
          );
        }
      }
    }
  }

  private drawAngleArcAndText(
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    p1: { x: number; y: number },
    p2: { x: number; y: number },
    p3: { x: number; y: number },
    angle: number,
    label: string,
    arcColor: string,
    drawUpperArc: boolean = false,
    arcRadiusOverride?: number,
  ): void {
    // Use Adobe #00E6FF for all elements
    const color = '#00E6FF';
    ctx.save();

    // Draw the two lines from joint to limb points
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(p2.x, p2.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.moveTo(p2.x, p2.y);
    ctx.lineTo(p3.x, p3.y);
    ctx.stroke();

    // Draw dots at the end of lines (joint tips)
    const endDotRadius = 6; // Standardized dot size for all joints
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.8;
    // Dot at p1 (first endpoint)
    ctx.beginPath();
    ctx.arc(p1.x, p1.y, endDotRadius, 0, 2 * Math.PI);
    ctx.fill();
    // Dot at p3 (second endpoint)
    ctx.beginPath();
    ctx.arc(p3.x, p3.y, endDotRadius, 0, 2 * Math.PI);
    ctx.fill();
    ctx.globalAlpha = 1.0;

    // Draw the full circle at the joint
    const angleArcRadius = arcRadiusOverride !== undefined ? arcRadiusOverride : Math.min(canvas.width, canvas.height) * 0.05;
    ctx.beginPath();
    ctx.arc(p2.x, p2.y, angleArcRadius, 0, 2 * Math.PI);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.globalAlpha = 0.7;
    ctx.stroke();
    ctx.globalAlpha = 1.0;

    // Calculate the arc for the angle
    const angle1Rad = Math.atan2(p1.y - p2.y, p1.x - p2.x);
    const angle2Rad = Math.atan2(p3.y - p2.y, p3.x - p2.x);
    const normalizeAngle = (a: number) => (a < 0 ? a + 2 * Math.PI : a);
    let startAngle = normalizeAngle(angle1Rad);
    let endAngle = normalizeAngle(angle2Rad);
    let angleDiff = endAngle - startAngle;
    if (angleDiff < 0) angleDiff += 2 * Math.PI;
    // Robust arc shading: for upper arc, always shade the larger (outside) arc; for lower, the smaller (inside) arc
    if (!drawUpperArc) {
      if (angleDiff < Math.PI) {
        // Already the smaller arc
      } else {
        // Swap to get the smaller arc
        [startAngle, endAngle] = [endAngle, startAngle];
        angleDiff = endAngle - startAngle;
        if (angleDiff < 0) angleDiff += 2 * Math.PI;
      }
    }

    // Draw the filled arc (sector) for the angle
    ctx.beginPath();
    ctx.moveTo(p2.x, p2.y);
    ctx.arc(p2.x, p2.y, angleArcRadius, startAngle, endAngle, false);
    ctx.closePath();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = arcColor;
    ctx.fill();
    ctx.globalAlpha = 1.0;

    // Draw arc curve marking with dashed line
    ctx.strokeStyle = arcColor;
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 3]);
    ctx.beginPath();
    ctx.arc(p2.x, p2.y, angleArcRadius, startAngle, endAngle, false);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw a small circle at the joint center
    ctx.beginPath();
    ctx.arc(p2.x, p2.y, endDotRadius + 2, 0, Math.PI * 2);
    ctx.fillStyle = arcColor;
    ctx.globalAlpha = 0.7;
    ctx.fill();
    ctx.globalAlpha = 1.0;

    // Place the angle value
    let textX, textY;
    const arcRadius = arcRadiusOverride !== undefined ? arcRadiusOverride : Math.min(canvas.width, canvas.height) * 0.05;
    if (label === 'L Shoulder Upper' || label === 'R Shoulder Upper') {
      // Place value above the arc: use midpoint angle of the arc
      const midAngle = startAngle + angleDiff / 2;
      const customOffset = arcRadius + 35;
      textX = p2.x + Math.cos(midAngle) * customOffset;
      textY = p2.y + Math.sin(midAngle) * customOffset;
    } else {
      // For all other angles, use bisector direction
      const v1x = p1.x - p2.x;
      const v1y = p1.y - p2.y;
      const v2x = p3.x - p2.x;
      const v2y = p3.y - p2.y;
      // Normalize both vectors
      const len1 = Math.sqrt(v1x * v1x + v1y * v1y) || 1;
      const len2 = Math.sqrt(v2x * v2x + v2y * v2y) || 1;
      const nv1x = v1x / len1;
      const nv1y = v1y / len1;
      const nv2x = v2x / len2;
      const nv2y = v2y / len2;
      // Bisector direction
      const bisecX = nv1x + nv2x;
      const bisecY = nv1y + nv2y;
      const bisecLen = Math.sqrt(bisecX * bisecX + bisecY * bisecY) || 1;
      const offset = arcRadius + 10; // just outside the arc
      textX = p2.x + (bisecX / bisecLen) * offset;
      textY = p2.y + (bisecY / bisecLen) * offset;
    }
    ctx.font = 'bold 22px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#00E6FF';
    ctx.save();
    ctx.scale(-1, 1);
    const flippedX = -textX;
    ctx.shadowColor = 'black';
    ctx.shadowBlur = 10;
    ctx.fillText(`${angle.toFixed(1)}°`, flippedX, textY);
    
    ctx.restore();
    ctx.globalAlpha = 1.0;
    ctx.restore();
  }

  drawAllPoseLandmarks(results: Results, ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement): void {
    ctx.fillStyle = '#00E6FF';
    const landmarkRadius = 8;
    const keyPointRadius = 6;
    
    // Draw body landmarks (indices 11-32)
    const bodyIndices = [
      11, 12, // shoulders
      13, 14, // elbows
      15, 16, // wrists
      23, 24, // hips
      25, 26, // knees
      27, 28, // ankles
      29, 30, 31, 32 // feet
    ];
    bodyIndices.forEach((idx) => {
      const landmark = results.poseLandmarks![idx];
      if (landmark) {
        ctx.beginPath();
        ctx.arc(landmark.x * canvas.width, landmark.y * canvas.height, landmarkRadius, 0, 2 * Math.PI);
        ctx.fill();
      }
    });
  }

  drawAllPoseConnections(results: Results, ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement): void {
    ctx.strokeStyle = '#00E6FF';
    ctx.lineWidth = 5;
    const allPoseConnections = [
      // Arm connections (shoulder to wrist only)
      [11, 13], [13, 15], // Left arm: shoulder-elbow-wrist
      [12, 14], [14, 16], // Right arm: shoulder-elbow-wrist
      // Remove connections beyond wrist - wrist is now part of hand tracking
      // Leg connections
      [23, 25], [25, 27], [27, 29], [29, 31],
      // [27, 30], // Removed: left ankle to right heel (cross-leg)
      [24, 26], [26, 28], [28, 30], [30, 32],
      // [28, 31], // Removed: right ankle to left foot tip (cross-leg)
      // Torso connections
      [11, 12],
      [23, 24],
      [11, 23], [12, 24],
    ];
    allPoseConnections.forEach(([p1Index, p2Index]) => {
      const p1 = results.poseLandmarks![p1Index];
      const p2 = results.poseLandmarks![p2Index];
      if (p1 && p2) {
        ctx.beginPath();
        ctx.moveTo(p1.x * canvas.width, p1.y * canvas.height);
        ctx.lineTo(p2.x * canvas.width, p2.y * canvas.height);
        ctx.stroke();
      }
    });
    ctx.lineWidth = 5;
  }

  displayAngleValuesSummary(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, anglesObj = angles, filterObj = this.filterSettings, leftArmDetected = detected.leftArm, rightArmDetected = detected.rightArm, leftLegDetected = detected.leftLeg, rightLegDetected = detected.rightLeg): void {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#000000';
    ctx.font = '20px Arial';
    ctx.lineWidth = 4;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    let y = 30;
    const lineHeight = 25;
    const anglesToDisplay = [
      { label: 'L Shoulder', value: angles.leftShoulderAngle, show: this.filterSettings.showShoulderAngles, detected: leftArmDetected },
      { label: 'L Shoulder Upper', value: angles.leftShoulderUpperAngle, show: this.filterSettings.showShoulderAngles, detected: leftArmDetected },
      { label: 'R Shoulder', value: angles.rightShoulderAngle, show: this.filterSettings.showShoulderAngles, detected: rightArmDetected },
      { label: 'R Shoulder Upper', value: angles.rightShoulderUpperAngle, show: this.filterSettings.showShoulderAngles, detected: rightArmDetected },
      { label: 'L Elbow', value: angles.leftElbowAngle, show: this.filterSettings.showElbowAngles, detected: leftArmDetected },
      { label: 'R Elbow', value: angles.rightElbowAngle, show: this.filterSettings.showElbowAngles, detected: rightArmDetected },
      { label: 'L Hip', value: angles.leftHipAngle, show: this.filterSettings.showHipAngles, detected: leftLegDetected },
      { label: 'R Hip', value: angles.rightHipAngle, show: this.filterSettings.showHipAngles, detected: rightLegDetected },
      { label: 'L Knee', value: angles.leftKneeAngle, show: this.filterSettings.showKneeAngles, detected: leftLegDetected },
      { label: 'R Knee', value: angles.rightKneeAngle, show: this.filterSettings.showKneeAngles, detected: rightLegDetected },
      { label: 'L Ankle', value: angles.leftAnkleAngle, show: this.filterSettings.showAnkleAngles, detected: leftLegDetected },
      { label: 'R Ankle', value: angles.rightAnkleAngle, show: this.filterSettings.showAnkleAngles, detected: rightLegDetected }
    ];
    anglesToDisplay.forEach(angle => {
      if (angle.show && angle.detected) {
        const text = `${angle.label}: ${angle.value.toFixed(1)}°`;
        ctx.strokeText(text, 10, y);
        ctx.fillText(text, 10, y);
        y += lineHeight;
      }
    });
  }

  // TODO: For future use, if we want to draw face landmarks
  // drawFaceLandmarks(results: Results, ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement): void {
  //   // Do not draw face dots
  //   // ctx.save();
  //   // ctx.fillStyle = '#FFD700';
  //   // const radius = 2.5;
  //   // results.faceLandmarks!.forEach((lm: any) => {
  //   //   ctx.beginPath();
  //   //   ctx.arc(lm.x * canvas.width, lm.y * canvas.height, radius, 0, 2 * Math.PI);
  //   //   ctx.fill();
  //   // });
  //   // ctx.restore();
  // }

  drawHandLandmarks(landmarks: any[], ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, color: string): void {
    ctx.save();
    // Draw finger connections (no web connections between finger tips)
    ctx.strokeStyle = '#00E6FF';
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 2;
    const fingerConnections = [
      // Thumb
      [0, 1], [1, 2], [2, 3], [3, 4],
      // Index
      [0, 5], [5, 6], [6, 7], [7, 8],
      // Middle
      [0, 9], [9, 10], [10, 11], [11, 12],
      // Ring
      [0, 13], [13, 14], [14, 15], [15, 16],
      // Pinky
      [0, 17], [17, 18], [18, 19], [19, 20]
    ];
    fingerConnections.forEach(([p1Index, p2Index]) => {
      const p1 = landmarks[p1Index];
      const p2 = landmarks[p2Index];
      if (p1 && p2) {
        ctx.beginPath();
        ctx.moveTo(p1.x * canvas.width, p1.y * canvas.height);
        ctx.lineTo(p2.x * canvas.width, p2.y * canvas.height);
        ctx.stroke();
      }
    });
    // Draw all landmarks as blue dots
    ctx.globalAlpha = 1.0;
    ctx.fillStyle = '#00E6FF';
    const dotRadius = 6;
    landmarks.forEach((lm: any) => {
      ctx.beginPath();
      ctx.arc(lm.x * canvas.width, lm.y * canvas.height, dotRadius, 0, 2 * Math.PI);
      ctx.fill();
    });
    ctx.restore();
  }

  displayUserMessage(message: string, isError: boolean = false): void {
    this.userMessage = message;
    this.showMessage = true;
    this.isErrorMessage = isError;
    if (!isError) {
      setTimeout(() => {
        this.showMessage = false;
        this.userMessage = '';
      }, 5000);
    }
  }

  drawTaperedLine(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, widthStart: number, widthEnd: number, color: string | CanvasGradient | CanvasPattern) {
    // Calculate the perpendicular angle
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / len;
    const ny = dx / len;

    ctx.beginPath();
    ctx.moveTo(x1 + nx * widthStart / 2, y1 + ny * widthStart / 2);
    ctx.lineTo(x1 - nx * widthStart / 2, y1 - ny * widthStart / 2);
    ctx.lineTo(x2 - nx * widthEnd / 2, y2 - ny * widthEnd / 2);
    ctx.lineTo(x2 + nx * widthEnd / 2, y2 + ny * widthEnd / 2);
    ctx.closePath();

    ctx.fillStyle = color;
    ctx.fill();
  }

// AngleInfoPanelData
  get anglePanelData(): AngleInfoPanelData {
    return {
      // Body angles
      leftShoulderAngle: angles.leftShoulderAngle,
      rightShoulderAngle: angles.rightShoulderAngle,
      leftShoulderUpperAngle: angles.leftShoulderUpperAngle,
      rightShoulderUpperAngle: angles.rightShoulderUpperAngle,
      leftShoulderUnderArmAngle: angles.leftShoulderUnderArmAngle,
      rightShoulderUnderArmAngle: angles.rightShoulderUnderArmAngle,
      leftElbowAngle: angles.leftElbowAngle,
      rightElbowAngle: angles.rightElbowAngle,
      leftHipAngle: angles.leftHipAngle,
      rightHipAngle: angles.rightHipAngle,
      leftKneeAngle: angles.leftKneeAngle,
      rightKneeAngle: angles.rightKneeAngle,
      leftAnkleAngle: angles.leftAnkleAngle,
      rightAnkleAngle: angles.rightAnkleAngle,
      leftNeckAngle: angles.leftNeckAngle,
      rightNeckAngle: angles.rightNeckAngle,
      leftWristAngle: angles.leftWristAngle,
      rightWristAngle: angles.rightWristAngle,
      backNeckAngle: angles.backNeckAngle,
      leftShoulderMirrorAngle: angles.leftShoulderMirrorAngle,
      rightShoulderMirrorAngle: angles.rightShoulderMirrorAngle,
      // Detection flags
      leftArmDetected: detected.leftArm,
      rightArmDetected: detected.rightArm,
      leftLegDetected: detected.leftLeg,
      rightLegDetected: detected.rightLeg,
      // Toggles
      showShoulderAngles: this.filterSettings.showShoulderAngles,
      showElbowAngles: this.filterSettings.showElbowAngles,
      showWristAngles: this.filterSettings.showWristAngles,
      showHipAngles: this.filterSettings.showHipAngles,
      showKneeAngles: this.filterSettings.showKneeAngles,
      showAnkleAngles: this.filterSettings.showAnkleAngles,
      showNeckAngles: this.filterSettings.showNeckAngles,
      showBackNeckAngle: this.filterSettings.showBackNeckAngle,
      showFingerAngles: this.filterSettings.showFingerAngles,
      showThumbAngles: this.filterSettings.showThumbAngles,
      showIndexAngles: this.filterSettings.showIndexAngles,
      showMiddleAngles: this.filterSettings.showMiddleAngles,
      showRingAngles: this.filterSettings.showRingAngles,
      showPinkyAngles: this.filterSettings.showPinkyAngles,
      // Finger angles
      leftThumbMCP: angles.leftThumbMCP,
      leftThumbIP: angles.leftThumbIP,
      leftIndexMCP: angles.leftIndexMCP,
      leftIndexPIP: angles.leftIndexPIP,
      leftIndexDIP: angles.leftIndexDIP,
      leftMiddleMCP: angles.leftMiddleMCP,
      leftMiddlePIP: angles.leftMiddlePIP,
      leftMiddleDIP: angles.leftMiddleDIP,
      leftRingMCP: angles.leftRingMCP,
      leftRingPIP: angles.leftRingPIP,
      leftRingDIP: angles.leftRingDIP,
      leftPinkyMCP: angles.leftPinkyMCP,
      leftPinkyPIP: angles.leftPinkyPIP,
      leftPinkyDIP: angles.leftPinkyDIP,
      rightThumbMCP: angles.rightThumbMCP,
      rightThumbIP: angles.rightThumbIP,
      rightIndexMCP: angles.rightIndexMCP,
      rightIndexPIP: angles.rightIndexPIP,
      rightIndexDIP: angles.rightIndexDIP,
      rightMiddleMCP: angles.rightMiddleMCP,
      rightMiddlePIP: angles.rightMiddlePIP,
      rightMiddleDIP: angles.rightMiddleDIP,
      rightRingMCP: angles.rightRingMCP,
      rightRingPIP: angles.rightRingPIP,
      rightRingDIP: angles.rightRingDIP,
      rightPinkyMCP: angles.rightPinkyMCP,
      rightPinkyPIP: angles.rightPinkyPIP,
      rightPinkyDIP: angles.rightPinkyDIP,
      // Finger joint toggles
      showLeftThumbMCP: this.filterSettings.showLeftThumbMCP,
      showLeftThumbIP: this.filterSettings.showLeftThumbIP,
      showLeftIndexMCP: this.filterSettings.showLeftIndexMCP,
      showLeftIndexPIP: this.filterSettings.showLeftIndexPIP,
      showLeftIndexDIP: this.filterSettings.showLeftIndexDIP,
      showLeftMiddleMCP: this.filterSettings.showLeftMiddleMCP,
      showLeftMiddlePIP: this.filterSettings.showLeftMiddlePIP,
      showLeftMiddleDIP: this.filterSettings.showLeftMiddleDIP,
      showLeftRingMCP: this.filterSettings.showLeftRingMCP,
      showLeftRingPIP: this.filterSettings.showLeftRingPIP,
      showLeftRingDIP: this.filterSettings.showLeftRingDIP,
      showLeftPinkyMCP: this.filterSettings.showLeftPinkyMCP,
      showLeftPinkyPIP: this.filterSettings.showLeftPinkyPIP,
      showLeftPinkyDIP: this.filterSettings.showLeftPinkyDIP,
      showRightThumbMCP: this.filterSettings.showRightThumbMCP,
      showRightThumbIP: this.filterSettings.showRightThumbIP,
      showRightIndexMCP: this.filterSettings.showRightIndexMCP,
      showRightIndexPIP: this.filterSettings.showRightIndexPIP,
      showRightIndexDIP: this.filterSettings.showRightIndexDIP,
      showRightMiddleMCP: this.filterSettings.showRightMiddleMCP,
      showRightMiddlePIP: this.filterSettings.showRightMiddlePIP,
      showRightMiddleDIP: this.filterSettings.showRightMiddleDIP,
      showRightRingMCP: this.filterSettings.showRightRingMCP,
      showRightRingPIP: this.filterSettings.showRightRingPIP,
      showRightRingDIP: this.filterSettings.showRightRingDIP,
      showRightPinkyMCP: this.filterSettings.showRightPinkyMCP,
      showRightPinkyPIP: this.filterSettings.showRightPinkyPIP,
      showRightPinkyDIP: this.filterSettings.showRightPinkyDIP,
      // Palm spread
      showPalmSpreadAngles: this.filterSettings.showPalmSpreadAngles,
      leftPalmSpreadAngles: angles.leftPalmSpreadAngles,
      rightPalmSpreadAngles: angles.rightPalmSpreadAngles,
    };
  }

}

const option = {
  smoothLandmarks: true,
  enableSegmentation: true,
  refineFaceLandmarks: true,
}

const angles = {
  leftShoulderAngle: 0,
  rightShoulderAngle: 0,
  leftShoulderUpperAngle: 0,
  rightShoulderUpperAngle: 0,
  leftShoulderUnderArmAngle: 0,
  rightShoulderUnderArmAngle: 0,
  leftElbowAngle: 0,
  rightElbowAngle: 0,
  leftHipAngle: 0,
  rightHipAngle: 0,
  leftKneeAngle: 0,
  rightKneeAngle: 0,
  leftAnkleAngle: 0,
  rightAnkleAngle: 0,
  leftNeckAngle: 0,
  rightNeckAngle: 0,
  leftWristAngle: 0,
  rightWristAngle: 0,
  backNeckAngle: 0,
  // Finger and hand angles
  leftThumbMCP: 0,
  leftThumbIP: 0,
  leftIndexMCP: 0,
  leftIndexPIP: 0,
  leftIndexDIP: 0,
  leftMiddleMCP: 0,
  leftMiddlePIP: 0,
  leftMiddleDIP: 0,
  leftRingMCP: 0,
  leftRingPIP: 0,
  leftRingDIP: 0,
  leftPinkyMCP: 0,
  leftPinkyPIP: 0,
  leftPinkyDIP: 0,
  rightThumbMCP: 0,
  rightThumbIP: 0,
  rightIndexMCP: 0,
  rightIndexPIP: 0,
  rightIndexDIP: 0,
  rightMiddleMCP: 0,
  rightMiddlePIP: 0,
  rightMiddleDIP: 0,
  rightRingMCP: 0,
  rightRingPIP: 0,
  rightRingDIP: 0,
  rightPinkyMCP: 0,
  rightPinkyPIP: 0,
  rightPinkyDIP: 0,
  leftShoulderMirrorAngle: 0,
  rightShoulderMirrorAngle: 0,
  leftPalmSpreadAngles: [],
  rightPalmSpreadAngles: [],
  leftPalmSpreadPoints: [],
  rightPalmSpreadPoints: [],
};

const detected = {
  leftArm: true,
  rightArm: true,
  leftLeg: true,
  rightLeg: true
};

// AngleInfoPanelData model
interface AngleInfoPanelData {
    // Body angles
    leftShoulderAngle: number;
    rightShoulderAngle: number;
    leftShoulderUpperAngle: number;
    rightShoulderUpperAngle: number;
    leftShoulderUnderArmAngle: number;
    rightShoulderUnderArmAngle: number;
    leftElbowAngle: number;
    rightElbowAngle: number;
    leftHipAngle: number;
    rightHipAngle: number;
    leftKneeAngle: number;
    rightKneeAngle: number;
    leftAnkleAngle: number;
    rightAnkleAngle: number;
    leftNeckAngle: number;
    rightNeckAngle: number;
    leftWristAngle: number;
    rightWristAngle: number;
    backNeckAngle: number;
    leftShoulderMirrorAngle: number;
    rightShoulderMirrorAngle: number;
    // Detection flags
    leftArmDetected: boolean;
    rightArmDetected: boolean;
    leftLegDetected: boolean;
    rightLegDetected: boolean;
    // Toggles
    showShoulderAngles: boolean;
    showElbowAngles: boolean;
    showWristAngles: boolean;
    showHipAngles: boolean;
    showKneeAngles: boolean;
    showAnkleAngles: boolean;
    showNeckAngles: boolean;
    showBackNeckAngle: boolean;
    showFingerAngles: boolean;
    showThumbAngles: boolean;
    showIndexAngles: boolean;
    showMiddleAngles: boolean;
    showRingAngles: boolean;
    showPinkyAngles: boolean;
    // Finger angles
    leftThumbMCP: number;
    leftThumbIP: number;
    leftIndexMCP: number;
    leftIndexPIP: number;
    leftIndexDIP: number;
    leftMiddleMCP: number;
    leftMiddlePIP: number;
    leftMiddleDIP: number;
    leftRingMCP: number;
    leftRingPIP: number;
    leftRingDIP: number;
    leftPinkyMCP: number;
    leftPinkyPIP: number;
    leftPinkyDIP: number;
    rightThumbMCP: number;
    rightThumbIP: number;
    rightIndexMCP: number;
    rightIndexPIP: number;
    rightIndexDIP: number;
    rightMiddleMCP: number;
    rightMiddlePIP: number;
    rightMiddleDIP: number;
    rightRingMCP: number;
    rightRingPIP: number;
    rightRingDIP: number;
    rightPinkyMCP: number;
    rightPinkyPIP: number;
    rightPinkyDIP: number;
    // Finger joint toggles
    showLeftThumbMCP: boolean;
    showLeftThumbIP: boolean;
    showLeftIndexMCP: boolean;
    showLeftIndexPIP: boolean;
    showLeftIndexDIP: boolean;
    showLeftMiddleMCP: boolean;
    showLeftMiddlePIP: boolean;
    showLeftMiddleDIP: boolean;
    showLeftRingMCP: boolean;
    showLeftRingPIP: boolean;
    showLeftRingDIP: boolean;
    showLeftPinkyMCP: boolean;
    showLeftPinkyPIP: boolean;
    showLeftPinkyDIP: boolean;
    showRightThumbMCP: boolean;
    showRightThumbIP: boolean;
    showRightIndexMCP: boolean;
    showRightIndexPIP: boolean;
    showRightIndexDIP: boolean;
    showRightMiddleMCP: boolean;
    showRightMiddlePIP: boolean;
    showRightMiddleDIP: boolean;
    showRightRingMCP: boolean;
    showRightRingPIP: boolean;
    showRightRingDIP: boolean;
    showRightPinkyMCP: boolean;
    showRightPinkyPIP: boolean;
    showRightPinkyDIP: boolean;
    // Palm spread
    showPalmSpreadAngles: boolean;
    leftPalmSpreadAngles: number[];
    rightPalmSpreadAngles: number[];
}

const filterSettings: FilterSettings = {
    showPoseLandmarks: true,
    showPoseConnections: true,
    showFaceMesh: true,
    showLeftHand: true,
    showRightHand: true,
    showShoulderAngles: true,
    showElbowAngles: true,
    showHipAngles: true,
    showKneeAngles: true,
    showAnkleAngles: true,
    showFingerAngles: false,
    showThumbAngles: false,
    showIndexAngles: false,
    showMiddleAngles: false,
    showRingAngles: false,
    showPinkyAngles: false,
    showNeckAngles: true,
    showBackNeckAngle: true,
    showWristAngles: true,
    showPalmSpreadAngles: false,
    showPalmSpreadThumbIndex: false,
    showPalmSpreadIndexMiddle: false,
    showPalmSpreadMiddleRing: false,
    showPalmSpreadRingPinky: false,
    showLeftThumbMCP: false,
    showLeftThumbIP: false,
    showLeftIndexMCP: false,
    showLeftIndexPIP: false,
    showLeftIndexDIP: false,
    showLeftMiddleMCP: false,
    showLeftMiddlePIP: false,
    showLeftMiddleDIP: false,
    showLeftRingMCP: false,
    showLeftRingPIP: false,
    showLeftRingDIP: false,
    showLeftPinkyMCP: false,
    showLeftPinkyPIP: false,
    showLeftPinkyDIP: false,
    showRightThumbMCP: false,
    showRightThumbIP: false,
    showRightIndexMCP: false,
    showRightIndexPIP: false,
    showRightIndexDIP: false,
    showRightMiddleMCP: false,
    showRightMiddlePIP: false,
    showRightMiddleDIP: false,
    showRightRingMCP: false,
    showRightRingPIP: false,
    showRightRingDIP: false,
    showRightPinkyMCP: false,
    showRightPinkyPIP: false,
    showRightPinkyDIP: false,
  }
