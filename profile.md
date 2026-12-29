# 姜文杰

> 具身智能与机器人

- 邮箱：wenjiejiang01@163.com
- GitHub：wenjiejiang0312
- 主题色：#215be4
- 简历：resume-cn.pdf

## 项目经历

### SO-100 双臂遥操作与模仿学习

![两条机械臂协同抓取果实](static/assets/so100.svg)

- 分类：机器人
- 技术：LeRobot, ACT, Diffusion Policy
- 时间：2025.03

让两条机械臂从人工示范中学习抓取小型果实。独立搭建双主双从平台，采集 53 条示教轨迹，在真机上验证两种策略。

- 扩展 LeRobot 的双臂配置，分别标定左右机械臂，将关节和夹爪读数映射为 12 维状态与 12 维动作。
- 用两台 RealSense 相机同步记录操作过程，整理出 70,999 个时间步的示教数据，训练并部署 ACT 与 Diffusion Policy。

[GitHub](https://github.com/wenjiejiang0312/lerobot-so100-DualAcquisition)

### UR5 多模态数据采集

![相机、机械臂和夹爪的时序对齐示意](static/assets/embodiedur.svg)

- 分类：机器人
- 技术：Python, GELLO, LeRobot
- 时间：2025.07

相机、机械臂和夹爪以不同频率输出数据。我参与开发 EmbodiedUR，用两阶段时序对齐把图像和机器人状态配成训练样本。

- 以参考相机的时间戳匹配其他视角，再以入选图像的平均时间戳查找最近的关节和夹爪状态。
- 将控制和录制分到独立进程，用非阻塞队列分发数据，减少写盘对控制循环的干扰。支持 GELLO 遥操作和 LeRobot 数据导出。

[GitHub](https://github.com/wenjiejiang0312/EmbodiedUR)

### 智能车与无人机协同配送

![小车与无人机在货位间协同配送](static/assets/delivery.svg)

- 分类：机器人
- 技术：YOLO, RK3588, AprilTag
- 时间：2025

负责货位识别与无人机视觉定位。团队在全国大学生智能汽车竞赛决赛中完成两次配送，获全国一等奖。

- 面向赛场中的 24 个货位训练 YOLO 检测模型，识别指定货位的水果类别。将模型转为 RKNN 格式，部署到 RK3588。
- 通过下视相机识别车顶 AprilTag，计算标签中心与画面中心的偏差，持续为无人机回降提供位置反馈。

### UR5 机械臂视觉抓取

![视觉定位与抓取位姿估计](static/assets/grasp.svg)

- 分类：机器人
- 技术：GraspNet, ROS, MoveIt
- 时间：2025.04

从相机画面中找到指定物体，再让 UR5 抓取它。用分割掩膜去除背景干扰，将目标区域的深度信息转成三维抓取位姿。

- 用 YOLO-World 检测目标，再用 SAM 细化物体边界。结合 RealSense D455 深度信息提取目标点云。
- 通过 GraspNet 估计抓取位姿，转换到机械臂基坐标系后，使用 MoveIt 规划运动并通过 ROS 执行。

### InternLM 学术论文分类

![论文分类流程](static/assets/paper.svg)

- 分类：模型微调
- 技术：XTuner, 4-bit QLoRA, MetaX C500
- 时间：2025

为 26 个学科的论文做分类。针对样本分布不均的问题，把最大类与最小类的样本数之比从约 169∶1 降至 4.5∶1。

- 基于 arXiv 论文元数据构造中英文指令样本，用过采样和欠采样将各类样本数控制在 1 万到 4.5 万之间。
- 在单张沐曦 C500 上用 XTuner 和 4-bit QLoRA 微调 InternLM2.5-1.8B，获上海人工智能实验室「书生大模型」论文分类微调赛二等奖。

### ResumeStudio 简历工作台

![简历工作台编辑和预览界面](static/assets/resume.svg)

- 分类：开发工具
- 技术：JavaScript, Markdown, PDF
- 时间：2026

改简历时多写一行，整份简历就可能多出一页。我做了一个本地编辑器，可以预览 A4 分页、试调排版，并导出无水印 PDF。

- 支持中英文独立编辑、6 套模板、可选板块和 Markdown 导入导出。切换模板时保留简历内容。
- 提供网页和 Windows 便携版，编辑数据保存在本机。自动适配只调整字号和间距，内容放不下时保留分页。

[在线使用](https://wenjiejiang0312.github.io/ResumeStudio/) · [GitHub](https://github.com/wenjiejiang0312/ResumeStudio)

## 技术背景

- 专业：软件工程本科 · 2027 届
- 编程与工具：Python · C++ · Linux · Git
- 机器人开发：ROS · MoveIt · Gazebo · RViz · LeRobot
- 语言与认证：CET-4 · HCIA-Datacom
- 大模型实践：上海人工智能实验室 · 书生大模型实战营 [学习笔记](https://github.com/wenjiejiang0312/InternLM-openNotebook)

## 竞赛获奖

| 年份 | 竞赛 | 奖项 |
| --- | --- | --- |
| 2025 | 第 20 届全国大学生智能汽车竞赛 · 智慧配送创意组 | **全国一等奖** |
| 2024 | 睿抗机器人开发者大赛 · 平安城市赛项 | **全国一等奖** |
| 2024 | 第 19 届全国大学生智能汽车竞赛 · 智慧巡检组 | 全国二等奖 |
| 2024 | 第 7 届中国高校智能机器人创意大赛 | 全国三等奖 |
| 2024 | 睿抗机器人开发者大赛 | 江苏省一等奖 |
| 2025 | 第 20 届全国大学生智能汽车竞赛 | 区域赛二等奖 |
| 2024 | 第 19 届全国大学生智能汽车竞赛 | 区域赛二等奖 |
| 2024 | 第 7 届中国高校智能机器人创意大赛 | 江苏省二等奖 |
| 2025 | 上海人工智能实验室「书生大模型」论文分类微调赛 · 沐曦魔乐专场 | 二等奖 |

---

# Wenjie Jiang

> Embodied AI & Robotics

- CV: resume-en.pdf

## Projects

### SO-100 bimanual imitation learning

![Two arms picking a small fruit](static/assets/so100.svg)

- Category: Robotics
- Tags: LeRobot, ACT, Diffusion Policy
- Date: 2025.03

I built a two-leader, two-follower rig, collected 53 demonstrations and tested two policies for picking small fruit on real hardware.

- Extended LeRobot for independent arm calibration and mapped joints and grippers to 12-dimensional states and actions.
- Recorded two RealSense views across 70,999 time steps, then trained and deployed ACT and Diffusion Policy.

[GitHub](https://github.com/wenjiejiang0312/lerobot-so100-DualAcquisition)

### EmbodiedUR · UR5 data collection

![Time alignment for camera, arm and gripper data](static/assets/embodiedur.svg)

- Category: Robotics
- Tags: Python, GELLO, LeRobot
- Date: 2025.07

I helped build EmbodiedUR, pairing images with arm and gripper states from devices that report at different rates.

- Matched each view to a reference camera, then used the mean frame timestamp to find the nearest joint and gripper readings.
- Separated control and recording with non-blocking queues to isolate disk writes. Supported GELLO teleoperation and LeRobot export.

[GitHub](https://github.com/wenjiejiang0312/EmbodiedUR)

### Coordinated ground and aerial delivery

![Ground vehicle and drone working together on a delivery](static/assets/delivery.svg)

- Category: Robotics
- Tags: YOLO, RK3588, AprilTag
- Date: 2025

I worked on cargo recognition and drone localization. Our team completed both final-round deliveries and won a national first prize.

- Trained YOLO to identify fruit at assigned locations on a 24-bay course, converted the model to RKNN and deployed it on RK3588.
- Tracked a rooftop AprilTag in the downward camera and fed its offset from the image center back to the drone during landing.

### Vision-guided grasping with UR5

![Locating an object and planning a grasp](static/assets/grasp.svg)

- Category: Robotics
- Tags: GraspNet, ROS, MoveIt
- Date: 2025.04

I connected object detection to physical grasping on a UR5, filtering background points before computing the target grasp pose.

- Detected targets with YOLO-World, refined their masks with SAM and extracted point clouds from RealSense D455 depth data.
- Estimated poses with GraspNet, transformed them into the robot base frame, planned in MoveIt and executed via ROS.

### Paper classification with InternLM

![Pipeline for classifying papers](static/assets/paper.svg)

- Category: Fine-tuning
- Tags: XTuner, 4-bit QLoRA, MetaX C500
- Date: 2025

I rebalanced a 26-discipline paper classification dataset, reducing the largest-to-smallest class ratio from about 169:1 to 4.5:1.

- Built bilingual instructions from arXiv metadata. Over- and undersampling kept each class between 10,000 and 45,000 examples.
- Fine-tuned InternLM2.5-1.8B on a single MetaX C500 with XTuner and 4-bit QLoRA, earning second prize in the InternLM paper classification contest.

### ResumeStudio

![Resume editor with a live preview](static/assets/resume.svg)

- Category: Tools
- Tags: JavaScript, Markdown, PDF
- Date: 2026

One extra line can push a résumé onto a second page. I built a local editor with live A4 previews, automatic fitting and watermark-free PDF export.

- Supports separate Chinese and English drafts, six templates, optional sections and Markdown import and export.
- Runs in the browser or as a portable Windows app. Drafts stay on the device. Auto-fit adjusts size and spacing without dropping content.

[Try it](https://wenjiejiang0312.github.io/ResumeStudio/) · [GitHub](https://github.com/wenjiejiang0312/ResumeStudio)

## Background

- Degree: B.S. in Software Engineering · Class of 2027
- Programming & tools: Python · C++ · Linux · Git
- Robotics: ROS · MoveIt · Gazebo · RViz · LeRobot
- Qualifications: CET-4 · HCIA-Datacom
- LLM training: Shanghai AI Laboratory · InternLM Camp [Lab notes](https://github.com/wenjiejiang0312/InternLM-openNotebook)

## Awards

| Year | Competition | Award |
| --- | --- | --- |
| 2025 | 20th National Intelligent Car Competition · Smart Delivery | **National First Prize** |
| 2024 | RAICOM Robot Developer Competition · Safe City | **National First Prize** |
| 2024 | 19th National Intelligent Car Competition · Smart Inspection | National Second Prize |
| 2024 | 7th China University Intelligent Robot Creativity Competition | National Third Prize |
| 2024 | RAICOM Robot Developer Competition | Jiangsu First Prize |
| 2025 | 20th National Intelligent Car Competition | Regional Second Prize |
| 2024 | 19th National Intelligent Car Competition | Regional Second Prize |
| 2024 | 7th China University Intelligent Robot Creativity Competition | Jiangsu Second Prize |
| 2025 | Shanghai AI Laboratory · InternLM Paper Classification Contest | Second Prize |
