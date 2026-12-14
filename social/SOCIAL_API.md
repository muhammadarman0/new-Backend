# Like / Follow / Comment API (sab routes mein Authorization: Bearer <token> chahiye)

## Likes (user -> product)
- POST /api/likes/:productId        like/unlike toggle -> { liked, likesCount }
- GET  /api/likes/:productId        { likesCount, liked, users[] }
- GET  /api/likes/my                mere liked products
- GET  /api/likes/summary           { productId: { likesCount, liked } }

## Follow (user -> user)
- POST /api/follow/:userId              follow/unfollow toggle -> { following, followersCount }
- GET  /api/follow/:userId/followers    list (iFollow, isMe ke saath)
- GET  /api/follow/:userId/following    list
- GET  /api/follow/:userId/stats        { followersCount, followingCount, isFollowing }

## Comments (user -> product)
- POST   /api/comments/product/:productId          body { text }
- GET    /api/comments/product/:productId?page=1&limit=20
- PUT    /api/comments/:id                         body { text } (sirf apna)
- DELETE /api/comments/:id                         apna ya admin
- GET    /api/comments/summary                     { productId: commentsCount }
