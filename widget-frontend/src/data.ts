export const devices = [
  { id: 1, title: "Smartphone" },
  { id: 2, title: "Tablet" },
  { id: 3, title: "Laptop" },
  { id: 4, title: "Smartwatch" },
  { id: 5, title: "Desktop" },
];

export const brands = [
  { id: 1, title: "Apple" },
  { id: 2, title: "Samsung" },
  { id: 3, title: "Google" },
  { id: 4, title: "Motorola" },
  { id: 5, title: "OnePlus" },
  { id: 6, title: "Huawei" },
];

export const models = [
  // iPhone Models (Device: Smartphone, Brand: Apple)
  { id: 1, deviceId: 1, brandId: 1, title: "iPhone 17 Pro Max" },
  { id: 2, deviceId: 1, brandId: 1, title: "iPhone 17 Pro" },
  { id: 3, deviceId: 1, brandId: 1, title: "iPhone 17" },
  { id: 4, deviceId: 1, brandId: 1, title: "iPhone 16 Pro Max" },
  { id: 5, deviceId: 1, brandId: 1, title: "iPhone 16 Pro" },

  // Samsung Models (Device: Smartphone, Brand: Samsung)
  { id: 6, deviceId: 1, brandId: 2, title: "Galaxy S25 Ultra" },
  { id: 7, deviceId: 1, brandId: 2, title: "Galaxy S25+" },
  { id: 8, deviceId: 1, brandId: 2, title: "Galaxy S25" },
  { id: 9, deviceId: 1, brandId: 2, title: "Galaxy S24 Ultra" },

  // Google Models (Device: Smartphone, Brand: Google)
  { id: 10, deviceId: 1, brandId: 3, title: "Pixel 10 Pro XL" },
  { id: 11, deviceId: 1, brandId: 3, title: "Pixel 10 Pro" },
  { id: 12, deviceId: 1, brandId: 3, title: "Pixel 10" },

  // MacBook Models (Device: Laptop, Brand: Apple)
  { id: 13, deviceId: 3, brandId: 1, title: "MacBook Air 13-inch" },
  { id: 14, deviceId: 3, brandId: 1, title: "MacBook Air 15-inch" },
  { id: 15, deviceId: 3, brandId: 1, title: "MacBook Pro 14-inch" },

  // Dell Models (Device: Laptop, Brand: Dell)
  { id: 16, deviceId: 3, brandId: 4, title: "Dell XPS 15" },
  { id: 17, deviceId: 3, brandId: 4, title: "Dell Inspiron 15" },
  { id: 18, deviceId: 3, brandId: 4, title: "Dell Latitude 5450" },

  // HP Models (Device: Laptop, Brand: HP)
  { id: 19, deviceId: 3, brandId: 5, title: "HP Pavilion 15" },
  { id: 20, deviceId: 3, brandId: 5, title: "HP Envy x360" },
  { id: 21, deviceId: 3, brandId: 5, title: "HP Spectre x360" },

  // iPad Models (Device: Tablet, Brand: Apple)
  { id: 22, deviceId: 2, brandId: 1, title: "iPad Pro 13-inch" },
  { id: 23, deviceId: 2, brandId: 1, title: "iPad Air 11-inch" },
  { id: 24, deviceId: 2, brandId: 1, title: "iPad Mini" },
];

export const issues = [
  // =========================================================
  // Device 1: Smartphone
  // =========================================================
  // Smartphone + Apple (deviceId: 1, brandId: 1)
  { id: 1, deviceId: 1, brandId: 1, title: "Cracked OLED / Super Retina Screen" },
  { id: 2, deviceId: 1, brandId: 1, title: "Battery Draining Quickly / Service Alert" },
  { id: 3, deviceId: 1, brandId: 1, title: "Face ID / TrueDepth Sensor Not Working" },
  { id: 4, deviceId: 1, brandId: 1, title: "Charging Port Loose or Not Charging" },
  { id: 5, deviceId: 1, brandId: 1, title: "Back Glass Shattered" },

  // Smartphone + Samsung (deviceId: 1, brandId: 2)
  { id: 6, deviceId: 1, brandId: 2, title: "Cracked Dynamic AMOLED Display" },
  { id: 7, deviceId: 1, brandId: 2, title: "Fast Charging / USB-C Port Issue" },
  { id: 8, deviceId: 1, brandId: 2, title: "Battery Swollen or Weak Backup" },
  { id: 9, deviceId: 1, brandId: 2, title: "Rear Camera Focus / OIS Problem" },
  { id: 10, deviceId: 1, brandId: 2, title: "In-Display Fingerprint Not Responding" },

  // Smartphone + Google (deviceId: 1, brandId: 3)
  { id: 11, deviceId: 1, brandId: 3, title: "Broken Pixel OLED Screen" },
  { id: 12, deviceId: 1, brandId: 3, title: "Battery Overheating or Fast Drain" },
  { id: 13, deviceId: 1, brandId: 3, title: "Camera Bar Glass Cracked" },
  { id: 14, deviceId: 1, brandId: 3, title: "USB-C Charging Port Failure" },
  { id: 15, deviceId: 1, brandId: 3, title: "Speaker / Microphone Distortion" },

  // Smartphone + Motorola (deviceId: 1, brandId: 4)
  { id: 16, deviceId: 1, brandId: 4, title: "Screen Glass / Touch Not Responding" },
  { id: 17, deviceId: 1, brandId: 4, title: "TurboPower Charging Port Fault" },
  { id: 18, deviceId: 1, brandId: 4, title: "Battery Replacement Needed" },
  { id: 19, deviceId: 1, brandId: 4, title: "Power / Volume Button Stuck" },

  // Smartphone + OnePlus (deviceId: 1, brandId: 5)
  { id: 20, deviceId: 1, brandId: 5, title: "Green Line / Cracked AMOLED Screen" },
  { id: 21, deviceId: 1, brandId: 5, title: "SUPERVOOC Fast Charging Not Working" },
  { id: 22, deviceId: 1, brandId: 5, title: "Alert Slider Jammed" },
  { id: 23, deviceId: 1, brandId: 5, title: "Battery Health Degraded" },

  // Smartphone + Huawei (deviceId: 1, brandId: 6)
  { id: 24, deviceId: 1, brandId: 6, title: "Cracked Display / Black Screen" },
  { id: 25, deviceId: 1, brandId: 6, title: "Battery Draining Rapidly" },
  { id: 26, deviceId: 1, brandId: 6, title: "Charging Port / Moisture Alert" },
  { id: 27, deviceId: 1, brandId: 6, title: "Rear Camera Lens Replacement" },

  // =========================================================
  // Device 2: Tablet
  // =========================================================
  // Tablet + Apple (deviceId: 2, brandId: 1)
  { id: 28, deviceId: 2, brandId: 1, title: "Cracked iPad Glass / Digitizer" },
  { id: 29, deviceId: 2, brandId: 1, title: "USB-C / Lightning Charging Port Damaged" },
  { id: 30, deviceId: 2, brandId: 1, title: "Apple Pencil Magnetic Pairing Issue" },
  { id: 31, deviceId: 2, brandId: 1, title: "Battery Not Holding Charge" },

  // Tablet + Samsung (deviceId: 2, brandId: 2)
  { id: 32, deviceId: 2, brandId: 2, title: "Broken Galaxy Tab Display" },
  { id: 33, deviceId: 2, brandId: 2, title: "S Pen Detection Not Working" },
  { id: 34, deviceId: 2, brandId: 2, title: "Charging Port / Slow Charging" },
  { id: 35, deviceId: 2, brandId: 2, title: "Battery Replacement" },

  // Tablet + Google (deviceId: 2, brandId: 3)
  { id: 36, deviceId: 2, brandId: 3, title: "Cracked Tablet LCD / Touch Screen" },
  { id: 37, deviceId: 2, brandId: 3, title: "Pogo Pin Dock Charging Issue" },
  { id: 38, deviceId: 2, brandId: 3, title: "Battery Draining Overnight" },
  { id: 39, deviceId: 2, brandId: 3, title: "Audio / Quad Speaker Issue" },

  // Tablet + Motorola (deviceId: 2, brandId: 4)
  { id: 40, deviceId: 2, brandId: 4, title: "Screen Cracked / Dead Touch Zones" },
  { id: 41, deviceId: 2, brandId: 4, title: "USB-C Port Loose Connection" },
  { id: 42, deviceId: 2, brandId: 4, title: "Battery Swelling / Replacement" },
  { id: 43, deviceId: 2, brandId: 4, title: "Wi-Fi Signal Dropping" },

  // Tablet + OnePlus (deviceId: 2, brandId: 5)
  { id: 44, deviceId: 2, brandId: 5, title: "Cracked Pad Display Panel" },
  { id: 45, deviceId: 2, brandId: 5, title: "Charging Port Not Detecting Cable" },
  { id: 46, deviceId: 2, brandId: 5, title: "Keyboard Pogo Connector Fault" },
  { id: 47, deviceId: 2, brandId: 5, title: "Battery Draining Quickly" },

  // Tablet + Huawei (deviceId: 2, brandId: 6)
  { id: 48, deviceId: 2, brandId: 6, title: "MatePad Screen Replacement" },
  { id: 49, deviceId: 2, brandId: 6, title: "Battery Not Charging Past 10%" },
  { id: 50, deviceId: 2, brandId: 6, title: "Charging Port Repair" },
  { id: 51, deviceId: 2, brandId: 6, title: "Speaker Sound Crackling" },

  // =========================================================
  // Device 3: Laptop
  // =========================================================
  // Laptop + Apple (deviceId: 3, brandId: 1)
  { id: 52, deviceId: 3, brandId: 1, title: "Cracked Retina Display Assembly" },
  { id: 53, deviceId: 3, brandId: 1, title: "Battery Service Recommended / Swollen" },
  { id: 54, deviceId: 3, brandId: 1, title: "Keyboard Keys Sticky or Unresponsive" },
  { id: 55, deviceId: 3, brandId: 1, title: "MagSafe / USB-C Port Not Charging" },
  { id: 56, deviceId: 3, brandId: 1, title: "Liquid Spill / Logic Board Diagnostics" },

  // Laptop + Samsung (deviceId: 3, brandId: 2)
  { id: 57, deviceId: 3, brandId: 2, title: "Galaxy Book AMOLED Screen Damage" },
  { id: 58, deviceId: 3, brandId: 2, title: "Hinge Loose or Cracked Bezel" },
  { id: 59, deviceId: 3, brandId: 2, title: "Battery Replacement" },
  { id: 60, deviceId: 3, brandId: 2, title: "Overheating & Loud Fan Noise" },

  // Laptop + Google (deviceId: 3, brandId: 3)
  { id: 61, deviceId: 3, brandId: 3, title: "Touchscreen Display Cracked" },
  { id: 62, deviceId: 3, brandId: 3, title: "USB-C Charging Port Failure" },
  { id: 63, deviceId: 3, brandId: 3, title: "Trackpad Not Clicking" },
  { id: 64, deviceId: 3, brandId: 3, title: "Battery Not Holding Charge" },

  // Laptop + Motorola (deviceId: 3, brandId: 4)
  { id: 65, deviceId: 3, brandId: 4, title: "LCD Screen Flickering or Cracked" },
  { id: 66, deviceId: 3, brandId: 4, title: "Keyboard / Trackpad Replacement" },
  { id: 67, deviceId: 3, brandId: 4, title: "DC / USB-C Charging Jack Loose" },
  { id: 68, deviceId: 3, brandId: 4, title: "SSD Upgrade / OS Boot Failure" },

  // Laptop + OnePlus (deviceId: 3, brandId: 5)
  { id: 69, deviceId: 3, brandId: 5, title: "Broken Laptop Display Panel" },
  { id: 70, deviceId: 3, brandId: 5, title: "Battery Draining Rapidly" },
  { id: 71, deviceId: 3, brandId: 5, title: "Thermal Paste & Fan Cleaning" },
  { id: 72, deviceId: 3, brandId: 5, title: "Charging Port Repair" },

  // Laptop + Huawei (deviceId: 3, brandId: 6)
  { id: 73, deviceId: 3, brandId: 6, title: "MateBook Display Replacement" },
  { id: 74, deviceId: 3, brandId: 6, title: "Keyboard / Fingerprint Button Issue" },
  { id: 75, deviceId: 3, brandId: 6, title: "USB-C Power Port Not Working" },
  { id: 76, deviceId: 3, brandId: 6, title: "Overheating / Thermal Shutdown" },

  // =========================================================
  // Device 4: Smartwatch
  // =========================================================
  // Smartwatch + Apple (deviceId: 4, brandId: 1)
  { id: 77, deviceId: 4, brandId: 1, title: "Cracked Apple Watch Glass / OLED" },
  { id: 78, deviceId: 4, brandId: 1, title: "Battery Swollen / Pushed Screen Out" },
  { id: 79, deviceId: 4, brandId: 1, title: "Digital Crown Stuck or Not Scrolling" },
  { id: 80, deviceId: 4, brandId: 1, title: "Heart Rate / Back Crystal Damaged" },

  // Smartwatch + Samsung (deviceId: 4, brandId: 2)
  { id: 81, deviceId: 4, brandId: 2, title: "Galaxy Watch Screen Cracked" },
  { id: 82, deviceId: 4, brandId: 2, title: "Rotating Bezel Jammed" },
  { id: 83, deviceId: 4, brandId: 2, title: "Wireless Charging Not Working" },
  { id: 84, deviceId: 4, brandId: 2, title: "Battery Replacement" },

  // Smartwatch + Google (deviceId: 4, brandId: 3)
  { id: 85, deviceId: 4, brandId: 3, title: "Domed Watch Glass Shattered" },
  { id: 86, deviceId: 4, brandId: 3, title: "Battery Draining Within Hours" },
  { id: 87, deviceId: 4, brandId: 3, title: "Side Crown Button Unresponsive" },
  { id: 88, deviceId: 4, brandId: 3, title: "Watch Not Powering On" },

  // Smartwatch + Motorola (deviceId: 4, brandId: 4)
  { id: 89, deviceId: 4, brandId: 4, title: "Watch Display Not Turning On" },
  { id: 90, deviceId: 4, brandId: 4, title: "Battery Replacement Needed" },
  { id: 91, deviceId: 4, brandId: 4, title: "Charging Pins Corroded" },
  { id: 92, deviceId: 4, brandId: 4, title: "Touchscreen Unresponsive" },

  // Smartwatch + OnePlus (deviceId: 4, brandId: 5)
  { id: 93, deviceId: 4, brandId: 5, title: "Cracked Sapphire / Watch Glass" },
  { id: 94, deviceId: 4, brandId: 5, title: "Fast Charging Dock Not Detecting" },
  { id: 95, deviceId: 4, brandId: 5, title: "Battery Backup Reduced" },
  { id: 96, deviceId: 4, brandId: 5, title: "Side Button Stuck" },

  // Smartwatch + Huawei (deviceId: 4, brandId: 6)
  { id: 97, deviceId: 4, brandId: 6, title: "Watch GT Screen Replacement" },
  { id: 98, deviceId: 4, brandId: 6, title: "Health Sensor Not Reading" },
  { id: 99, deviceId: 4, brandId: 6, title: "Battery Replacement" },
  { id: 100, deviceId: 4, brandId: 6, title: "Water Damage Diagnostics" },

  // =========================================================
  // Device 5: Desktop
  // =========================================================
  // Desktop + Apple (deviceId: 5, brandId: 1)
  { id: 101, deviceId: 5, brandId: 1, title: "iMac Cracked Glass / Display Panel" },
  { id: 102, deviceId: 5, brandId: 1, title: "Power Supply / Won't Turn On" },
  { id: 103, deviceId: 5, brandId: 1, title: "Thunderbolt / USB-C Ports Dead" },
  { id: 104, deviceId: 5, brandId: 1, title: "macOS Boot Loop / SSD Failure" },

  // Desktop + Samsung (deviceId: 5, brandId: 2)
  { id: 105, deviceId: 5, brandId: 2, title: "All-in-One Display Flickering" },
  { id: 106, deviceId: 5, brandId: 2, title: "Power Supply Unit Replacement" },
  { id: 107, deviceId: 5, brandId: 2, title: "No Display / RAM or GPU Issue" },
  { id: 108, deviceId: 5, brandId: 2, title: "Cooling Fan Loud / Overheating" },

  // Desktop + Google (deviceId: 5, brandId: 3)
  { id: 109, deviceId: 5, brandId: 3, title: "No Boot / Firmware Recovery" },
  { id: 110, deviceId: 5, brandId: 3, title: "HDMI / DisplayPort No Signal" },
  { id: 111, deviceId: 5, brandId: 3, title: "Power Adapter / DC Port Issue" },
  { id: 112, deviceId: 5, brandId: 3, title: "Storage Drive Replacement" },

  // Desktop + Motorola (deviceId: 5, brandId: 4)
  { id: 113, deviceId: 5, brandId: 4, title: "System Not Powering On" },
  { id: 114, deviceId: 5, brandId: 4, title: "Overheating / Thermal Cleaning" },
  { id: 115, deviceId: 5, brandId: 4, title: "USB / Audio Ports Not Working" },
  { id: 116, deviceId: 5, brandId: 4, title: "SSD / RAM Upgrade & Diagnostics" },

  // Desktop + OnePlus (deviceId: 5, brandId: 5)
  { id: 117, deviceId: 5, brandId: 5, title: "No Power / PSU Diagnostics" },
  { id: 118, deviceId: 5, brandId: 5, title: "Display Output Not Working" },
  { id: 119, deviceId: 5, brandId: 5, title: "Fan Noise & Dust Cleaning" },
  { id: 120, deviceId: 5, brandId: 5, title: "OS Reinstall / Drive Failure" },

  // Desktop + Huawei (deviceId: 5, brandId: 6)
  { id: 121, deviceId: 5, brandId: 6, title: "MateStation No Power / PSU Issue" },
  { id: 122, deviceId: 5, brandId: 6, title: "Monitor / HDMI Signal Dropping" },
  { id: 123, deviceId: 5, brandId: 6, title: "Cooling System & Fan Repair" },
  { id: 124, deviceId: 5, brandId: 6, title: "NVMe SSD / Memory Diagnostics" },
];