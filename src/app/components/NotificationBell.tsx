import { useState, useEffect } from 'react';

interface Notification {
  id: string;
  type: 'WICKET' | 'SIX' | 'FIFTY' | 'CENTURY' | 'MILESTONE';
  message: string;
  timestamp: Date;
  matchId: string;
}

const Notifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  // Simulate receiving notifications
  useEffect(() => {
    const eventTypes = ['WICKET', 'SIX', 'FIFTY', 'CENTURY', 'MILESTONE'];
    const players = ['Virat Kohli', 'Rohit Sharma', 'MS Dhoni', 'Jasprit Bumrah', 'KL Rahul'];
    const teams = ['MI', 'CSK', 'RCB', 'KKR', 'DC'];
    
    const interval = setInterval(() => {
      const randomType = eventTypes[Math.floor(Math.random() * eventTypes.length)];
      const randomPlayer = players[Math.floor(Math.random() * players.length)];
      const randomTeam = teams[Math.floor(Math.random() * teams.length)];
      
      let message = '';
      
      switch(randomType) {
        case 'WICKET':
          message = `Wicket! ${randomPlayer} out`;
          break;
        case 'SIX':
          message = `SIX! ${randomPlayer} hits it out of the park`;
          break;
        case 'FIFTY':
          message = `Fifty! ${randomPlayer} reaches 50 runs`;
          break;
        case 'CENTURY':
          message = `Century! ${randomPlayer} scores 100`;
          break;
        case 'MILESTONE':
          message = `Milestone! ${randomTeam} reaches 100 team runs`;
          break;
      }
      
      const newNotification: Notification = {
        id: Date.now().toString(),
        type: randomType as Notification["type"],
        message,
        timestamp: new Date(),
        matchId: 'match-1'
      };
      
      setNotifications(prev => [newNotification, ...prev.slice(0, 9)]);
    }, 15000); // Every 15 seconds
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-[100]">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-red-600 text-white p-3 rounded-full shadow-lg hover:bg-red-700 transition-colors"
        aria-label="Notifications"
      >
        <div className="relative">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          {notifications.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-yellow-400 text-black text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {notifications.length}
            </span>
          )}
        </div>
      </button>
         
      {isOpen && (
        <div className="absolute bottom-full right-0 mb-2 w-80 bg-gray-800 rounded-lg shadow-xl border border-gray-700">
          <div className="p-3 border-b border-gray-700 flex justify-between items-center">
            <h3 className="font-bold text-white">Match Updates</h3>
            <button 
              onClick={() => setNotifications([])}
              className="text-sm text-gray-400 hover:text-white"
            >
              Clear All
            </button>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.map(notification => (
                <div 
                  key={notification.id} 
                  className="p-3 border-b border-gray-700 hover:bg-gray-750 transition-colors"
                >
                  <div className="flex items-start">
                    <div className="mr-2 mt-0.5">
                      {notification.type === 'WICKET' && (
                        <div className="bg-red-500 rounded-full p-1">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                      {notification.type === 'SIX' && (
                        <div className="bg-blue-500 rounded-full p-1">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                      {notification.type === 'FIFTY' && (
                        <div className="bg-green-500 rounded-full p-1">
                          <span className="text-xs font-bold text-white">50</span>
                        </div>
                      )}
                      {notification.type === 'CENTURY' && (
                        <div className="bg-purple-500 rounded-full p-1">
                          <span className="text-xs font-bold text-white">100</span>
                        </div>
                      )}
                      {notification.type === 'MILESTONE' && (
                        <div className="bg-yellow-500 rounded-full p-1">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm">{notification.message}</p>
                      <p className="text-gray-400 text-xs mt-1">
                        {notification.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-gray-400">
                No notifications yet
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;