export type Part = {
  name: string;
  description: string;
};

export type Appliance = {
  slug: string;
  label: string;
  headline?: string;
  seoTitle?: string;
  summary: string;
  description: string;
  brands: string[];
  parts: Part[];
};

export const appliances: Appliance[] = [
  {
    slug: "washing-machine",
    label: "Washing Machine",
    seoTitle: "Washing Machine Spare Parts Shop in Chandigarh",
    summary:
      "Motor, drain pump, timer, gearbox and PCB, including parts for IFB repair.",
    description:
      "Washing machine motor, drain pump and timer spare parts in Chandigarh, plus gearbox and PCB repair parts for IFB, LG, Samsung, Whirlpool, Godrej and Haier. Semi-automatic and fully automatic machines. Share the brand and model number on WhatsApp and we will confirm the right part.",
    brands: [
      "LG",
      "Samsung",
      "IFB",
      "Whirlpool",
      "Bosch",
      "Godrej",
      "Haier",
      "Panasonic",
    ],
    parts: [
      { name: "Gearbox", description: "Semi-automatic" },
      { name: "Main PCB", description: "Power and control" },
      { name: "Drain Pump", description: "Front and top load" },
      { name: "Wash Motor", description: "Semi and fully automatic" },
      { name: "Display PCB", description: "Touch and buttons" },
      { name: "Inverter PCB", description: "Direct-drive machines" },
      { name: "Spin Motor", description: "Top load and semi" },
      { name: "Lid Lock", description: "Top-load switch" },
      { name: "Door Lock", description: "Front-load interlocks" },
      { name: "Door Gasket", description: "Front-load bellow" },
      { name: "Heater", description: "Front-load element" },
      { name: "Water Level Sensor", description: "Pressure sensor" },
      { name: "Inlet Valve", description: "Single and double" },
      { name: "Drive Belt", description: "All brand sizes" },
      { name: "Timer & Switch", description: "Wash and spin timers" },
      { name: "Pulsator & Shaft", description: "Top-load agitator" },
    ],
  },
  {
    slug: "microwave",
    label: "Microwave",
    summary:
      "Magnetron, HV capacitor, diode, turntable motor and control board.",
    description:
      "Microwave magnetron, HV capacitor and diode in Chandigarh for LG, Samsung, IFB and Godrej. Solo and convection. Tell us the brand and model number on WhatsApp and we will check what fits.",
    brands: [
      "LG",
      "Samsung",
      "IFB",
      "Godrej",
      "Panasonic",
      "Whirlpool",
      "Bajaj",
      "Morphy Richards",
    ],
    parts: [
      { name: "Magnetron", description: "Solo & convection" },
      { name: "HV Capacitor", description: "All ratings" },
      { name: "HV Diode", description: "Standard fit" },
      { name: "Turntable Motor", description: "Synchronous" },
      { name: "Glass Plate", description: "All diameters" },
      { name: "Door Switch", description: "Interlock sets" },
      { name: "Control Board", description: "Touch & dial" },
      { name: "HV Fuse", description: "High-voltage fuse" },
      { name: "Turntable Coupler", description: "Drive coupler" },
      { name: "Thermal Cutout", description: "Safety cutoff" },
    ],
  },
  {
    slug: "refrigerator",
    label: "Refrigerator",
    headline: "Fridge spare parts",
    seoTitle: "Fridge Spare Parts in Chandigarh",
    summary:
      "Compressor, PCB, R134a and R600a, plus single-door parts. Deep freezer parts on request.",
    description:
      "Refrigerator compressor and spare parts in Chandigarh, including R134a and R600a gas, for Haier, LG, Samsung, Whirlpool and Godrej. Single-door, double-door and frost-free. Ask for deep freezer spare parts too. Send the brand and model on WhatsApp for price and availability.",
    brands: [
      "Haier",
      "LG",
      "Samsung",
      "Whirlpool",
      "Godrej",
      "Lloyd",
      "Voltas Beko",
      "Kelvinator",
    ],
    parts: [
      { name: "Compressor", description: "Reciprocating and inverter, Embraco, Highly, GMCC" },
      { name: "PCB Board", description: "Main and inverter boards" },
      { name: "Door Gasket", description: "All sizes, magnetic" },
      { name: "Gas & Filter Drier", description: "R134a, R600a" },
      { name: "Thermostat", description: "Mechanical and digital" },
      { name: "Defrost Heater", description: "Frost-free" },
      { name: "Defrost Sensor", description: "NTC sensor" },
      { name: "Bimetal", description: "Defrost thermostat" },
      { name: "Defrost Timer", description: "Frost-free models" },
      { name: "Relay & OLP", description: "Starter kits" },
      { name: "Fan Motor", description: "Evaporator and condenser" },
    ],
  },
  {
    slug: "air-conditioner",
    label: "Air Conditioner",
    seoTitle: "AC Spare Parts Shop in Chandigarh",
    summary:
      "Wholesale split and window AC repair parts in Kajheri: PCB, capacitor, contactor and gas.",
    description:
      "AC spare parts shop in Chandigarh for split AC PCB boards, capacitors, contactors and relays. Wholesale window and split AC repair parts in Kajheri for Voltas, LG, Daikin, Blue Star and Lloyd, including R32 and R410A gas, copper pipe, insulation tape and flare nuts. Share the brand, model and tonnage on WhatsApp and we will confirm the part.",
    brands: [
      "Voltas",
      "LG",
      "Daikin",
      "Blue Star",
      "Samsung",
      "Hitachi",
      "Lloyd",
      "Carrier",
    ],
    parts: [
      { name: "Outdoor PCB", description: "Inverter and fixed-speed" },
      { name: "Run Capacitor", description: "Single and dual" },
      { name: "Fan Motor", description: "Indoor and outdoor" },
      { name: "Refrigerant Gas", description: "R32, R410A, R22" },
      { name: "Indoor PCB", description: "Display and main board" },
      { name: "Fan Capacitor", description: "Outdoor fan" },
      { name: "Room Sensor", description: "Indoor coil and room" },
      { name: "Remote", description: "Split AC" },
      { name: "Compressor", description: "Split and window" },
      { name: "Contactor", description: "Outdoor units" },
      { name: "Relay", description: "Outdoor and window" },
      { name: "Blower Wheel", description: "Cross-flow" },
      { name: "Copper Pipe", description: "Installation pipe" },
      { name: "Insulation Tape", description: "AC pipe insulation" },
      { name: "Flare Nut", description: "Copper pipe fittings" },
    ],
  },
];

export function getAppliance(slug: string) {
  return appliances.find((appliance) => appliance.slug === slug);
}
