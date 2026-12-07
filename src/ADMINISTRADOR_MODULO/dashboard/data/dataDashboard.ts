import {
  LayoutDashboard,
  Users,
  ChartNoAxesCombined,
  CoinsIcon,
  KeyboardIcon,
  AlarmClockCheckIcon,
} from "lucide-react";

export const menuItems = [
  { id: "/", label: "Panel General", icon: LayoutDashboard },
  {
    id: "/usuarios",
    label: "Usuarios",
    icon: Users,
    requiredRole: "ADMIN",
    requiredPermission: "usuarios:leer",
  },
  {
    id: "/vendedores",
    label: "Vendedores",
    icon: CoinsIcon,
    requiredRole: "ADMIN",
    requiredPermission: "vendedores:leer",
  },
  {
    id: "/taquillas",
    label: "Taquillas",
    icon: KeyboardIcon,
    requiredRole: "ADMIN",
    requiredPermission: "taquillas:leer",
  },
  {
    id: "/sorteos",
    label: "Sorteos",
    icon: AlarmClockCheckIcon,
    requiredRole: "ADMIN",
    requiredPermission: "sorteos:leer",
  },
  { id: "/reportes", label: "Reportes", icon: ChartNoAxesCombined },
];

export const stats = [
  {
    title: "Bancas Activas",
    value: "24",
    change: "+12%",
    isPositive: true,
    subtitle: "vs. mes anterior",
  },
  {
    title: "Plataformas Conectadas",
    value: "8",
    change: "+2",
    isPositive: true,
    subtitle: "nuevas integraciones",
  },
  {
    title: "Productos Registrados",
    value: "142",
    change: "+5.4%",
    isPositive: true,
    subtitle: "en catálogo activo",
  },
  {
    title: "Balance Consolidado",
    value: "$48,250.00",
    change: "-1.8%",
    isPositive: false,
    subtitle: "últimas 24 horas",
  },
];

export const recentRecords = [
  {
    id: "BNC-001",
    banca: "Banca Central",
    plataforma: "StakeCore v2",
    producto: "Lotería Nacional",
    estado: "Activo",
    monto: "$12,400.00",
  },
  {
    id: "BNC-002",
    banca: "Sucursal Norte",
    plataforma: "BetConnect",
    producto: "Deportes Live",
    estado: "Activo",
    monto: "$8,920.50",
  },
  {
    id: "BNC-003",
    banca: "Agencia Este",
    plataforma: "StakeCore v2",
    producto: "Parley Express",
    estado: "Revisión",
    monto: "$3,150.00",
  },
  {
    id: "BNC-004",
    banca: "Banca Sur",
    plataforma: "LottoSync",
    producto: "Animalitos Plus",
    estado: "Activo",
    monto: "$15,780.00",
  },
  {
    id: "BNC-005",
    banca: "Punto Express",
    plataforma: "BetConnect",
    producto: "Casino Virtual",
    estado: "Inactivo",
    monto: "$0.00",
  },
];
