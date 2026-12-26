import { socket } from './socket';

export const subscribeSocketConnect = (handler: () => void) => {
  socket.on('connect', handler);

  return () => {
    socket.off('connect', handler);
  };
};
