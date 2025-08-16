import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Image, FileImage, BarChart, Smile, Calendar, MapPin } from 'lucide-react'

const NewPostBox = () => {
  return (
    <div className="flex space-x-3 p-4 border-b border-gray-200">
    {/* Avatar */}
    <Avatar className="w-12 h-12">
      <AvatarImage src="" alt="User" />
      <AvatarFallback className="bg-blue-500 text-white">U</AvatarFallback>
    </Avatar>
    
    {/* Input area */}
    <div className="flex-1">
      <div className="mb-4">
        <Input 
          placeholder="What's happening?"
          className="border-none text-xl placeholder:text-gray-500 shadow-none focus-visible:ring-0 px-0"
        />
      </div>
      
      {/* Options */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-blue-500">
          <button className="hover:bg-blue-50 p-2 rounded-full transition-colors">
            <Image className="w-5 h-5" />
          </button>
          <button className="hover:bg-blue-50 p-2 rounded-full transition-colors">
            <FileImage className="w-5 h-5" />
          </button>
          <button className="hover:bg-blue-50 p-2 rounded-full transition-colors">
            <BarChart className="w-5 h-5" />
          </button>
          <button className="hover:bg-blue-50 p-2 rounded-full transition-colors">
            <Smile className="w-5 h-5" />
          </button>
          <button className="hover:bg-blue-50 p-2 rounded-full transition-colors">
            <Calendar className="w-5 h-5" />
          </button>
          <button className="hover:bg-blue-50 p-2 rounded-full transition-colors">
            <MapPin className="w-5 h-5" />
          </button>
        </div>
        
        <Button 
          className="bg-blue-500 hover:bg-blue-600 text-white rounded-full px-6 font-bold"
          disabled
        >
          Post
        </Button>
      </div>
    </div>
  </div>
  )
}

export default NewPostBox 