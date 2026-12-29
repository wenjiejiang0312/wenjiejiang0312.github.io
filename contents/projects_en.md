# Projects

## SO-100 bimanual imitation learning · 2025.03

I built a two-leader, two-follower rig, collected 53 demonstrations and tested two policies for picking small fruit on real hardware.

- Extended LeRobot for independent arm calibration and mapped joints and grippers to 12-dimensional states and actions.
- Recorded two RealSense views across 70,999 time steps, then trained and deployed ACT and Diffusion Policy.

[GitHub · lerobot-so100-DualAcquisition](https://github.com/wenjiejiang0312/lerobot-so100-DualAcquisition)

## EmbodiedUR · UR5 data collection · 2025.07

I helped build EmbodiedUR, pairing images with arm and gripper states from devices that report at different rates.

- Matched each view to a reference camera, then used the mean frame timestamp to find the nearest joint and gripper readings.
- Separated control and recording with non-blocking queues to isolate disk writes. Supported GELLO teleoperation and LeRobot export.

[GitHub · EmbodiedUR](https://github.com/wenjiejiang0312/EmbodiedUR)

## Coordinated ground and aerial delivery · 2025

I worked on cargo recognition and drone localization. Our team completed both final-round deliveries and won a national first prize.

- Trained YOLO to identify fruit at assigned locations on a 24-bay course, converted the model to RKNN and deployed it on RK3588.
- Tracked a rooftop AprilTag in the downward camera and fed its offset from the image center back to the drone during landing.

## Vision-guided grasping with UR5 · 2025.04

I connected object detection to physical grasping on a UR5, filtering background points before computing the target grasp pose.

- Detected targets with YOLO-World, refined their masks with SAM and extracted point clouds from RealSense D455 depth data.
- Estimated poses with GraspNet, transformed them into the robot base frame, planned in MoveIt and executed via ROS.

## Paper classification with InternLM · 2025

I rebalanced a 26-discipline paper classification dataset, reducing the largest-to-smallest class ratio from about 169:1 to 4.5:1.

- Built bilingual instructions from arXiv metadata. Over- and undersampling kept each class between 10,000 and 45,000 examples.
- Fine-tuned InternLM2.5-1.8B on a single MetaX C500 with XTuner and 4-bit QLoRA, earning second prize in the InternLM paper classification contest.

## ResumeStudio · 2026

One extra line can push a résumé onto a second page. I built a local editor with live A4 previews, automatic fitting and watermark-free PDF export.

- Supports separate Chinese and English drafts, six templates, optional sections and Markdown import and export.
- Runs in the browser or as a portable Windows app. Drafts stay on the device. Auto-fit adjusts size and spacing without dropping content.

[GitHub · ResumeStudio](https://github.com/wenjiejiang0312/ResumeStudio) · [Try it](https://wenjiejiang0312.github.io/ResumeStudio/)
