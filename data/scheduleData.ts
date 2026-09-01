export type Schedule = {
  id: number;
  time: string;
  title: string;
  subtitle: string;
  active: boolean;
};

export const schedules: Record<number, Schedule[]> = {
  3: [
    {
      id: 1,
      time: "09:00〜10:30",
      title: "登校",
      subtitle: "大学へ移動",
      active: false,
    },

    {
      id: 2,
      time: "10:40〜12:10",
      title: "Webプログラミング",
      subtitle: "進行中",
      active: true,
    },

    {
      id: 3,
      time: "12:10〜13:00",
      title: "昼休み",
      subtitle: "食堂",
      active: false,
    },

    {
      id: 4,
      time: "13:00〜16:30",
      title: "ソフトウェア工学",
      subtitle: "5号館203教室",
      active: false,
    },

    {
      id: 5,
      time: "16:30〜21:00",
      title: "アルバイト",
      subtitle: "コンビニ",
      active: false,
    },
  ],

  10: [
    {
      id: 6,
      time: "09:00〜10:30",
      title: "登校",
      subtitle: "大学へ移動",
      active: false,
    },

    {
      id: 7,
      time: "13:00〜16:00",
      title: "グループ制作",
      subtitle: "研究室",
      active: false,
    },

    {
      id: 8,
      time: "16:30〜21:00",
      title: "アルバイト",
      subtitle: "コンビニ",
      active: false,
    },
  ],

  28: [
    {
      id: 9,
      time: "10:00〜11:00",
      title: "病院",
      subtitle: "定期検診",
      active: false,
    },

    {
      id: 10,
      time: "14:00〜16:00",
      title: "買い物",
      subtitle: "ショッピングモール",
      active: false,
    },
  ],
};