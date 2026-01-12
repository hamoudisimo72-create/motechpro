import { Code, Wifi, ShieldCheck, Palette, Smartphone, Globe, Cloud, Layout, Terminal } from "lucide-react";

export const IconMap: Record<string, any> = {
    Code,
    Wifi,
    ShieldCheck,
    Palette,
    Smartphone,
    Globe,
    Cloud,
    Layout,
    Terminal,
};

export const getIcon = (name: string) => {
    const Icon = IconMap[name] || Code;
    return Icon;
};
