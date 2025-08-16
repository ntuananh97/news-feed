import React from 'react'
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Home, 
  Search, 
  Bell, 
  Mail, 
  Zap, 
  Bookmark, 
  Briefcase, 
  Users, 
  User, 
  MoreHorizontal,
  CheckCircle 
} from 'lucide-react'

const LeftSideBar = () => {
  const navigationItems = [
    { icon: Home, label: "Home", active: true },
    { icon: Search, label: "Explore" },
    { icon: Bell, label: "Notifications" },
    { icon: Mail, label: "Messages" },
    { icon: Zap, label: "Grok" },
    { icon: Bookmark, label: "Bookmarks" },
    { icon: Briefcase, label: "Jobs" },
    { icon: Users, label: "Communities" },
    { icon: CheckCircle, label: "Premium" },
    { icon: CheckCircle, label: "Verified Orgs" },
    { icon: User, label: "Profile" },
    { icon: MoreHorizontal, label: "More" },
  ]

  return (
    <div className="h-screen flex flex-col justify-between p-4 bg-white overflow-y-auto max-h-screen">
      {/* X Logo */}
      <div className="mb-4">
        <div className="w-8 h-8 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1">
        <ul className="space-y-2">
          {navigationItems.map((item, index) => (
            <li key={index}>
              <button className={`w-full flex items-center space-x-4 p-3 rounded-full hover:bg-gray-100 transition-colors ${
                item.active ? 'font-bold' : 'font-normal'
              }`}>
                <item.icon className={`w-6 h-6 ${item.active ? 'text-black' : 'text-gray-700'}`} />
                <span className={`text-xl ${item.active ? 'text-black font-bold' : 'text-gray-700'}`}>
                  {item.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Post Button */}
      <div className="my-6">
        <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full text-lg">
          Post
        </Button>
      </div>

      {/* User Profile */}
      <div className="flex items-center space-x-3 p-3 rounded-full hover:bg-gray-100 cursor-pointer">
        <Avatar className="w-10 h-10">
          <AvatarImage src="/placeholder-avatar.jpg" alt="Profile" />
          <AvatarFallback>NA</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="font-bold text-sm">Nguyễn Tuấn Anh</div>
          <div className="text-gray-500 text-sm">@tuananh28897</div>
        </div>
        <MoreHorizontal className="w-5 h-5 text-gray-500" />
      </div>
    </div>
  )
}

export default LeftSideBar