import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "What Is My IP? Free IP Address Checker & Lookup (IPv4/IPv6)",
  description:
    "Find my IP address in seconds: check your public IPv4/IPv6 number, local IP, and approximate location — then learn how to trace any IP address. Free, no signup.",
  path: "/free-tools/ipchecker",
  keywords: [
    "what is my ip",
    "find my ip address",
    "get my ip",
    "ip address checker",
    "my public IP address",
    "local ip address",
    "how can i find my ip",
    "trace ip address",
    "find anyone's ip address",
    "ip address lookup",
    "ipv4 and ipv6 checker",
    "check my public ip",
  ],
  image:
    "https://res.cloudinary.com/dpgspconw/image/upload/v1759154339/web-hosting-for-bloggers_cbnl6u.avif",
  imageAlt: "PeoNode free IP checker tool",
});

export default function IpCheckerLayout({ children }) {
  return children;
}
