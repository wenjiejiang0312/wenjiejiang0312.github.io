// Public content only. Language pairs are [中文, English].
const portfolio = {
  name: ['姜文杰', 'Wenjie Jiang'],
  account: 'wenjiejiang0312',
  email: 'wenjiejiang01@163.com',
  focus: ['具身智能与机器人', 'Embodied AI & Robotics'],
  summary: [
    '我做机器人软件，喜欢把算法放到真实机械臂上验证。最近的项目围绕双臂遥操作、多模态数据采集和模仿学习展开。',
    'I build robotics software and test it on real hardware. My work spans bimanual teleoperation, multimodal data collection and imitation learning.'
  ],
  education: ['软件工程本科 · 2027 届', 'B.S. in Software Engineering · Class of 2027'],
  skills: [
    [['编程与工具','Programming & tools'], 'Python · C++ · Linux · Git'],
    [['机器人开发','Robotics'], 'ROS · MoveIt · Gazebo · RViz · LeRobot'],
    [['语言与认证','Qualifications'], 'CET-4 · HCIA-Datacom']
  ],
  projects: [
    {
      id:'so100', category:'robotics', date:'2025.03',
      name:['SO-100 双臂遥操作与模仿学习','SO-100 bimanual imitation learning'],
      repo:'lerobot-so100-DualAcquisition',
      tags:['LeRobot','ACT','Diffusion Policy'],
      intro:[
        '让两条机械臂从人工示范中学习抓取小型果实。独立搭建双主双从平台，采集 53 条示教轨迹，在真机上验证两种策略。',
        'I built a two-leader, two-follower rig, collected 53 demonstrations and tested two policies for picking small fruit on real hardware.'
      ],
      points:[
        ['扩展 LeRobot 的双臂配置，分别标定左右机械臂，将关节和夹爪读数映射为 12 维状态与 12 维动作。','Extended LeRobot for independent arm calibration and mapped joints and grippers to 12-dimensional states and actions.'],
        ['用两台 RealSense 相机同步记录操作过程，整理出 70,999 个时间步的示教数据，训练并部署 ACT 与 Diffusion Policy。','Recorded two RealSense views across 70,999 time steps, then trained and deployed ACT and Diffusion Policy.']
      ]
    },
    {
      id:'embodiedur', category:'robotics', date:'2025.07', repo:'EmbodiedUR',
      name:['UR5 多模态数据采集','EmbodiedUR · UR5 data collection'],
      tags:['Python','GELLO','LeRobot'],
      intro:[
        '相机、机械臂和夹爪以不同频率输出数据。我参与开发 EmbodiedUR，用两阶段时序对齐把图像和机器人状态配成训练样本。',
        'I helped build EmbodiedUR, pairing images with arm and gripper states from devices that report at different rates.'
      ],
      points:[
        ['以参考相机的时间戳匹配其他视角，再以入选图像的平均时间戳查找最近的关节和夹爪状态。','Matched each view to a reference camera, then used the mean frame timestamp to find the nearest joint and gripper readings.'],
        ['将控制和录制分到独立进程，用非阻塞队列分发数据，减少写盘对控制循环的干扰。支持 GELLO 遥操作和 LeRobot 数据导出。','Separated control and recording with non-blocking queues to isolate disk writes. Supported GELLO teleoperation and LeRobot export.']
      ]
    },
    {
      id:'delivery', category:'robotics', date:'2025',
      name:['智能车与无人机协同配送','Coordinated ground and aerial delivery'],
      tags:['YOLO','RK3588','AprilTag'],
      intro:[
        '负责货位识别与无人机视觉定位。团队在全国大学生智能汽车竞赛决赛中完成两次配送，获全国一等奖。',
        'I worked on cargo recognition and drone localization. Our team completed both final-round deliveries and won a national first prize.'
      ],
      points:[
        ['面向赛场中的 24 个货位训练 YOLO 检测模型，识别指定货位的水果类别。将模型转为 RKNN 格式，部署到 RK3588。','Trained YOLO to identify fruit at assigned locations on a 24-bay course, converted the model to RKNN and deployed it on RK3588.'],
        ['通过下视相机识别车顶 AprilTag，计算标签中心与画面中心的偏差，持续为无人机回降提供位置反馈。','Tracked a rooftop AprilTag in the downward camera and fed its offset from the image center back to the drone during landing.']
      ]
    },
    {
      id:'grasp', category:'robotics', date:'2025.04',
      name:['UR5 机械臂视觉抓取','Vision-guided grasping with UR5'],
      tags:['GraspNet','ROS','MoveIt'],
      intro:[
        '从相机画面中找到指定物体，再让 UR5 抓取它。用分割掩膜去除背景干扰，将目标区域的深度信息转成三维抓取位姿。',
        'I connected object detection to physical grasping on a UR5, filtering background points before computing the target grasp pose.'
      ],
      points:[
        ['用 YOLO-World 检测目标，再用 SAM 细化物体边界。结合 RealSense D455 深度信息提取目标点云。','Detected targets with YOLO-World, refined their masks with SAM and extracted point clouds from RealSense D455 depth data.'],
        ['通过 GraspNet 估计抓取位姿，转换到机械臂基坐标系后，使用 MoveIt 规划运动并通过 ROS 执行。','Estimated poses with GraspNet, transformed them into the robot base frame, planned in MoveIt and executed via ROS.']
      ]
    },
    {
      id:'paper', category:'ml', date:'2025',
      name:['InternLM 学术论文分类','Paper classification with InternLM'],
      tags:['XTuner','4-bit QLoRA','MetaX C500'],
      intro:[
        '为 26 个学科的论文做分类。针对样本分布不均的问题，把最大类与最小类的样本数之比从约 169∶1 降至 4.5∶1。',
        'I rebalanced a 26-discipline paper classification dataset, reducing the largest-to-smallest class ratio from about 169:1 to 4.5:1.'
      ],
      points:[
        ['基于 arXiv 论文元数据构造中英文指令样本，用过采样和欠采样将各类样本数控制在 1 万到 4.5 万之间。','Built bilingual instructions from arXiv metadata. Over- and undersampling kept each class between 10,000 and 45,000 examples.'],
        ['在单张沐曦 C500 上用 XTuner 和 4-bit QLoRA 微调 InternLM2.5-1.8B，获上海人工智能实验室「书生大模型」论文分类微调赛二等奖。','Fine-tuned InternLM2.5-1.8B on a single MetaX C500 with XTuner and 4-bit QLoRA, earning second prize in the InternLM paper classification contest.']
      ]
    },
    {
      id:'resume', category:'tools',date:'2026',repo:'ResumeStudio',
      site:'https://wenjiejiang0312.github.io/ResumeStudio/',
      name:['ResumeStudio 简历工作台','ResumeStudio'],
      tags:['JavaScript','Markdown','PDF'],
      intro:[
        '改简历时多写一行，整份简历就可能多出一页。我做了一个本地编辑器，可以预览 A4 分页、试调排版，并导出无水印 PDF。',
        'One extra line can push a résumé onto a second page. I built a local editor with live A4 previews, automatic fitting and watermark-free PDF export.'
      ],
      points:[
        ['支持中英文独立编辑、6 套模板、可选板块和 Markdown 导入导出。切换模板时保留简历内容。','Supports separate Chinese and English drafts, six templates, optional sections and Markdown import and export.'],
        ['提供网页和 Windows 便携版，编辑数据保存在本机。自动适配只调整字号和间距，内容放不下时保留分页。','Runs in the browser or as a portable Windows app. Drafts stay on the device. Auto-fit adjusts size and spacing without dropping content.']
      ]
    }
  ],
  awards:[
    ['2025',['第 20 届全国大学生智能汽车竞赛 · 智慧配送创意组','20th National Intelligent Car Competition · Smart Delivery'],['全国一等奖','National First Prize']],
    ['2024',['睿抗机器人开发者大赛 · 平安城市赛项','RAICOM Robot Developer Competition · Safe City'],['全国一等奖','National First Prize']],
    ['2024',['第 19 届全国大学生智能汽车竞赛 · 智慧巡检组','19th National Intelligent Car Competition · Smart Inspection'],['全国二等奖','National Second Prize']],
    ['2024',['第 7 届中国高校智能机器人创意大赛','7th China University Intelligent Robot Creativity Competition'],['全国三等奖','National Third Prize']],
    ['2024',['睿抗机器人开发者大赛','RAICOM Robot Developer Competition'],['江苏省一等奖','Jiangsu First Prize']],
    ['2025',['第 20 届全国大学生智能汽车竞赛','20th National Intelligent Car Competition'],['区域赛二等奖','Regional Second Prize']],
    ['2024',['第 19 届全国大学生智能汽车竞赛','19th National Intelligent Car Competition'],['区域赛二等奖','Regional Second Prize']],
    ['2024',['第 7 届中国高校智能机器人创意大赛','7th China University Intelligent Robot Creativity Competition'],['江苏省二等奖','Jiangsu Second Prize']],
    ['2025',['上海人工智能实验室「书生大模型」论文分类微调赛 · 沐曦魔乐专场','Shanghai AI Laboratory · InternLM Paper Classification Contest'],['二等奖','Second Prize']]
  ],
  notebook: 'InternLM-openNotebook'
};
