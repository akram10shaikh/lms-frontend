export const CURRENT_USER_AVATAR =
  'https://static.vecteezy.com/system/resources/thumbnails/050/820/039/small/happy-millennial-guy-talking-on-mobile-phone-and-smiling-beige-background-free-space-photo.jpg';

export const CONVERSATIONS = [
  {
    id: 1,
    name: 'Akash',
    message: "Thank you very much. I'm glad ...",
    time: '1 min ago',
    avatar: CURRENT_USER_AVATAR,
    online: true,
  },
  {
    id: 2,
    name: 'Emery Korsgard',
    message: 'Thanks!. You are very helpful...',
    time: '1 min ago',
    avatar:
      'https://img.freepik.com/free-photo/young-beautiful-woman-pink-warm-sweater-natural-look-smiling-portrait-isolated-long-hair_285396-896.jpg',
    online: false,
  },
  {
    id: 3,
    name: 'Nadia Lauren',
    message: 'Okay. I know very well about it..',
    time: '1 min ago',
    avatar:
      'https://t4.ftcdn.net/jpg/03/17/72/03/360_F_317720355_sn87YEwDHHGMMYYmxiS3o3Hinkt1T3sB.jpg',
    online: false,
  },
  {
    id: 4,
    name: 'Jason Statham',
    message: 'Is there anything I can help? Just ...',
    time: '1 min ago',
    avatar:
      'https://media.istockphoto.com/id/1415209792/photo/photo-of-funny-young-brunet-guy-crossed-arms-wear-grey-shirt-isolated-on-green-color.jpg?s=612x612&w=0&k=20&c=xljqAasJXK5jfB8TZZX17dXhHjik_M0P_jFlrJYHd8U=',
    online: false,
  },
];

export const INITIAL_MESSAGE_MAP = {
  Akash: [
    {
      text: 'Morning, Akash, I have question about My Task',
      sender: 'me',
      time: 'Today 11:52',
    },
    {
      text: 'Yes sure, Any problem with your assignment?',
      sender: 'other',
      time: 'Today 11:53',
    },
  ],
  'Emery Korsgard': [
    {
      text: 'Thanks!. You are very helpful...',
      sender: 'me',
      time: 'Today 10:45',
    },
  ],
  'Nadia Lauren': [
    {
      text: 'Okay. I know very well about it..',
      sender: 'other',
      time: 'Today 7:31',
    },
  ],
  'Jason Statham': [
    {
      text: 'Is there anything I can help? Just contact me.',
      sender: 'other',
      time: 'Today 10:31',
    },
  ],
};
