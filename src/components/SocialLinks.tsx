import {
  Instagram,
  Twitter,
  Linkedin,
  Github,
  Mail,
  Globe,
  Youtube,
  MessageCircle,
  Smartphone,
  Apple,
  Facebook,
  MessageSquare,
  MapPin,
  YoutubeIcon,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface SocialLink {
  id: string;
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  description?: string;
}

const socialLinks: SocialLink[] = [
  {
    id: "1",
    title: "Website",
    url: "https://volten2u.com/",
    icon: Globe,
    description: "Volten International Official Wepsite",
  },
  {
    id: "2",
    title: "Location",
    url: "https://maps.app.goo.gl/zEGRaoKaFVeS7Kvq9",
    icon: MapPin,
    description: "Volten Cambodia HQ",
  },
  {
    id: "3",
    title: "YouTube",
    url: "https://www.youtube.com/@volten.cambodia",
    icon: YoutubeIcon,
    description: "Volten Official Channel",
  },
  {
    id: "4",
    title: "Facebook",
    url: "https://www.facebook.com/profile.php?id=100063525400143",
    icon: Facebook,
    description: "Volten Official Facebook Page",
  },
  {
    id: "5",
    title: "Telegram",
    url: "https://t.me/voltencambodiaagentsofficial",
    icon: MessageSquare,
    description: "Join us on Telegram",
  },
  {
    id: "6",
    title: "WhatsApp",
    url: "https://wa.me/+855964189872",
    icon: MessageCircle,
    description: "Contact on WhatsApp",
  },
  {
    id: "7",
    title: "Email",
    url: "volten2020@gmail.com",
    icon: Mail,
    description: "Send us an Email",
  },
  {
    id: "8",
    title: "Play Store",
    url: "https://play.google.com/store/apps/details?id=com.volten.mobile&pcampaignid=web_share",
    icon: Smartphone,
    description: "Download VOLTEN APP On Play Store",
  },
  {
    id: "9",
    title: "App Store",
    url: "https://apps.apple.com/id/app/volten-mobile/id1666746296",
    icon: Apple,
    description: "Download VOLTEN APP On App Store",
  },
];

export default function SocialLinks() {
  return (
    <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
      {/* Profile Section */}
      <div className="flex flex-col items-center mb-6 sm:mb-8 lg:mb-10">
        <div className="relative mb-4 sm:mb-6">
          <ImageWithFallback
            src="https://firebasestorage.googleapis.com/v0/b/appbanner-f5a38.appspot.com/o/logo%20Volten%20R-01.png?alt=media&token=c149944b-3432-4992-89cf-2ff41175a49e"
            alt="Profile"
            className="w-50 h-20"
          />
        </div>

        <h1 className="mb-2 sm:mb-4 text-center text-white">
          WELCOME TO VOLTEN INTERNATIONAL CAMBODIA
        </h1>
      </div>

      {/* Social Links */}
      <div className="space-y-2 sm:space-y-3 lg:space-y-4">
        {socialLinks.map((link) => {
          const IconComponent = link.icon;
          return (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center w-full p-4 sm:p-5 lg:p-6 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg sm:rounded-xl lg:rounded-2xl hover:bg-white/20 hover:border-white/30 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 group"
            >
              <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-lg sm:rounded-xl lg:rounded-2xl bg-gradient-to-br from-white/20 to-white/10 border border-white/30 mr-3 sm:mr-4 lg:mr-5 group-hover:from-white/30 group-hover:to-white/20 group-hover:border-white/40 group-hover:shadow-md transition-all duration-300">
                <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-white group-hover:text-blue-100 transition-colors duration-300" />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-white group-hover:text-blue-100 transition-colors duration-300 text-sm sm:text-base lg:text-lg truncate">
                  {link.title}
                </h3>
                {link.description && (
                  <p className="text-white/60 group-hover:text-white/80 text-xs sm:text-sm lg:text-base transition-colors duration-300 line-clamp-2 sm:line-clamp-1">
                    {link.description}
                  </p>
                )}
              </div>
            </a>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-6 sm:mt-8 lg:mt-10 text-center">
        <p className="text-white/50 text-xs sm:text-sm lg:text-base">
          Created with ❤️ using Figma Make
        </p>
      </div>
    </div>
  );
}
