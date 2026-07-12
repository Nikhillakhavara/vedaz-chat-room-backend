// Active User Tracking Service
export const onlineUsers = new Map<string, string>();

export function getActiveUsersList() {
  const uniqueUsernames = new Set(onlineUsers.values());
  return Array.from(uniqueUsernames).map(username => ({
    username,
    status: 'online' as const
  }));
}
