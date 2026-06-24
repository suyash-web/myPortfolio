export const profile = {
  name: "Suyash Dhir",
  role: "Robotics Engineer - Perception, Planning & Actuation",
  tagline: "Full-stack autonomy: perception, planning, and real hardware engineered end to end.",
  location: "Tempe, AZ",
  email: "suyashdhir.us@gmail.com",
  phone: "+1 (480) 329-4196",
  linkedin: "https://www.linkedin.com/in/suyash-dhir-a78296137",
  github: "https://github.com/suyash-web",
  resumeHref: "/Suyash_Dhir_Resume.pdf",
};

export type Stage = "perception" | "planning" | "actuation";

export const stages: { id: Stage; label: string; color: string; description: string }[] = [
  {
    id: "perception",
    label: "Perception",
    color: "#8B7CFF",
    description:
      "Turning raw sensor data like images, depth, point clouds into a usable understanding of a scene: 3D reconstruction, open-vocabulary semantics, SLAM front-ends.",
  },
  {
    id: "planning",
    label: "Planning",
    color: "#4CC9F0",
    description:
      "Deciding what to do with that understanding: navigation, motion planning, task coordination, reinforcement-learning policies.",
  },
  {
    id: "actuation",
    label: "Actuation",
    color: "#FF8C5A",
    description:
      "Closing the loop on real hardware: motor control, embedded firmware, sensor fusion, and the unglamorous work of making it run outside simulation.",
  },
];

export const stats = [
  { label: "GPA", value: "4.00", unit: "/ 4.00" },
  { label: "Production Eng.", value: "2", unit: "years, pre-MS" },
  { label: "Resume Projects", value: "5", unit: "shipped" },
  { label: "Pipeline Stages", value: "3", unit: "perception → planning → actuation" },
];

export type Project = {
  id: string;
  title: string;
  tagline: string;
  stages: Stage[];
  problem: string;
  solution: string;
  stack: string[];
  results?: string[];
  github?: string;
  images?: string[];
  videos?: string[];
  placeholderAssets: boolean;
};

export const projects: Project[] = [
  {
    id: "semantic-fetch-robot",
    title: "Semantic Fetch Robot",
    tagline: "Full-stack mobile manipulation pipeline in ROS 2 Jazzy including navigation, arm control, and sensor simulation",
    stages: ["perception", "planning", "actuation"],
    problem:
      "A mobile robot needs to interpret a natural-language object request, navigate a pre-mapped warehouse, and retrieve the target with a mounted arm all without hard-coded routes or hand-tuned perception. The challenge is integrating SLAM-based localization, Nav2 planning, custom arm kinematics, and realistic sensor noise into a single coherent pipeline.",
    solution:
      "Built a full ROS 2 Jazzy pipeline on bcr_bot with a custom 3-DOF xacro arm (abandoned OpenMANIPULATOR-X after an ABI mismatch on aarch64 made ros2_control unusable; redesigned to use Gazebo's native joint-position controller instead). Implemented SLAM Toolbox for mapping, AMCL + static TF workaround for localization, Nav2 with MPPI controller for navigation, and a 6-state fetch coordinator (IDLE → ARM_HOME → NAV_OBJECT → GRASP → NAV_HOME → DELIVER) sequencing arm and navigation actions. Built a custom Noise Injector node adding calibrated Gaussian noise to LiDAR (σ=0.02 m) and odometry (σ=0.005 m) to replicate RPLIDAR A1 + wheel-slip characteristics in simulation. Role: Simulation, Navigation & Manipulation Lead responsible for Gazebo environment setup, SLAM mapping, Nav2 bringup and debugging, combined URDF composition, arm pose calibration, all custom nodes (arm_controller.py, fetch_coordinator.py, navigate_to_goal.py), launch files, and all trial runs.",
    stack: ["ROS 2 Jazzy", "Python", "Nav2 (MPPI)", "SLAM Toolbox", "AMCL", "Gazebo Harmonic", "bcr_bot", "Custom 3-DOF URDF"],
    results: [
      "Autonomous navigation verified in isolation: 8/10 trials successful reaching open-corridor goals (24-133 s per run).",
      "Arm sequence verified standalone: 5/5 trials, all four poses (home, pregrasp, grasp, carry) executing correctly in Gazebo.",
      "Integrated pipeline: 0/10 trials reached the object. Root cause identified and documented. Costmap inflation from arm geometry (robot_radius=0.5 m) blocked approach corridors narrower than 1.0 m, a known Nav2 footprint configuration issue with a clear solution path (polygon footprint + arm-aware swept volume).",
      "Noise injector verified at 30 Hz, confirming 0.01-0.04 m per-reading deviation consistent with target noise parameters.",
    ],
    github: "https://github.com/suyash-asu/semantic_fetch_robot",
    placeholderAssets: false,
  },
  {
    id: "gaussian-splatting",
    title: "Geometry-Guided Sparse-View 3D Gaussian Splatting",
    tagline: "Depth-lifted initialization for 3DGS reconstruction from 3-6 images instead of 100+",
    stages: ["perception"],
    problem:
      "Standard 3D Gaussian Splatting requires 100+ images for high-quality reconstruction. With 3-6 images, COLMAP's Structure-from-Motion produces too few reliable 3D points; Gaussians degenerate into needle-like artifacts and render no acceptable output. This is the core bottleneck for robotics and AR use cases where dense captures are impossible.",
    solution:
      "Built a depth-lifted initialization pipeline in PyTorch that replaces the sparse SfM point cloud with a dense, COLMAP-anchored back-projection. MiDaS DPT-Large produces a dense relative depth map per image; per-image least-squares alignment to COLMAP anchor points (3,000–6,000 per image) converts relative depths to metric coordinates (scale factors varied 7.97×–40.02× across views, confirming a single global scale would be insufficient). Back-projected points are merged into a dense PLY file and passed to vanilla 3DGS with no changes to the training loop, only initialization changes. Preprocessing adds ~3 minutes overhead to a 30-minute training run. Conducted on NVIDIA A100-SXM4-80GB via SLURM on ASU Sol supercomputer. Also ran LangSplat (OpenCLIP ViT-B-16 + SAM-guided features) on top of both conditions to test whether better geometry improves open-vocabulary semantic localization. Team project: Aadya Bubber, Divyaraj Nakum, Gerald Bowers, Suyash Dhir (ASU).",
    stack: ["PyTorch", "MiDaS DPT-Large", "COLMAP", "OpenCLIP / DINO", "LangSplat", "SLURM", "A100 GPU"],
    results: [
      "6 views: +2.03 dB PSNR (9.54→11.57), SSIM more than doubles (0.147→0.313), LPIPS drops 0.135 (0.678→0.543) vs. vanilla 3DGS baseline.",
      "Generalizes to a second scene (Train, Tanks & Temples): +1.17 dB PSNR at 6 views; our 6-view result nearly matches vanilla 3DGS at 12 views.",
      "12 views: method degrades performance (15.56→12.65 dB). Depth cloud over-crowds initialization when COLMAP already provides reliable geometry. Operating envelope clearly defined: beneficial at 6 views, neutral at 3, counterproductive at ≥12.",
      "LangSplat semantic hypothesis: null result. Entropy differences <0.05 nats across all 5 text queries at 6 views. Language field is underconstrained at this view count regardless of initialization quality. Documented rather than omitted.",
    ],
    github: "https://github.com/suyash-asu/sparse-lang-3dgs",
    placeholderAssets: false,
  },
  {
    id: "snakebot",
    title: "SnakeBot: Leader-Follower Autonomous Robot System",
    tagline: "Two-robot proximity-aware following on real hardware",
    stages: ["perception", "planning", "actuation"],
    problem:
      "A follower robot needs to track a leader robot at a consistent distance using only onboard, low-cost sensing and react to turns in real time, on actual hardware rather than in simulation.",
    solution:
      "Built a two-robot system on Raspberry Pi 5 with L298N motor drivers and three VL53L0X time-of-flight sensors per robot for proximity-aware gap regulation. Trained a PPO policy (Stable-Baselines3, 150k timesteps) in a custom Gymnasium environment with a 7-dim observation space: three simulated ToF ray-cast readings (±25°, 0°), relative distance and bearing to leader, yaw rate hint, and previous action reward-shaped for distance tracking (target 0.5m in sim), bearing alignment, smoothness, and obstacle avoidance. Deployed via RPi.GPIO BCM mode with independent PWM duty-cycle control per wheel through the L298N H-bridge. Three VL53L0X sensors share the I2C bus with XSHUT-based address arbitration; MPU6050 gyroscope data used for turn-state classification as additional RL state features.",
    stack: ["Raspberry Pi 5", "Python", "PPO (Stable-Baselines3)", "Gymnasium", "L298N", "VL53L0X ToF", "MPU6050", "RPi.GPIO", "I2C"],
    results: ["~10cm leader-follower gap regulation on physical hardware with differential-drive actuation."],
    images: ["/projects/snakebot/hardware1.jpg", "/projects/snakebot/hardware2.jpg"],
    videos: ["/projects/snakebot/demo.mp4"],
    github: "https://github.com/Eggsrael/Snakebot",
    placeholderAssets: false,
  },
  {
    id: "website-analyzer",
    title: "Website Analyzer & AWS Pipeline",
    tagline: "Serverless performance reporting and incident analytics",
    stages: ["planning"],
    problem:
      "Clients needed recurring, automated website performance reports without manual data pulls across multiple third-party tools.",
    solution:
      "Integrated GTmetrix, PageSpeed, and Pingdom APIs into a single reporting pipeline, deployed serverless on AWS Lambda with Docker, and auto-generated Word reports for clients. Extended the same pipeline to ingest airline incident data, produce Matplotlib analytics, and push outputs to S3 for dashboard integration.",
    stack: ["AWS Lambda", "Docker", "Python", "Matplotlib", "S3"],
    github: undefined,
    placeholderAssets: false,
  },
  {
    id: "telegram-news-bot",
    title: "Telegram News Bot",
    tagline: "Personalized news delivery with webhook-driven preferences",
    stages: ["planning"],
    problem:
      "Deliver personalized news to users in real time without polling, and let each user manage their own topic preferences.",
    solution:
      "Built and deployed a Telegram bot using a webhook-driven architecture and a SQL backend for real-time user preference management via the Telegram API.",
    stack: ["Python", "Telegram API", "SQL", "Webhooks"],
    github: "https://github.com/suyash-web/newsNetTelegramBot",
    placeholderAssets: false,
  },
];

export type TimelineEntry = {
  id: string;
  kind: "education" | "experience";
  org: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
};

export const timeline: TimelineEntry[] = [
  {
    id: "asu",
    kind: "education",
    org: "Arizona State University",
    role: "MS, Robotics and Autonomous Systems (AI)",
    period: "Jan 2025 - Dec 2026",
    location: "Tempe, AZ",
    bullets: ["GPA: 4.00 / 4.00"],
  },
  {
    id: "propero-swe",
    kind: "experience",
    org: "Propero Consulting",
    role: "Software Engineer",
    period: "Jul 2022 - Sep 2024",
    location: "Remote",
    bullets: [
      "Developed and deployed Python-based RPA workflows using Robocorp, integrated with AWS (Lambda, Docker), reducing downtime by 20%.",
      "Led SQL-driven performance analysis and documentation across cross-functional teams; collaborated with front-end engineers on React interfaces.",
      "Documented process improvements and created technical guides to support cross-functional training.",
    ],
  },
  {
    id: "propero-intern",
    kind: "experience",
    org: "Propero Consulting",
    role: "Software Developer Intern",
    period: "Oct 2021 - Jun 2022",
    location: "Remote",
    bullets: [
      "Built backend automation scripts in Golang and Python; implemented modular code with logging and exception handling for REST API testing.",
    ],
  },
  {
    id: "uec",
    kind: "education",
    org: "Ujjain Engineering College",
    role: "BTech, Electronics and Communication Engineering (Hons.)",
    period: "Aug 2017 - May 2022",
    location: "Ujjain, India",
    bullets: ["GPA: 7.62 / 10.00"],
  },
];

export const skillGroups: { stage: Stage; items: string[] }[] = [
  {
    stage: "perception",
    items: [
      "PyTorch", "TensorFlow", "OpenCV (CV)", "3D Gaussian Splatting", "CLIP / DINO",
      "Open-Vocabulary Models", "VLMs", "CNN", "GNN", "SLAM", "LiDAR",
    ],
  },
  {
    stage: "planning",
    items: [
      "ROS 2", "Nav2", "MoveIt 2", "Reinforcement Learning", "Transformers",
      "VLAs", "Mobile Manipulation", "Gazebo", "Isaac Sim", "PyBullet", "MuJoCo",
    ],
  },
  {
    stage: "actuation",
    items: [
      "Raspberry Pi", "Arduino", "STM32", "I2C / SPI / UART", "PWM Motor Control",
      "ToF Sensors", "IMU", "URDF",
    ],
  },
];

export const infraSkills = [
  "Python", "C++", "MATLAB", "JavaScript", "AWS (Lambda, S3, EC2)", "Azure",
  "Docker", "Kubernetes", "SLURM", "Git", "Linux", "MCP Servers",
];
