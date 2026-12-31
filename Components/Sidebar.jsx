import ChatListItem from "./ChatListItem";
function Sidebar() {

  const conversations = [
    {
      id: 1,
      name: 'Tamil Songs',
      lastMessage: 'Latest Tamil hits',
      time: '10:30 AM'
    },
    {
      id: 2,
      name: 'English Songs',
      lastMessage: 'Popular English tracks',
      time: 'Yesterday'
    },
    {
      id: 3,
      name: 'Hindi Songs',
      lastMessage: 'Bollywood favourites',
      time: 'Yesterday'
    },
    {
      id: 4,
      name: 'Telugu Songs',
      lastMessage: 'Trending Telugu songs',
      time: 'Monday'
    },
    {
      id: 5,
      name: 'Malayalam Songs',
      lastMessage: 'Beautiful melodies',
      time: 'Tuesday'
    },
    {
      id: 6,
      name: 'Love Melodies',
      lastMessage: 'Romantic collections',
      time: 'Wednesday'
    },
    {
      id: 7,
      name: 'Workout Music',
      lastMessage: 'Energetic tracks',
      time: 'Thursday'
    },
    {
      id: 8,
      name: 'Relaxing Music',
      lastMessage: 'Peaceful music',
      time: 'Friday'
    }
  ];

  return (
    <div className="sidebar">

      <h2>MelodyMate</h2>

      <button>+ New Chat</button>

      <h3>Recent Conversations</h3>

      {conversations.map((chat) => (
        <ChatListItem
          key={chat.id}
          name={chat.name}
          lastMessage={chat.lastMessage}
          time={chat.time}
        />
      ))}

    </div>
  );
}

export default Sidebar;