export const pieces = {
  roi: '♚',
  dame: '♛',
  tour: '♜',
  fou: '♝',
  cavalier: '♞',
  pion: '♟',
} as const;

export type Piece = keyof typeof pieces;
