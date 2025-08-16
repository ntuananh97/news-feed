import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { MessageCircle, Repeat2, Heart, Share, MoreHorizontal } from 'lucide-react'

interface PostCardProps {
  username: string
  handle: string
  timeAgo: string
  content: string
  image?: string
  video?: string
  retweets: number
  likes: number
  replies: number
  avatarSrc?: string
  verified?: boolean
}

const PostCard = ({ 
  username, 
  handle, 
  timeAgo, 
  content, 
  image, 
  video,
  retweets, 
  likes, 
  replies,
  avatarSrc,
  verified = false 
}: PostCardProps) => {
  return (
    <Card className=" border-0 border-b  py-2 border-gray-200 rounded-none shadow-none hover:bg-gray-50 transition-colors cursor-pointer">
      <CardContent >
        <div className="flex space-x-3">
          {/* Avatar */}
          <Avatar className="w-12 h-12">
            <AvatarImage src={avatarSrc} alt={username} />
            <AvatarFallback className="bg-gray-500 text-white">
              {username.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex items-center space-x-1 mb-1">
              <span className="font-bold text-black truncate">{username}</span>
              {verified && (
                <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              )}
              <span className="text-gray-500 truncate">@{handle}</span>
              <span className="text-gray-500">·</span>
              <span className="text-gray-500 text-sm">{timeAgo}</span>
              <div className="ml-auto">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:bg-blue-50 hover:text-blue-500">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            {/* Post content */}
            <div className="mb-3">
              <p className="text-black whitespace-pre-wrap">{content}</p>
            </div>
            
            {/* Media */}
            {image && (
              <div className="mb-3 rounded-2xl overflow-hidden border">
                <img 
                  src={image} 
                  alt="Post image" 
                  className="w-full h-auto object-cover"
                />
              </div>
            )}
            
            {video && (
              <div className="mb-3 rounded-2xl overflow-hidden border relative">
                <video 
                  src={video} 
                  className="w-full h-auto object-cover"
                  controls
                />
              </div>
            )}
            
            {/* Actions */}
            <div className="flex items-center justify-between max-w-md mt-3">
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-gray-500 hover:text-blue-500 hover:bg-blue-50 rounded-full p-2 h-auto"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                <span className="text-sm">{replies}</span>
              </Button>
              
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-gray-500 hover:text-green-500 hover:bg-green-50 rounded-full p-2 h-auto"
              >
                <Repeat2 className="w-5 h-5 mr-2" />
                <span className="text-sm">{retweets}</span>
              </Button>
              
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full p-2 h-auto"
              >
                <Heart className="w-5 h-5 mr-2" />
                <span className="text-sm">{likes}</span>
              </Button>
              
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-gray-500 hover:text-blue-500 hover:bg-blue-50 rounded-full p-2 h-auto"
              >
                <Share className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default PostCard 