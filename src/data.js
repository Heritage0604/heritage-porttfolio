// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Heritage Adegbite",
  role: "Embedded Systems & Edge AI Engineer",
  location: "Ronneby, Sweden",
  email: "adegbiteheritage6@gmail.com",
  phone: "+46 76 945 54 74",
  linkedin: "https://www.linkedin.com/in/heritage-adegbite/",
  github: "https://github.com/Heritage0604",
  cv: import.meta.env.BASE_URL + "Heritage_Adegbite_CV.pdf",
  tagline: "Firmware that sees, decides and flies.",
  intro: [
    "I build real-time firmware on STM32, ESP32 and FreeRTOS, put computer-vision models on microcontrollers and NVIDIA Jetson boards, and implement published machine-learning research from scratch to learn how it works.",
    "I'm studying for an MSc in Machine Learning, Sensors and Systems at BTH in Sweden, after finishing my B.Eng. as the best graduating student in Electrical Engineering at Bowen University.",
  ],
  summary:
    "Electrical and electronics engineer, top of my department, now studying for an MSc in Machine Learning, Sensors and Systems at BTH. I write real-time firmware on ESP32 and FreeRTOS, deploy computer-vision models on microcontrollers and NVIDIA Jetson, and have hands-on avionics maintenance experience.",
  seeking:
    "I'm most at home where hardware meets intelligence: embedded systems, robotics, avionics and autonomous systems. Outside of building, I enjoy teaching and mentoring others in computer vision and electronics.",
};

export const featured = {
  title: "ESP32 fire-detection drone",
  kicker: "B.Eng. thesis",
  description:
    "A low-cost drone that spots fires on board and reports them in real time. I designed a custom ESP32 flight controller on FreeRTOS and squeezed a TinyML fire classifier into a microcontroller that's also flying the aircraft.",
  specs: [
    { value: "200 Hz", label: "control loop" },
    { value: "<5 ms", label: "jitter under concurrent tasks" },
    { value: "38 KB", label: "flash for the classifier" },
    { value: "18 ms", label: "inference time" },
  ],
  footnote: "F1 score of 0.94 in simulation, using 12 KB of RAM.",
  stack: ["ESP32", "FreeRTOS", "TinyML", "C/C++"],
  link: "https://github.com/Heritage0604/Esp32-Flight-Controller",
};

export const projects = [
  {
    title: "Vehicle access and license-plate recognition",
    note: "Team project",
    description:
      "An edge pipeline that detects plates with YOLOv8, reads them with OCR and logs every entry and exit to a PostgreSQL dashboard. I quantized the detector and converted it to TensorRT for real-time inference on the device.",
    stack: ["Jetson Orin Nano", "YOLOv8", "TensorRT", "PostgreSQL"],
    link: "https://github.com/Heritage0604/Automatic-License-Plate-Recognition-ALPR-System-Built-with-Yolo",
    size: "wide",
    tone: "blue",
  },
  {
    title: "Face-recognition security system",
    description:
      "Motion and distance sensors wake an ESP32-CAM, which recognises faces on the device and sends email alerts.",
    metric: { value: "97.8%", label: "recognition accuracy" },
    stack: ["ESP32-CAM", "Edge Impulse", "FOMO MobileNet"],
    link: "https://github.com/Heritage0604/Edge-AI-with-ESP_32_CAMERA",
    tone: "green",
  },
  {
    title: "Wi-Fi robotic car",
    description:
      "Non-blocking task design with live web telemetry, and PID tuning for directional stability and responsive steering.",
    stack: ["ESP32", "PID", "WebSockets"],
    link: "https://github.com/Heritage0604/ESP32_CAR",
    tone: "orange",
  },
  {
    title: "VisionGuard AI",
    description:
      "Monitors whether people on site are wearing the right protective equipment, using YOLO object detection.",
    stack: ["YOLO", "OpenCV", "Python"],
    link: "https://github.com/Heritage0604/Personal-Protective-Equipment-PPE-Detection-and-Safety-Monitoring-System",
    tone: "purple",
  },
  {
    title: "Waste classification and bin monitoring",
    description:
      "Sorts waste by image and tracks how full each bin is, running on NVIDIA Jetson.",
    stack: ["Jetson", "MobileNet", "TensorFlow"],
    link: "https://github.com/Heritage0604/Waste_Classification-using-MobileNet",
    tone: "teal",
  },
];

export const experience = [
  {
    role: "AI and Computer Vision Educator",
    org: "Techlytics Institute of Technology",
    place: "Lagos, Nigeria",
    date: "Apr 2026 – Sep 2026",
    points: [
      "Taught machine learning and computer vision through hands-on labs in object detection, data annotation and model deployment.",
      "Mentored students as they built and deployed their own vision projects, and designed and graded project-based assessments.",
    ],
  },
  {
    role: "Avionics Engineering Intern",
    org: "Aero Contractors",
    place: "Lagos, Nigeria",
    date: "Mar 2024 – Aug 2024",
    points: [
      "Bench-tested and troubleshot communication, navigation and electrical avionics systems across several aircraft types.",
      "Co-developed a post-maintenance verification checklist with senior engineers for testing after service.",
      "Recorded test data and maintenance logs in line with regulated aviation and certification procedures.",
    ],
  },
];

export const education = [
  {
    degree: "MSc, Machine Learning, Sensors and Systems",
    school: "Blekinge Institute of Technology (BTH), Karlskrona",
    date: "Sep 2026 – Jun 2028 (expected)",
  },
  {
    degree: "B.Eng., Electrical and Electronics Engineering",
    school: "Bowen University, Nigeria",
    date: "Nov 2020 – Nov 2025",
    detail:
      "GPA 4.78 / 5.00, Best Graduating Student in the Department of Electrical Engineering. Thesis on a low-cost fire-detection drone using TinyML.",
  },
];

export const skills = [
  { group: "Embedded", items: ["C/C++", "Python", "STM32", "ESP32", "Raspberry Pi", "NVIDIA Jetson", "Arduino", "FreeRTOS (queues, semaphores, ISR-safe design)", "I²C", "SPI", "UART", "CAN"] },
  { group: "Hardware", items: ["PCB design in KiCad", "Sensor interfacing", "Oscilloscope and logic analyzer", "Datasheet-driven bring-up"] },
  { group: "Robotics", items: ["PID control", "IMU and camera sensor fusion", "ROS", "MATLAB"] },
  { group: "Edge AI", items: ["PyTorch", "Vision transformers", "Contrastive learning", "Knowledge distillation", "TensorFlow Lite Micro", "Edge Impulse", "YOLOv8", "OpenCV", "TensorRT", "Quantization", "Roboflow"] },
  { group: "Tools", items: ["PlatformIO", "Git", "Linux", "VS Code", "SQL / PostgreSQL (Supabase)"] },
  { group: "Languages", items: ["English (fluent)", "Swedish (beginner, currently studying)"] },
];

export const recognition = [
  { title: "2nd Place, Campor × BUILD Hackathon", detail: "Saab × Marine Technology Center challenge, Karlskrona, 2026" },
  { title: "Best Graduating Student", detail: "Department of Electrical Engineering, Bowen University, 2025" },
  { title: "Winner, Bowen University Pitch Competition", detail: "2023" },
  { title: "Academic tutor", detail: "Control Systems and Digital Electronics, 2020 – 2025" },
  { title: "Course representative", detail: "For a class of 40+ students, and hall representative" },
];

// Newest first. Add a line here whenever something new happens.
export const milestones = [
  { date: "Sep 2026", text: "Started my MSc in Machine Learning, Sensors and Systems at Blekinge Institute of Technology (BTH), Sweden." },
  { date: "Apr 2026", text: "Joined Techlytics Institute of Technology as an AI and Computer Vision Educator." },
  { date: "Nov 2025", text: "Graduated with a B.Eng. in Electrical and Electronics Engineering from Bowen University as Best Graduating Student in the department, with a GPA of 4.78 / 5.00." },
  { date: "2025", text: "Completed my thesis: an ESP32 fire-detection drone that runs a TinyML classifier on board." },
  { date: "Mar 2024", text: "Started an avionics engineering internship at Aero Contractors in Lagos." },
  { date: "2023", text: "Won the Bowen University Pitch Competition." },
];

// Machine-learning papers re-implemented from scratch.
export const research = [
  {
    title: "DeiT: knowledge distillation in vision transformers",
    paper: {
      title: "Training data-efficient image transformers & distillation through attention",
      authors: "Hugo Touvron, Matthieu Cord, Matthijs Douze, Francisco Massa, Alexandre Sablayrolles and Hervé Jégou",
      org: "Facebook AI and Sorbonne University",
      venue: "ICML 2021",
      url: "https://arxiv.org/abs/2012.12877",
    },
    description:
      "DeiT showed that a vision transformer can learn more efficiently by copying a stronger teacher model through a dedicated distillation token. I wrote my own simplified version from scratch to understand how that works.",
    differs:
      "Mine is a small educational version, not a reproduction: it trains on MNIST with a ResNet50 teacher and uses soft distillation only, while the paper uses ImageNet and also studies hard-label distillation.",
    built: [
      "Patch embeddings, a learnable class token, a learnable distillation token and positional embeddings, feeding transformer encoder layers.",
      "Fine-tuned an ImageNet-pretrained ResNet50 on MNIST as the teacher, then trained the student with soft distillation (KL divergence with temperature scaling).",
      "Two heads trained together: (1 − α) × classification loss + α × distillation loss. At inference the student runs alone, without the teacher.",
    ],
    stack: ["PyTorch", "Torchvision", "ResNet50", "MNIST"],
    link: "https://github.com/Heritage0604/deit-distillation-from-scratch",
    visual: "deit",
  },
  {
    title: "NanoVLM: a mini vision-language model",
    paper: {
      title: "Learning Transferable Visual Models From Natural Language Supervision (CLIP)",
      authors: "Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, Gretchen Krueger and Ilya Sutskever",
      org: "OpenAI",
      venue: "ICML 2021",
      url: "https://arxiv.org/abs/2103.00020",
    },
    description:
      "CLIP showed that a model can learn to connect images and text by training both to land in one shared space. I wrote a tiny CLIP-style model from scratch to understand that idea.",
    differs:
      "Mine is a small educational version, not a reproduction of CLIP: it uses a simple CNN, a tiny text encoder and a synthetic shapes dataset instead of hundreds of millions of real image–text pairs.",
    built: [
      "A CNN image encoder and an attention-based text encoder, each projecting into the same normalised embedding space.",
      "Trained both together with a symmetric contrastive loss that pulls matching image–caption pairs together and pushes mismatches apart.",
      "A synthetic dataset of 9 colours, 3 shapes and 9 positions, with captions like “red square top-left”. Embeddings visualised in 3D with PCA.",
    ],
    stack: ["PyTorch", "NumPy", "Matplotlib", "PIL"],
    link: "https://github.com/Heritage0604/nano-vlm-from-scratch",
    visual: "nanovlm",
    // Real numbers from the training run in the notebook.
    curve: {
      train: [2.451, 2.0119, 1.2958, 0.7009, 0.5528, 0.4426, 0.3062, 0.35, 0.3309, 0.2733],
      val: [2.3375, 1.9695, 1.0647, 0.4771, 0.3971, 0.3401, 0.2919, 0.3051, 0.2452, 0.1092],
    },
    matches: [
      { caption: "blue triangle right", score: 0.849 },
      { caption: "blue triangle left", score: 0.818 },
      { caption: "yellow circle bottom-left", score: 0.717 },
    ],
    note: "Validation loss fell from 2.34 to 0.11. Every sample image checked retrieved its own caption as the closest match; the bars show cosine similarity.",
  },
];
