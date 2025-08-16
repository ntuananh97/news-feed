import React from 'react'
import PostCard from './PostCard'

const Timeline = () => {
  const posts = [
    {
      id: 1,
      username: "RadioGenoa",
      handle: "RadioGenoa",
      timeAgo: "7h",
      content: "Trump heads history.",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop",
      retweets: 3000,
      likes: 25000,
      replies: 794,
      verified: true
    },
    {
      id: 2,
      username: "ADAM",
      handle: "AdamMedia",
      timeAgo: "Aug 14",
      content: "Never elect a person with a picture like this.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      retweets: 7300,
      likes: 42000,
      replies: 1600,
      verified: false
    }
  ]

  return (
    <div >
      {posts.map((post) => (
        <PostCard
          key={post.id}
          username={post.username}
          handle={post.handle}
          timeAgo={post.timeAgo}
          content={post.content}
          image={post.image}
          retweets={post.retweets}
          likes={post.likes}
          replies={post.replies}
          verified={post.verified}
        />
      ))}
    </div>
  )
}

export default Timeline 