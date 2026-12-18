import type { SVGProps } from "react"

export {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Check,
  ChevronRight,
  Clock,
  Euro,
  Factory,
  Globe,
  GraduationCap,
  Handshake,
  Lock,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  Route,
  School,
  ShieldCheck,
  Truck,
  UserPlus,
  Users,
  X,
} from "lucide-react"

/** Steering wheel icon (not available in the installed lucide-react version). */
export function Steering(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="2" />
      <path d="M12 14v7M10 12 3.2 10.4M14 12l6.8-1.6" />
    </svg>
  )
}
