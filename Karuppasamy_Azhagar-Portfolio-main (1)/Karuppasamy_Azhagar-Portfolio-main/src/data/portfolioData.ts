/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  THE ONLY FILE YOU NEED TO EDIT FOR TEXT CONTENT             ║
 * ║  (images live in /public – see README.md)                    ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'Karuppasamy Azhagar',
  pageTitle: 'Karuppasamy Azhagar | Embedded Systems & IoT',
  role: 'ECE Student · Embedded Systems & IoT',
  email: 'kalaiyarasiazhagar@gmail.com',
  // digits only, with country code, no + or spaces (e.g. 919876543210)
  phone: '919994436219',
  whatsappMessage: 'Hi, I visited your portfolio and would like to get in touch.',
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'EMBEDDED SYSTEMS • IOT & ROBOTICS',
  headline: 'KARUPPASAMY AZHAGAR',
  roles: ['ECE STUDENT', 'EMBEDDED SYSTEMS & IoT'] as [string, string],
  tagline: 'I develop embedded prototypes by bringing microcontroller firmware, electronic hardware and connected interfaces together.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'Get In Touch',
  image: '/assets/hero-red-bg.jpg',
  imageAlt: 'Portrait of Karuppasamy',
  imagePosition: '69% 14%',
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'THE ENGINEER WHO TURNS CODE INTO CONNECTED DEVICES',
  redWords: ['CODE', 'CONNECTED'],
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'ELECTRONICS & COMMUNICATION ENGINEERING · EMBEDDED SYSTEMS · IoT',
  portrait: 'https://avatars.githubusercontent.com/u/252640415?v=4',
  portraitAlt: 'Karuppasamy Azhagar GitHub profile photo',
  portraitCaption: 'ECE Student · Embedded Systems & IoT',
  paragraphs: [
    'I am a second-year B.E. Electronics and Communication Engineering student at P.A. College of Engineering and Technology, focused on embedded systems, firmware fundamentals and connected hardware.',
    'I build and document practical systems across ESP32-CAM imaging, Wi-Fi control, Arduino-based sensing, serial visualisation, Bluetooth actuation and rover prototypes. My approach is to connect firmware, electronics and usable interfaces while steadily strengthening my microcontroller and debugging fundamentals.',
  ],
  technologies: ['C', 'Arduino', 'ESP32', 'ESP32-CAM', 'UART', 'I²C', 'SPI', 'CAN', 'Wi-Fi', 'Git & GitHub'],
  focus: ['Embedded Systems & Firmware', 'IoT & Connected Devices', 'Robotics & Hardware Integration'],
};

/* ───────────── 5. SOCIAL LINKS (footer) ───────────── */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/Karuppasamy-Azhagar' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/karuppasamy-a-17815b1b6' },
] as const;

/* ───────────── 6. TECHNICAL SKILLS ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string }[] = [
  { name: 'Programming', category: 'C · Arduino programming', level: 'FOUNDATION' },
  { name: 'Microcontroller Platforms', category: 'Arduino UNO · Arduino Nano · ESP32 · ESP32-CAM', level: 'WORKING KNOWLEDGE' },
  { name: 'Microcontroller Fundamentals', category: 'GPIO · ADC · PWM', level: 'BASIC KNOWLEDGE' },
  { name: 'Communication Protocols', category: 'UART · I²C (working) · SPI · CAN (basic)', level: 'WORKING / BASIC' },
  { name: 'Hardware Interfacing', category: 'Sensors · Servo motors · DC motors · Motor drivers · Displays', level: 'WORKING KNOWLEDGE' },
  { name: 'Web Technologies', category: 'HTML', level: 'BASIC KNOWLEDGE' },
  { name: 'Development Tools', category: 'Arduino IDE · Git · GitHub', level: 'WORKING KNOWLEDGE' },
];

/* ───────────── 6b. TECH STACK STRIP ───────────── */
export const TECH_STACK: string[] = ['C', 'Arduino Programming', 'Arduino UNO', 'Arduino Nano', 'ESP32', 'ESP32-CAM', 'GPIO', 'ADC', 'PWM', 'UART', 'I²C', 'SPI', 'CAN', 'Wi-Fi', 'Processing', 'Sensors', 'Servo Motors', 'DC Motors', 'Motor Drivers', 'Displays', 'Arduino IDE / Git / GitHub'];

export const TECH_GROUPS = [
  { title: 'Programming', items: ['C', 'Arduino Programming'] },
  { title: 'Microcontrollers', items: ['Arduino UNO', 'Arduino Nano', 'ESP32', 'ESP32-CAM'] },
  { title: 'Embedded Fundamentals', items: ['GPIO', 'ADC', 'PWM'] },
  { title: 'Communication Protocols', items: ['UART', 'I²C', 'SPI', 'CAN'] },
  { title: 'Hardware Interfacing', items: ['Sensors', 'Servo & DC Motors', 'Motor Drivers', 'Displays'] },
  { title: 'Connectivity & Tools', items: ['Wi-Fi', 'Processing', 'Arduino IDE', 'Git & GitHub'] },
] as const;

/* ───────────── 7. PROJECTS ───────────── */
export interface Project {
  id: string;
  featured?: boolean;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  kind?: 'video' | 'software';
  poster?: string;
  images?: string[];
  description?: string;
  tags?: string[];
  technologyDetails?: { name: string; description: string }[];
}

const GH = 'https://raw.githubusercontent.com/Karuppasamy-Azhagar';

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'underground-mine-safety-rescue-rover',
    featured: true,
    kind: 'software',
    title: 'Underground Mine Safety Rescue Rover',
    subtitle: 'ESP32-S3 rover prototype and monitoring dashboard',
    category: 'Robotics & IoT',
    poster: GH + '/underground-mine-safety-rescue-rover/main/REAL%20TIME%20IMAGES.jpeg',
    images: [
      GH + '/underground-mine-safety-rescue-rover/main/REAL%20TIME%20IMAGES.jpeg',
      GH + '/underground-mine-safety-rescue-rover/main/circuit-diagram%20(1).png',
    ],
    description: 'An educational ESP32-S3 rover prototype with browser dashboard, camera, movement controls, environmental sensors, ultrasonic scanning and encoder-based estimates. This is a classroom prototype, not certified mine-rescue or life-safety equipment.',
    tags: ['ESP32-S3', 'DHT11', 'MQ-6', 'MPU6500', 'HC-SR04', 'Web Dashboard'],
    technologyDetails: [
      { name: 'ESP32-S3', description: 'Runs the rover controls and connects its monitoring features.' },
      { name: 'Environmental & Distance Sensors', description: 'Collects gas, temperature and obstacle readings.' },
      { name: 'Web Dashboard', description: 'Shows live readings and provides browser-based controls.' },
    ],
    repoUrl: 'https://github.com/Karuppasamy-Azhagar/underground-mine-safety-rescue-rover',
  
  },
  {
    id: 'esp32-cam-web-server',
    kind: 'software',
    title: 'ESP32-CAM Wi-Fi Web Server',
    subtitle: 'Browser-based live camera and snapshot capture',
    category: 'IoT & Embedded',
    poster: GH + '/esp32-cam-web-server/main/REAL%20TIME%20IMAGES%20(7).jpeg',
    images: [
      GH + '/esp32-cam-web-server/main/REAL%20TIME%20IMAGES%20(7).jpeg',
      GH + '/esp32-cam-web-server/main/esp32vweb-server.png',
      GH + '/esp32-cam-web-server/main/esp32vweb-server%20(1).png',
    ],
    description: 'An AI-Thinker ESP32-CAM and OV2640 project that hosts a browser interface for live camera streaming and snapshot capture over Wi-Fi, with station and access-point fallback modes.',
    tags: ['ESP32-CAM', 'OV2640', 'Arduino IDE', 'Wi-Fi'],
    technologyDetails: [
      { name: 'ESP32-CAM', description: 'Hosts the camera system and web server.' },
      { name: 'OV2640 Camera', description: 'Captures images and live video.' },
      { name: 'Wi-Fi', description: 'Connects the camera feed to a browser interface.' },
    ],
    repoUrl: 'https://github.com/Karuppasamy-Azhagar/esp32-cam-web-server',
  },
  {
    id: 'arduino-mini-radar',
    kind: 'software',
    title: 'Ultrasonic Mini Radar',
    subtitle: 'Servo scanning with Processing radar visualisation',
    category: 'Embedded Systems',
    poster: GH + '/arduino-mini-radar/main/REAL%20TIME%20IMAGES%20(6).jpeg',
    images: [
      GH + '/arduino-mini-radar/main/REAL%20TIME%20IMAGES%20(6).jpeg',
      GH + '/arduino-mini-radar/main/CIRCUIT%20DIAGRAM.png',
    ],
    description: 'An Arduino UNO demonstration using an HC-SR04 ultrasonic sensor and servo motor. Angle and distance readings are sent over serial to a Processing sketch for radar-style visualisation.',
    tags: ['Arduino UNO', 'HC-SR04', 'Servo', 'Processing'],
    technologyDetails: [
      { name: 'Arduino UNO', description: 'Reads sensor data and controls the scan.' },
      { name: 'HC-SR04 Sensor', description: 'Measures distance using ultrasonic pulses.' },
      { name: 'Servo & Processing', description: 'Sweeps the sensor and visualises readings as radar.' },
    ],
    repoUrl: 'https://github.com/Karuppasamy-Azhagar/arduino-mini-radar',
  },
  {
    id: 'esp32-iot-surveillance-car',
    kind: 'software',
    title: 'ESP32-CAM IoT Surveillance Car',
    subtitle: 'Wi-Fi rover with browser-based camera dashboard',
    category: 'IoT & Robotics',
    poster: GH + '/esp32-iot-surveillance-car/main/REAL%20TIME%20IMAGES%20(5).jpeg',
    images: [
      GH + '/esp32-iot-surveillance-car/main/REAL%20TIME%20IMAGES%20(5).jpeg',
      GH + '/esp32-iot-surveillance-car/main/IMG_20231016_200936.jpg',
      GH + '/esp32-iot-surveillance-car/main/IMG_20231019_173540.jpg',
    ],
    description: 'A Wi-Fi-controlled rover with browser dashboard, live JPEG camera streaming, movement commands, motor speed and light controls, plus pan-and-tilt camera positioning.',
    tags: ['ESP32-CAM', 'Wi-Fi', 'WebSocket', 'Motors', 'Servos'],
    technologyDetails: [
      { name: 'ESP32-CAM', description: 'Handles camera streaming and rover connectivity.' },
      { name: 'Wi-Fi & WebSocket', description: 'Carries dashboard commands and status updates.' },
      { name: 'Motors & Servos', description: 'Drive the rover and position the camera.' },
    ],
    repoUrl: 'https://github.com/Karuppasamy-Azhagar/esp32-iot-surveillance-car',
  },
  {
    id: 'bluetooth-smart-fan',
    kind: 'software',
    title: 'Bluetooth Smart Fan',
    subtitle: 'Wireless ON/OFF control with TFT status display',
    category: 'Embedded Systems',
    poster: GH + '/bluetooth-smart-fan/main/REAL%20TIME%20IMAGES%20(2).jpeg',
    images: [
      GH + '/bluetooth-smart-fan/main/REAL%20TIME%20IMAGES%20(2).jpeg',
      GH + '/bluetooth-smart-fan/main/REAL%20TIME%20IMAGES%20(3).jpeg',
      GH + '/bluetooth-smart-fan/main/CIRCUIT%20DIAGRAM%20(2).png',
    ],
    description: 'An Arduino-based fan controller that receives ON/OFF commands over Bluetooth serial, switches a relay and displays the fan state on an ST7735 TFT screen.',
    tags: ['Arduino', 'Bluetooth Serial', 'Relay', 'ST7735 TFT'],
    technologyDetails: [
      { name: 'Arduino', description: 'Processes the fan control commands.' },
      { name: 'Bluetooth Serial', description: 'Receives wireless ON/OFF commands.' },
      { name: 'Relay & TFT Display', description: 'Switches the fan and displays its current state.' },
    ],
    repoUrl: 'https://github.com/Karuppasamy-Azhagar/bluetooth-smart-fan',
  },
  {
    id: 'smart-surveillance-rescue-rover',
    kind: 'software',
    title: 'Smart Surveillance & Rescue Rover',
    subtitle: 'Dual-controller rover with sensor telemetry',
    category: 'Robotics & IoT',
    poster: GH + '/smart-surveillance-rescue-rover/main/REAL%20TIME%20IMAGES%20(1).jpeg',
    images: [
      GH + '/smart-surveillance-rescue-rover/main/REAL%20TIME%20IMAGES%20(1).jpeg',
      GH + '/smart-surveillance-rescue-rover/main/circuit-diagram.png',
    ],
    description: 'A two-controller prototype combining ESP32-CAM camera and Wi-Fi dashboard with an Arduino Nano for DHT11, MQ-6 raw readings, MPU6050 orientation, wheel encoder telemetry and motor control.',
    tags: ['ESP32-CAM', 'Arduino Nano', 'DHT11', 'MQ-6', 'MPU6050'],
    technologyDetails: [
      { name: 'ESP32-CAM', description: 'Provides the camera stream and Wi-Fi dashboard.' },
      { name: 'Arduino Nano', description: 'Reads sensors and manages rover movement.' },
      { name: 'Sensors & Encoders', description: 'Provide environmental, orientation and wheel data.' },
    ],
    repoUrl: 'https://github.com/Karuppasamy-Azhagar/smart-surveillance-rescue-rover',
  },

  {
    id: 'programmable-led-pattern-controller',
    kind: 'software',
    title: 'Programmable LED Pattern Controller',
    subtitle: 'Ten selectable LED sequences with push-button input',
    category: 'Arduino & Embedded C',
    poster: '/assets/projects/led-pattern-breadboard.jpg',
    images: ['/assets/projects/led-pattern-breadboard.jpg'],
    description: 'An Arduino Uno / ATmega328P project using eight digital outputs and a push-button input to select and run ten LED lighting patterns. The project demonstrates digital I/O, state-based control and embedded timing.',
    tags: ['Arduino Uno', 'ATmega328P', 'Embedded C/C++', 'Digital I/O', 'Push Button', 'LED Patterns'],
    technologyDetails: [
      { name: 'Arduino Uno', description: 'Runs the selected LED sequence.' },
      { name: 'Digital I/O', description: 'Reads the push button and switches LED outputs.' },
      { name: 'Embedded C/C++', description: 'Implements pattern selection and timing logic.' },
    ],
    repoUrl: 'https://github.com/Karuppasamy-Azhagar/Embedded-System-Minor-projects/tree/main/01-Programmable-LED-Pattern-Controller',
  },
  {
    id: 'lcd-embedded-status-display',
    kind: 'software',
    title: 'LCD-Based Embedded Status & Message Display',
    subtitle: 'I2C 16×2 LCD with custom characters and millis timing',
    category: 'Arduino & Display Systems',
    poster: '/assets/projects/lcd-display-interface.jpg',
    images: ['/assets/projects/lcd-display-interface.jpg'],
    description: 'A compact embedded display project built around an I2C 16×2 LCD. It demonstrates text and status presentation, custom character generation and non-blocking millis()-based timing on an Arduino Uno.',
    tags: ['Arduino Uno', 'I2C', '16×2 LCD', 'Custom Characters', 'millis()', 'Embedded C/C++'],
    technologyDetails: [
      { name: 'Arduino Uno', description: 'Controls the display and message flow.' },
      { name: 'I²C 16×2 LCD', description: 'Shows status messages using a two-wire interface.' },
      { name: 'Embedded C/C++', description: 'Creates custom characters and timed updates.' },
    ],
    repoUrl: 'https://github.com/Karuppasamy-Azhagar/Embedded-System-Minor-projects/tree/main/02-LCD-Embedded-Status-Display',
  },
  {
    id: 'arduino-motor-actuator-control',
    kind: 'software',
    title: 'Arduino Motor & Actuator Control Unit',
    subtitle: 'Bidirectional DC motor control using L298N',
    category: 'Motor Control & Electronics',
    poster: '/assets/projects/dc-motor-driver-control.jpg',
    images: ['/assets/projects/dc-motor-driver-control.jpg'],
    description: 'An Arduino Uno motor-control build using an L298N driver for forward and reverse direction control. The source documents button-based commands and the associated digital pin mapping.',
    tags: ['Arduino Uno', 'L298N', 'DC Motor', 'Direction Control', 'Digital Inputs'],
    technologyDetails: [
      { name: 'Arduino Uno', description: 'Reads control inputs and sets motor direction.' },
      { name: 'L298N Driver', description: 'Controls the motor\'s forward and reverse operation.' },
      { name: 'DC Motor', description: 'Converts the driver output into movement.' },
    ],
    repoUrl: 'https://github.com/Karuppasamy-Azhagar/Embedded-System-Minor-projects/tree/main/03-Arduino-Motor-Actuator-Control',
  },
  {
    id: 'embedded-multi-mode-control-panel',
    kind: 'software',
    title: 'Embedded Multi-Mode Control Panel',
    subtitle: 'Integrated LED, LCD and motor-control interface',
    category: 'Embedded Systems Integration',
    poster: '/assets/projects/control-panel-led-pattern-lcd.jpg',
    images: ['/assets/projects/control-panel-led-pattern-lcd.jpg'],
    description: 'An integrated Arduino Uno project combining eight LED outputs, a mode-selection button, an I2C LCD and L298N motor direction control. It brings multiple embedded interfaces together in one multi-mode controller.',
    tags: ['Arduino Uno', 'Embedded C/C++', 'I2C LCD', 'L298N', 'LED Control', 'Mode Selection'],
    technologyDetails: [
      { name: 'Arduino Uno', description: 'Coordinates the panel\'s operating modes.' },
      { name: 'I²C LCD', description: 'Displays the selected mode and status.' },
      { name: 'L298N Motor Driver', description: 'Controls the connected DC motor direction.' },
    ],
    repoUrl: 'https://github.com/Karuppasamy-Azhagar/Embedded-System-Minor-projects/tree/main/04-Embedded-Multi-Mode-Control-Panel',
  },
];

/* ───────────── 8. EDUCATION & CERTIFICATIONS ───────────── */
export const EDUCATION = {
  degree: 'B.E. · Electronics and Communication Engineering',
  institution: 'P.A. College of Engineering and Technology',
  location: 'Tamil Nadu, India',
};

export const CERTIFICATIONS = [
  { id: 'hdca', title: 'Honours Diploma in Computer Application (HDCA)', issuer: 'MRC Computers, Alangudi', type: 'Diploma', date: '4 Apr 2025 – 4 Apr 2026' },
  { id: 'inplant-embedded', title: 'Inplant Training – Embedded Systems', issuer: 'CodeBind Technologies, Coimbatore', type: 'Inplant Training', date: '26–30 Nov 2026' },
  { id: 'placement-aptitude', title: 'Corporate Training Test – Placement Aptitude', issuer: 'CodeBind Technologies, Coimbatore', type: 'Corporate Training', date: '26 Nov 2026' },
  { id: 'hr-workshop', title: 'One-Day Workshop – Human Resources', issuer: 'CodeBind Technologies, Coimbatore', type: 'Workshop', date: '26 Nov 2026' },
  { id: 'simplilearn-embedded', title: 'Free Embedded Systems Course', issuer: 'Simplilearn SkillUp', type: 'Online Course', date: 'Certificate dated 11 Apr 2026' },
] as const;

export const ACHIEVEMENTS = [
  { id: 'spring-fest', title: '1st Prize – Paper Presentation', event: 'SPRING FEST 2K26 – BLOOM', detail: 'National-level technical symposium' },
  { id: 'kpr-expo', title: '2nd Prize – Project Expo', event: 'KPR College', detail: 'IoT-Based Smart Surveillance and Rescue Rover' },
  { id: 'pa-expo', title: '2nd Prize – P.A. College Project Expo', event: 'P.A. College', detail: 'IoT-Based Surveillance Car' },
] as const;

/* Backward-compatible export: the pricing section is no longer displayed. */
export const SERVICES_PRICING = [] as const;

/* ───────────── 9. HEADLINE NUMBERS ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 10, suffix: '', label: 'Documented GitHub Projects', detail: 'Mine Rover · Smart Rescue Rover · ESP32-CAM Server · Mini Radar · Surveillance Car · Smart Fan · LED Controller · LCD Display · Motor Control · Multi-Mode Panel' },
  { id: 'stat-2', value: 21, suffix: '', label: 'Tools & Technologies', detail: 'C · Arduino · UNO · Nano · ESP32 · ESP32-CAM · GPIO · ADC · PWM · UART · I²C · SPI · CAN · Wi-Fi · Processing · Sensors · Servo · DC Motors · Motor Drivers · Displays · Arduino IDE / GitHub' },
  { id: 'stat-3', value: 3, suffix: '', label: 'Core Focus Areas', detail: 'Embedded Systems & Firmware · IoT & Connected Devices · Robotics & Hardware Integration' },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
