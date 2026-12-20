// Bilingual portfolio
const contact = {email:'wenjiejiang01@163.com', github:'github.com/wenjiejiang0312', web:'wenjiejiang0312.github.io'};
const certificates = [];
const profiles = {
 cn:{
  info:{...contact,name:'姜文杰',role:'具身智能与机器人',summary:'专注于机械臂视觉抓取与模仿学习。独立搭建双主双从遥操作平台，用示教数据训练双臂操作策略。在智能车与机器人竞赛中负责视觉算法与运动控制，获两项全国一等奖。'},
  education:[['','软件工程 · 本科在读','2023.09 至今，预计 2027 年毕业']],
  skills:[['编程与工具','Python、C++、Git、Linux（Ubuntu）'],['机器人控制','ROS、MoveIt、Gazebo、RViz、运动规划、PID 控制']],
  awards:[
   ['2025','第 20 届全国大学生智能汽车竞赛（智慧配送创意组）','全国一等奖'],
   ['2024','睿抗机器人开发者大赛（RAICOM 平安城市赛项）','全国一等奖'],
   ['2024','第 19 届全国大学生智能汽车竞赛（智慧巡检组）','全国二等奖'],
   ['2024','第 7 届中国高校智能机器人创意大赛','全国三等奖'],
   ['2024','睿抗机器人开发者大赛（RAICOM）','江苏省一等奖'],
   ['2025','第 20 届全国大学生智能汽车竞赛','区域赛二等奖'],
   ['2024','第 19 届全国大学生智能汽车竞赛','区域赛二等奖'],
   ['2024','第 7 届中国高校智能机器人创意大赛','江苏省二等奖'],
   ['2025','上海人工智能实验室「书生大模型」论文分类微调赛（沐曦魔乐专场）','二等奖']
  ],
  credentials:[['技能证书','华为 HCIA-Datacom 认证 · 大学英语四级（CET-4）'],['技术培训','上海人工智能实验室「书生大模型实战营」结业，完成大模型本地部署与 XTuner 微调。']],
  projects:[
   ['UR5 机械臂视觉抓取系统','2025.04',`使用 YOLO-World 检测目标物体，通过 SAM 分割目标区域，提取物体轮廓与位置。
通过 RealSense D455 采集深度图与点云，使用 GraspNet 估计目标物体的抓取位姿。
将抓取位姿传给 MoveIt 规划运动轨迹，通过 ROS 控制 UR5 执行抓取，完成闭环控制。`],
   ['基于 LeRobot 的双臂遥操作与模仿学习系统','2025.03',`独立选购硬件并搭建两套主从机械臂，扩展 LeRobot，通过 ROS 实现双臂实时控制与状态反馈。
开发示教数据采集与回放模块，记录操作者的双臂动作，构建模仿学习训练数据集。
复现 ACT 和 Diffusion Policy，使用双臂示教数据训练策略，并将训练好的策略部署到机械臂上。`],
   ['竞赛机器人视觉与运动控制','2024 至 2025 年',`在智能汽车竞赛中设计巡检与配送任务的视觉算法，开发智能车与无人机之间的图像传输模块。
在睿抗「平安城市」赛项中负责整车 ROS 控制、目标检测模型部署与调优，以及机械臂运动规划。
在中国高校智能机器人创意大赛中，负责机器人 PID 控制与视觉图像处理。`]
  ]
 },
 en:{
  info:{...contact,name:'Wenjie Jiang',role:'Embodied AI & Robotics',summary:'I build systems for robotic grasping and imitation learning. I trained bimanual policies on demonstrations from a teleoperation rig I built. My work on vision and motion control helped my teams win two national first prizes.'},
  education:[['','B.E. in Software Engineering','Sep 2023 – 2027 (expected)']],
  skills:[['Programming & tools','Python, C++, Git, Linux (Ubuntu)'],['Robotics','ROS, MoveIt, Gazebo, RViz, motion planning, PID control']],
  awards:[
   ['2025','20th National College Student Intelligent Car Competition · Smart Delivery','National First Prize'],
   ['2024','RAICOM Robot Developer Competition · Safe City','National First Prize'],
   ['2024','19th National College Student Intelligent Car Competition · Smart Inspection','National Second Prize'],
   ['2024','7th China University Intelligent Robot Creativity Competition','National Third Prize'],
   ['2024','RAICOM Robot Developer Competition','Jiangsu First Prize'],
   ['2025','20th National College Student Intelligent Car Competition','Regional Second Prize'],
   ['2024','19th National College Student Intelligent Car Competition','Regional Second Prize'],
   ['2024','7th China University Intelligent Robot Creativity Competition','Jiangsu Second Prize'],
   ['2025','Shanghai AI Laboratory · InternLM Paper Classification Fine-Tuning Contest','Second Prize']
  ],
  credentials:[['Certifications','Huawei HCIA-Datacom · College English Test Band 4 (CET-4)'],['Training','InternLM Camp, Shanghai AI Laboratory · Deployment and XTuner fine-tuning.']],
  projects:[
   ['Vision-guided grasping with a UR5 arm','Apr 2025',`Detected objects with YOLO-World and segmented them with SAM to locate each target.
Captured depth images and point clouds with a RealSense D455 and estimated grasp poses with GraspNet.
Planned trajectories in MoveIt and controlled the UR5 via ROS to perform closed-loop grasping.`],
   ['Bimanual teleoperation and imitation learning with LeRobot','Mar 2025',`Built two leader–follower arm pairs and extended LeRobot for real-time control and feedback in ROS.
Built tools to record and replay demonstrations and compiled a dataset of bimanual actions.
Trained ACT and Diffusion Policy on demonstrations and deployed both policies on the arms.`],
   ['Vision and motion control for competition robots','2024–2025',`Developed vision algorithms for inspection and delivery and linked a drone camera to a ground vehicle.
Implemented vehicle control in ROS, tuned detectors and planned arm motions for RAICOM.
Implemented PID control and image processing for a competition robot.`]
  ]
 }
};
