import React from 'react'
import { Search, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const RightSideBar = () => {
  return (
    <div className="h-screen overflow-y-auto p-4 space-y-4 max-h-screen">
      {/* Search Section */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input 
          placeholder="Search" 
          className="pl-10 bg-muted/50 border-none rounded-full h-11 focus-visible:ring-2 focus-visible:ring-blue-500" 
        />
      </div>

      {/* Premium Subscription Card */}
      <Card className="border border-gray-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-xl font-bold">Subscribe to Premium</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Subscribe to unlock new features and if eligible, receive a share of revenue.
          </p>
          <Button className="bg-blue-500 hover:bg-blue-600 text-white rounded-full font-semibold px-8">
            Subscribe
          </Button>
        </CardContent>
      </Card>

      {/* What's Happening Section */}
      <Card className="border border-gray-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-xl font-bold">What&apos;s happening</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 p-0">
          {/* Cuba Trending Item */}
          <div className="px-6 py-3 hover:bg-muted/50 cursor-pointer transition-colors">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                  <span>Politics</span>
                  <span>·</span>
                  <span>Trending</span>
                </div>
                <h3 className="font-bold text-black">Cuba</h3>
                <p className="text-sm text-muted-foreground">148K posts</p>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Vietnam Trending Items */}
          <div className="px-6 py-3 hover:bg-muted/50 cursor-pointer transition-colors">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Trending in Vietnam</p>
                <h3 className="font-bold text-black">Rosendo Beenel</h3>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="px-6 py-3 hover:bg-muted/50 cursor-pointer transition-colors">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Trending in Vietnam</p>
                <h3 className="font-bold text-black">brett hazlegrove</h3>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="px-6 py-3 hover:bg-muted/50 cursor-pointer transition-colors">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Trending in Vietnam</p>
                <h3 className="font-bold text-black">Leanora Keala</h3>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="px-6 pb-4">
            <Button variant="link" className="text-blue-500 p-0 h-auto font-normal">
              Show more
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Who to Follow Section */}
      {/* <Card className="border border-gray-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-xl font-bold">Who to follow</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 p-0">
          <div className="px-6 py-3 hover:bg-muted/50 cursor-pointer transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="/api/placeholder/40/40" alt="FINAL FANTASY XVI" />
                  <AvatarFallback className="bg-gray-800 text-white">FF</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-bold text-black">FINAL FANTASY XVI</h3>
                  <p className="text-sm text-muted-foreground">@finalfantasyxvi</p>
                </div>
              </div>
              <Button className="bg-black text-white hover:bg-gray-800 rounded-full px-6 font-semibold">
                Follow
              </Button>
            </div>
          </div>

          <div className="px-6 py-3 hover:bg-muted/50 cursor-pointer transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="/api/placeholder/40/40" alt="The Elder Scrolls" />
                  <AvatarFallback className="bg-yellow-600 text-white">ES</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center space-x-1">
                    <h3 className="font-bold text-black">The Elder Scrolls</h3>
                    <span className="text-yellow-500">⚡</span>
                    <span className="text-orange-500">🔒</span>
                  </div>
                  <p className="text-sm text-muted-foreground">@ElderScrolls</p>
                </div>
              </div>
              <Button className="bg-black text-white hover:bg-gray-800 rounded-full px-6 font-semibold">
                Follow
              </Button>
            </div>
          </div>

          <div className="px-6 py-3 hover:bg-muted/50 cursor-pointer transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="/api/placeholder/40/40" alt="Phil Spencer" />
                  <AvatarFallback className="bg-green-600 text-white">PS</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center space-x-1">
                    <h3 className="font-bold text-black">Phil Spencer</h3>
                    <span className="text-blue-500">✓</span>
                    <span className="text-orange-500">🔒</span>
                  </div>
                  <p className="text-sm text-muted-foreground">@XboxP3</p>
                </div>
              </div>
              <Button className="bg-black text-white hover:bg-gray-800 rounded-full px-6 font-semibold">
                Follow
              </Button>
            </div>
          </div>

          <div className="px-6 pb-4">
            <Button variant="link" className="text-blue-500 p-0 h-auto font-normal">
              Show more
            </Button>
          </div>
        </CardContent>
      </Card> */}
    </div>
  )
}

export default RightSideBar