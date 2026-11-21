import { createElement } from "react";
import {
  AirVent,
  Camera,
  CookingPot,
  Droplets,
  Fan,
  Gamepad2,
  Heater,
  House,
  Lamp,
  Laptop,
  Microwave,
  Monitor,
  PlugZap,
  Printer,
  Refrigerator,
  Router,
  Smartphone,
  Speaker,
  Store,
  Tablet,
  Tv,
  WashingMachine,
  Watch,
  Wrench,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";

const iconsByName: Record<string, LucideIcon> = {
  "air-vent": AirVent,
  camera: Camera,
  "cooking-pot": CookingPot,
  droplets: Droplets,
  fan: Fan,
  "gamepad-2": Gamepad2,
  heater: Heater,
  house: House,
  lamp: Lamp,
  laptop: Laptop,
  microwave: Microwave,
  monitor: Monitor,
  "plug-zap": PlugZap,
  printer: Printer,
  refrigerator: Refrigerator,
  router: Router,
  smartphone: Smartphone,
  speaker: Speaker,
  store: Store,
  tablet: Tablet,
  tv: Tv,
  "washing-machine": WashingMachine,
  watch: Watch,
  wrench: Wrench,
};

export function iconFor(name: string | undefined): LucideIcon {
  return (name && iconsByName[name]) || Wrench;
}

export function CategoryIcon({ name, ...props }: LucideProps & { name: string | undefined }) {
  return createElement(iconFor(name), props);
}
