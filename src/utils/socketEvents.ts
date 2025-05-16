import mitt from 'mitt';

type Events = {
  'offer:updated': string;
};

export const socketEvents = mitt<Events>();
