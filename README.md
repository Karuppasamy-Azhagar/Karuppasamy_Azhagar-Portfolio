# Karuppasamy Azhagar — Embedded Systems & IoT Portfolio

🌐 **Live portfolio:** https://karuppasamyazhagarportfolio.vercel.app/  
💻 **GitHub profile:** https://github.com/Karuppasamy-Azhagar  
🔗 **LinkedIn:** https://www.linkedin.com/in/karuppasamy-a-17815b1b6/

A personal portfolio for **Karuppasamy Azhagar**, a B.E. Electronics and Communication Engineering student focused on embedded systems, firmware fundamentals, IoT and robotics.

## Featured work

The portfolio presents 10 documented projects, with the **Underground Mine Safety Rescue Rover** highlighted as the main project. Other work includes ESP32-CAM imaging, an ultrasonic mini radar, a Wi-Fi surveillance car, a Bluetooth smart fan, and four Arduino embedded-system projects.

Each project includes a short overview, relevant technologies and links to its source repository. The four minor-project cards use project photographs stored in this repository.

## Technical focus

- **Programming:** C, Arduino programming
- **Microcontrollers:** Arduino UNO, Arduino Nano, ESP32, ESP32-CAM, ESP32-S3
- **Embedded fundamentals:** GPIO, ADC, PWM
- **Communication:** UART, I²C, SPI, CAN, Wi-Fi, Bluetooth serial
- **Hardware interfacing:** Sensors, displays, servo motors, DC motors and motor drivers
- **Tools:** Arduino IDE, Git and GitHub

## Built with

React 18 · TypeScript · Vite · Tailwind CSS · Three.js · GSAP · Framer Motion

## Run locally

The Vite application is inside the nested project directory:

```bash
cd "Karuppasamy_Azhagar-Portfolio-main (1)/Karuppasamy_Azhagar-Portfolio-main"
npm ci
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Vercel deployment settings

This repository keeps the Vite app inside a nested directory. Configure the Vercel project as follows:

| Setting | Value |
|---|---|
| Root Directory | `Karuppasamy_Azhagar-Portfolio-main (1)/Karuppasamy_Azhagar-Portfolio-main` |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm ci` |

No environment variables are required by the current frontend source.

## Repository layout

```text
Karuppasamy_Azhagar-Portfolio/
└── Karuppasamy_Azhagar-Portfolio-main (1)/
    └── Karuppasamy_Azhagar-Portfolio-main/
        ├── public/
        │   └── assets/
        ├── src/
        │   ├── components/
        │   └── data/
        ├── index.html
        ├── package.json
        └── vite.config.ts
```

## Project repositories

- [Underground Mine Safety Rescue Rover](https://github.com/Karuppasamy-Azhagar/underground-mine-safety-rescue-rover)
- [ESP32-CAM Wi-Fi Web Server](https://github.com/Karuppasamy-Azhagar/esp32-cam-web-server)
- [Ultrasonic Mini Radar](https://github.com/Karuppasamy-Azhagar/arduino-mini-radar)
- [ESP32-CAM IoT Surveillance Car](https://github.com/Karuppasamy-Azhagar/esp32-iot-surveillance-car)
- [Bluetooth Smart Fan](https://github.com/Karuppasamy-Azhagar/bluetooth-smart-fan)
- [Smart Surveillance & Rescue Rover](https://github.com/Karuppasamy-Azhagar/smart-surveillance-rescue-rover)
- [Four Embedded Minor Projects](https://github.com/Karuppasamy-Azhagar/Embedded-System-Minor-projects)

## Note on the mine rover

The Underground Mine Safety Rescue Rover is an educational prototype. It is not certified or intended for operational mine rescue or other life-safety use.
